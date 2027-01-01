# CSV conventions for future exports

The current app exports JSON, not CSV. If CSV export is added, use these conventions:

- UTF-8 encoding.
- One row per food entry for a food-level export.
- ISO date format: `YYYY-MM-DD`.
- Numeric values without unit suffixes.
- Separate columns for calories (kcal), protein (g), carbohydrates (g), fat (g) and weight (kg).
- Quote fields containing commas, quotes or line breaks.
- Escape an embedded quote by doubling it.

Do not treat a missing day as a zero-calorie day.
