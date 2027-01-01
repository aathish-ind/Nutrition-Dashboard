# Development workflow

The tracker is intentionally a small static project using HTML, CSS and vanilla JavaScript.

## Edit
- Main application: `index.html`
- Code-only editor: `editor/index.html`

## Local checks
1. Open `index.html` in a browser.
2. Add a food entry and verify the daily totals.
3. Save a weigh-in and verify the chart and history table.
4. Export JSON and inspect the downloaded file.
5. Test narrow-screen layout and keyboard navigation.
6. Check the browser console for errors.

## Publishing
Commit changes to the default `main` branch. GitHub Pages serves the static site. Allow time for deployment and verify the published page after each release.
