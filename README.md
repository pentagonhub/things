# PentagonHub Things

Build a map, table or dashboard of rooms and equipment in Home Assistant. A single integration can manage several sites. The operator card, translations and interval scheduler are included.

**V5 test release · Home Assistant 2026.4.4 or later.** Use an isolated installation for the trial. For an existing installation, read [Storage and rollback](https://github.com/pentagonhub/things/blob/v0.4.0-rc.6/docs/v5-configuration-guide.md#storage-and-rollback) first. Old schedules and grants have no automatic migration.

## First run

1. Follow the [installation guide](https://github.com/pentagonhub/things/blob/v0.4.0-rc.6/docs/v5-configuration-guide.md) for the tagged package from [pentagonhub/things](https://github.com/pentagonhub/things/releases). Restart Home Assistant.
2. Save the raw [starter model](https://github.com/pentagonhub/things/blob/v0.4.0-rc.6/examples/v5/start.yaml) as `/config/pentagonhub_things/model.yaml`. It needs no devices.
3. Under **Settings → Devices & services → Add integration**, select **PentagonHub Things** and enter `pentagonhub_things/model.yaml`.
4. Register `/pentagonhub_things/pentagonhub-things.js` as a dashboard JavaScript module. Add a manual card.

```yaml
type: custom:pentagonhub-things
```

Open **Office** in Blocks to check the working hours switch. The [dashboard guide](https://github.com/pentagonhub/things/blob/v0.4.0-rc.6/docs/v5-configuration-guide.md#dashboard) explains entry points and plans.

Next, connect [one test lamp](https://github.com/pentagonhub/things/blob/v0.4.0-rc.6/examples/v5/lighting.yaml) or [two independent sites](https://github.com/pentagonhub/things/blob/v0.4.0-rc.6/examples/v5/two-sites.yaml). Replace the example entity IDs before activation.
