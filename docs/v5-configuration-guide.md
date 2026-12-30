# PentagonHub Things V5 installation guide

Use this guide to install V5 on Home Assistant (HA) 2026.4.4 or later. The first example creates two virtual switches and a weekly schedule without touching any physical device. If Things is already installed, read [Storage and rollback](#storage-and-rollback) before changing the installation.

## Install the integration

Choose one method. The integration and Lovelace card ship together. Here `/config` means the HA configuration directory, wherever your installation mounts it. Keep model YAML and images outside the component directory.

### HACS

1. In HACS open [Custom repositories](https://www.hacs.xyz/docs/faq/custom_repositories/). Add `https://github.com/pentagonhub/things` with type **Integration**.
2. Find **PentagonHub Things**, open its page and select **Download**. If HACS offers a version list, select the desired release.
3. If the dialog shows only a commit hash, HACS is offering a repository snapshot. To install an exact version, use the ZIP from that release instead. If you accept the snapshot, check its installed version as described below.

### Manual installation

1. Download `pentagonhub-things-<version>.zip` from the selected [GitHub release](https://github.com/pentagonhub/things/releases).
2. Extract `custom_components/pentagonhub_things/` and copy **only the `pentagonhub_things` folder** into `/config/custom_components/`.

### Verify and restart

For either method, check `version` in `/config/custom_components/pentagonhub_things/manifest.json` and confirm that `frontend/pentagonhub-things.js` exists beside the manifest inside the component. Restart HA before adding the integration.

## First model

1. Create `/config/pentagonhub_things/` and save the raw contents of [start.yaml](../examples/v5/start.yaml) there as `model.yaml` in UTF-8. Keep the indentation and the quotes around times.
2. As an administrator open **Settings → Devices & services → Add integration → PentagonHub Things**. Enter `pentagonhub_things/model.yaml` relative to the configuration directory. An unexpected prompt to replace stored data means this instance already has Things data. Cancel and check the backup.
3. Check that the integration loads. One configuration entry owns all the sites on this HA server. Add sites to the YAML file and reconfigure that entry.
4. Add the card below. In **Office**, **Working hours** follows **Office hours**. Monday through Friday it is on from 08:00 to 18:00 with a break from 12:00 to 13:00. Check the HA time zone before comparing the result with a phone.
5. Open the schedule menu and select **No schedule**. The current value stays in place and the switch unlocks. Toggle it, then reassign **Office hours**. Reload the dashboard to verify the assignment.

## Dashboard

Register `/pentagonhub_things/pentagonhub-things.js` once as a **JavaScript module** in dashboard resources. In the dashboard editor add a manual card and paste this YAML for the starter model.

```yaml
type: custom:pentagonhub-things
site: home
space: office
view: blocks
```

For automatic entry, keep only `type: custom:pentagonhub-things`. One accessible site opens directly. Several sites offer an overview or catalog. To limit navigation, specify a site ID and optionally **one** of `space` or `group`. For the lighting example use `site: home`, `group: lighting` and `view: table` to open the equipment group. Dashboard bindings do not grant access.

Available views are `map`, `blocks` and `table`. Without a plan, Blocks and Table still work. A map request falls back to Table. A semantic group has no floor plan of its own.

To try a map with the lighting example, place a public test drawing at `/config/www/plans/office.svg`. Add this mapping under `sites.home.spaces.office` beside `things`.

```yaml
plan:
  image: /local/plans/office.svg
  coordinates: {width: 6, height: 4}
  levels: [Devices]
```

Add `point: [2, 1]` beside `name` under `desk_lamp`. Coordinates use metres from the upper left, with x increasing rightwards and y downwards. Open the card with `site: home`, `space: office` and `view: map`. Select the marker to open quick controls. The details button opens the full device card. Keep sensitive site drawings out of public static files.

## Model structure

Use `schema_version: 6` at the root. Each linked example is a complete alternative model. Review the effects of replacing a model before applying it to an existing entry.

| Key | Installer decision |
| --- | --- |
| `sites` | Use stable identifiers such as `home`. Each site owns its settings, access, schedules and indicators. |
| `spaces` and `children` | Put a floor or room in a site's spatial tree. Nest rooms under a space's `children`. |
| `groups` | Define semantic groups such as lighting per site. Reference their IDs on the thing. |
| `things` | Place each device once under its site or space. Keep node IDs unique within a site. Another site can reuse them. |
| `types` and `profiles` | Reuse type definitions and node templates across sites. A thing can inherit a profile with `extends`. |
| `local` and `context` | Declare stored settings and computed fields locally. Publish the values immediate children need through `context`. Forward them explicitly through intermediate nodes. |
| `children` on a thing | Bind a role to a real HA entity ID. Use Developer Tools to check its domain, state, attributes and unit. |
| `commands` | Map the desired state of a virtual device to its physical endpoints. Assign each writable endpoint field to only one owner across the installation. |
| `report` and `indicators` | Publish readings from things, then select or aggregate them for the site. A marker can refer to an indicator by ID. |

**Test light.** In [lighting.yaml](../examples/v5/lighting.yaml) replace `light.example_desk` with a disposable test light. Applying the model can send a command immediately. The HA light published by Things owns the requested state. `children.control.is_on` supplies the observed state. The two can differ during startup, disconnection or an external change. `on_mismatch: report` reports a mismatch without forcing the light back. Check both the request and actual power when testing. A group action previews eligible recipients in the selected site before applying the change.

**Two sites.** In [two-sites.yaml](../examples/v5/two-sites.yaml) replace the example sensor IDs with two numeric temperature sensors in °C. Both sites use the same thermometer profile and local ID `indoor`. Each site computes its own mean from known reports. Use the automatic card and check both sites independently. No command targets are defined.

## Scheduling and access

A system schedule lives in `sites.<site>.schedules`. Set its value type, `editor: intervals`, `program.default` and ordered `program.rules`. The last enabled rule covering a given instant wins. At the end of the break in the starter model, the earlier working interval takes effect again. Use `repeat: {freq: DAILY}` for every day and `repeat: {freq: WEEKLY, byday: [MO, WE, FR]}` for selected start days. For a shift from Friday 22:00 to Monday 06:00 use `byday: [FR]` and `end_day_offset: 3` on the rule. The end is exclusive.

Set `schedule: true` on a supported stored field to allow assignment. Use `schedule: {initial: weekdays}` for a starting selection. Changing an initial value in YAML does not overwrite an existing saved preference. System programs are read-only in the card. Create or copy a schedule explicitly, edit the blocks, check the seven-day preview and save. Check the assignment separately. A shared schedule can affect several settings.

Start with the HA administrator. Ordinary users start without Things grants. In the operator access editor grant a user read, control or configure rights on a site, space or group. The higher level includes the lower levels. Grants combine across accessible branches. For the starter, compare the two switches with control rights and then with configure rights. **Maintenance** requires configure access. An active schedule still locks direct changes.

Test access with a separate account. Things grants control what the operator exposes and what the integration accepts. Review HA access to the underlying physical entities separately, including automations that can operate them directly.

## Reconfigure

Back up the working YAML. Edit the model, then use **Reconfigure** on the existing entry and submit the relative path. HA checks the complete candidate, including ownership across sites. A validation failure keeps the previously loaded model. Fix the reported path or field and retry. A successful change that removes a site can remove its grants. Keep the IDs stable when renaming labels. Review the consequences of cleanup before confirming removal of unused settings.

## Storage and rollback

**Back up HA before updating Things.** V5 interval models use YAML schema 6 and Things storage version 2. For an existing installation with this format, keep the configuration entry, model and storage in place. After updating and restarting, verify the dashboard, schedules and access grants before enabling equipment. If prompted to replace stored data unexpectedly, cancel.

**Moving from V4 or an older schedule format requires a separate transition.** V4 and V5 share one HA domain and cannot run side by side on one instance. Earlier point schedules used YAML schema 5 and storage version 1. Changing a version number cannot convert the data. There is no automatic migration of old schedules or grants. Follow these steps for an incompatible installation.

1. Before a transition take a full restorable HA backup, including the previous component, configuration, Things storage and dashboard resources. Separately record assignments, user-created schedules and grants for **every** site.
2. Prepare the new YAML and recreate system schedules as interval programs. Verify on an isolated installation with test endpoints. Reconfigure is for applying a compatible model. Startup, a reload or failed validation cannot migrate an old storage document.
3. Plan a fresh setup. Removing the integration revokes Things grants. If setup detects an existing `.storage/pentagonhub_things.sites.v5.json`, confirmation replaces the stored data across **all** sites. Cancel to preserve it. Never edit that file to bypass a version check.
4. After a fresh start, check initial values, rebuild user schedules, restore assignments and grant access explicitly. Check both permitted and denied actions. Restart HA and verify that the new settings persist.
5. To roll back, restore the matching HA backup, including the previous component, storage, model and card resource. Recheck the equipment state before allowing real commands.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| The integration is missing | Check the component folder depth and restart HA. Look for import errors in the logs. |
| The model is rejected | Check the relative path, schema version, YAML indentation, duplicate keys, references and command ownership. |
| Custom element doesn't exist | Check the exact module URL, remove obsolete duplicate dashboard resources, reload the browser and verify that the module loads. |
| A site is missing | Check the user's grants and the card's explicit site, space or group binding. |
| A switch is locked | Check its schedule, write conditions and access level. Use the menu to change the schedule where permitted. |
| A reading is unknown | Check the source entity ID, availability, type and units before changing a formula. |
