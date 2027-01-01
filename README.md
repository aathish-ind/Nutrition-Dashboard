# Aathish — Nutrition Tracker

A lightweight, standalone nutrition and weight tracker built with HTML, CSS and vanilla JavaScript.

## Open the app
- Live tracker: https://aathish-ind.github.io/Nutrition-Dashboard/

## Features
- Daily food logging with calories, protein, carbohydrates and fat.
- Daily calorie target of 1,800 kcal.
- Macro progress cards and calorie ring.
- Weight check-ins and a weight trend chart.
- Calorie history and date-based history table.
- JSON export for personal backups.
- Browser-local storage; no account or server database required.

## Food reference database
The repository includes [food-database.json](food-database.json), a separate reference list for standard foods and their nutrition values.

- Store nutrition values with a clear basis: per 100 g, per 100 ml, or per serving.
- Keep the source or verification note with each food entry when available.
- Check this file before using a matching food's nutrition values; do not silently replace an existing entry with an estimate.
- The database is a reference file in the repository. It does not automatically sync personal food logs or change the tracker UI.
- The initial database is intentionally empty until foods and reliable values are supplied.

Example entry:
```json
{
  "id": "plain-oats",
  "name": "Plain oats",
  "aliases": ["rolled oats"],
  "basis": "100 g",
  "calories": 389,
  "protein": 16.9,
  "carbs": 66.3,
  "fat": 6.9,
  "source": "Add a reliable source or product label"
}
```

## Run locally
Download or clone the repository and open index.html in a modern browser. The main tracker is a standalone page and does not require a build step.

## Important data note
Entries are stored in the browser on the device where they were entered. They are not automatically synced between devices. Export your data regularly.

## Project files
See [Project structure](docs/PROJECT_STRUCTURE.md), [Quick start](docs/QUICK_START.md), and [Backup and restore](docs/BACKUP_RESTORE.md).

## Health note
The calorie and macro numbers are user-configured tracking targets, not medical advice. Adjust targets with an appropriately qualified professional when needed.
