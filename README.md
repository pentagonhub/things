# PentagonHub Things

Manage rooms and equipment across multiple sites on one Home Assistant server. Switch between floor plans, a table and blocks. Control a single device, preview a group action or set a weekly schedule. The integration includes the Lovelace card and English, Russian and Ukrainian translations.

**V5 requires Home Assistant 2026.4.4 or later.** For a new installation, start with the two virtual switches below. If you already use Things, read [Storage and rollback](https://github.com/pentagonhub/things/blob/v0.4.0/docs/v5-configuration-guide.md#storage-and-rollback) first. V4 models, schedules and access grants require a separate transition.

## First run

1. In HACS add `https://github.com/pentagonhub/things` as a custom repository of type **Integration**. Open **PentagonHub Things**, select **Download** and restart Home Assistant. The [installation guide](https://github.com/pentagonhub/things/blob/v0.4.0/docs/v5-configuration-guide.md) also covers manual installation and version checks.
2. Create `/config/pentagonhub_things/` and save the raw [starter model](https://github.com/pentagonhub/things/blob/v0.4.0/examples/v5/start.yaml) there as `model.yaml`. It needs no devices.
3. Under **Settings → Devices & services → Add integration**, select **PentagonHub Things** and enter `pentagonhub_things/model.yaml`.
4. Register `/pentagonhub_things/pentagonhub-things.js` as a dashboard JavaScript module. Add a manual card.

```yaml
type: custom:pentagonhub-things
site: home
space: office
view: blocks
```

In **Office**, the **Working hours** switch follows a weekday schedule. Select **No schedule** in its calendar menu to control it manually. The [dashboard guide](https://github.com/pentagonhub/things/blob/v0.4.0/docs/v5-configuration-guide.md#dashboard) explains entry points and plans.

Next, connect [one test lamp](https://github.com/pentagonhub/things/blob/v0.4.0/examples/v5/lighting.yaml) or [two independent sites](https://github.com/pentagonhub/things/blob/v0.4.0/examples/v5/two-sites.yaml). Replace the example entity IDs before activation.
