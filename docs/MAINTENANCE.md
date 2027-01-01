# Maintenance guide

## Routine checks
- Verify the live Pages site after source changes.
- Test food totals, macro split and chart empty states.
- Confirm JSON export remains valid.
- Review browser console errors.
- Keep documentation aligned with the actual app.

## Before changing stored data
The browser storage key and JSON structure are part of the user's data. Avoid renaming or reshaping them without a migration plan.

## Keep changes small
Prefer focused commits with descriptive messages. Test the affected workflow before publishing.
