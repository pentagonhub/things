"""Single installation. Validate the full candidate before replacing any session."""

import logging

import voluptuous as vol
from homeassistant.config_entries import ConfigEntryState, ConfigFlow, OptionsFlow
from homeassistant.core import callback

from .. import DOMAIN
from ..application import Principal
from ..application.coordinator import storage_version
from ..execution.persistence import confirm
from .storage import fingerprint, lifecycle, load, storage

_LOG = logging.getLogger(__name__)
_FAILURE = (OSError, ValueError, RuntimeError)


class SiteFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return Maintenance()

    def _path(self, step, default, errors):
        return self.async_show_form(
            step_id=step,
            errors=errors,
            data_schema=vol.Schema({vol.Required("path", default=default): str}),
        )

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id("sites")
        if self.hass.config_entries.async_entries(DOMAIN):
            return self.async_abort(reason="already_configured")
        errors = {}
        path = f"{DOMAIN}/model.yaml"
        if user_input:
            self.path = path = user_input["path"]
            try:
                await load(self.hass, path)
                self.review = await fingerprint(self.hass)
                return await self.async_step_fresh()
            except _FAILURE:
                _LOG.exception("Invalid site configuration")
                errors["base"] = "invalid_model"
        return self._path("user", path, errors)

    async def async_step_fresh(self, user_input=None):
        if self.review is not None:
            if user_input is None:
                return self.async_show_form(
                    step_id="fresh",
                    description_placeholders={"file": storage(self.hass).path.name},
                    data_schema=vol.Schema(
                        {vol.Required("confirm", default=False): bool}
                    ),
                )
            if user_input.get("confirm") is not True:
                return self.async_abort(reason="cancelled")
        try:
            async with lifecycle(self.hass):
                models = await load(self.hass, self.path)
                if (
                    self.hass.config_entries.async_entries(DOMAIN)
                    or await fingerprint(self.hass) != self.review
                ):
                    return self.async_abort(reason="changed")
                await confirm(
                    storage(self.hass),
                    None,
                    {"version": storage_version(models), "sites": {}},
                )
                return self.async_create_entry(
                    title="PentagonHub Things", data={"path": self.path}
                )
        except _FAILURE:
            _LOG.exception("Cannot initialize installation")
            return self.async_abort(reason="changed")

    async def async_step_reconfigure(self, user_input=None):
        entry = self._get_reconfigure_entry()
        path = entry.data["path"]
        errors = {}
        if user_input:
            path = user_input["path"]
            try:
                async with lifecycle(self.hass):
                    models = await load(self.hass, path)
                    if entry.state is ConfigEntryState.LOADED:
                        await entry.runtime_data.install(models)
                        self.hass.config_entries.async_update_entry(
                            entry, data={"path": path}
                        )
                        return self.async_abort(reason="reconfigure_successful")
                    return self.async_update_reload_and_abort(
                        entry,
                        data_updates={"path": path},
                        reload_even_if_entry_is_unchanged=True,
                    )
            except _FAILURE:
                _LOG.exception("Cannot apply installation")
                errors["base"] = "invalid_model"
        return self._path("reconfigure", path, errors)


class Maintenance(OptionsFlow):
    """HA exposes this flow to administrators, including when no site remains."""

    async def async_step_init(self, user_input=None):
        ctrl = self.config_entry.runtime_data
        if user_input is not None:
            self.operation = user_input["operation"]
            return await self.async_step_confirm()
        sessions = ctrl.app.sessions
        admin = await self._administrator()
        self.tokens = {
            site: token
            for site, s in sessions.items()
            if (token := s.cleanup_token(admin))
        }
        options = [f"cleanup {site}" for site in self.tokens]
        options.extend(f"forget {site}" for site in sorted(ctrl.app.unused))
        self.review = ctrl.app.sessions
        if not options:
            return self.async_abort(reason="no_unused")
        return self.async_show_form(
            step_id="init",
            data_schema=vol.Schema({vol.Required("operation"): vol.In(options)}),
        )

    async def _administrator(self):
        # Core restricts options flows to administrators. Recheck an explicit
        # caller when supplied by the flow host.
        user_id = self.context.get("user_id")
        if user_id is not None:
            account = await self.hass.auth.async_get_user(user_id)
            if not account or not account.is_active or not account.is_admin:
                raise PermissionError
        return Principal(user_id or "ha-options", admin=True)

    async def async_step_confirm(self, user_input=None):
        if user_input is None:
            return self.async_show_form(
                step_id="confirm",
                description_placeholders={
                    "model": self.config_entry.title,
                    "operation": self.operation,
                },
                data_schema=vol.Schema({vol.Required("confirm", default=False): bool}),
            )
        if user_input.get("confirm") is not True:
            return self.async_abort(reason="cancelled")

        op, site = self.operation.split()
        try:
            async with lifecycle(self.hass):
                ctrl = self.config_entry.runtime_data
                if ctrl.app.sessions is not self.review or not ctrl.ready:
                    return self.async_abort(reason="changed")
                if op == "forget":
                    await ctrl.app.cleanup(await self._administrator(), site)
                else:
                    await ctrl.app.sessions[site].cleanup(
                        self._administrator, self.tokens[site]
                    )
        except _FAILURE:
            return self.async_abort(reason="changed")
        return self.async_create_entry(title="", data={})
