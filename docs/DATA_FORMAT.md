# Exported data format

The current JSON export contains:
- `profile`: profile values included by the export routine.
- `targets`: calorie and macro targets.
- `days`: an object keyed by date in `YYYY-MM-DD` form.

Each day can contain a `foods` array with `name`, `calories`, `protein`, `carbs` and `fat`, plus a numeric `weight` in kilograms or `null`.

Example food record:

```json
{"name":"Example meal","calories":420,"protein":28,"carbs":45,"fat":12}
```

Treat exported files as personal data. Validate backups before attempting a manual restore.
