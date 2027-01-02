# Aathish — Nutrition Dashboard

> **Privacy warning:** this repository is public. The current WhatsApp bot starter writes food entries into a public GitHub file, so anyone can read those entries. Do not activate auto-saving until you are comfortable with that. A private version needs authenticated storage and a protected dashboard data endpoint.

A read-only nutrition dashboard for Aathish, with a WhatsApp AI bot that can add food entries to the shared GitHub nutrition log.

## Open the dashboard

- Live website: https://aathish-ind.github.io/Nutrition-Dashboard/
- Food reference database: [food-database.json](food-database.json)
- Shared food log: [data/nutrition-log.json](data/nutrition-log.json)

## WhatsApp AI Nutrition Bot

The bot receives text food messages on WhatsApp, extracts food names and quantities, checks the saved food reference database, calculates nutrition from the stored values, and commits matched entries to the shared log. The dashboard reads that log and displays daily totals and history.

- Bot source and setup guide: [bot/README.md](bot/README.md)
- Cloudflare Worker: [bot/worker.js](bot/worker.js)
- Cloudflare configuration: [bot/wrangler.toml](bot/wrangler.toml)

The bot is designed for Cloudflare Workers Free, but OpenAI API usage and WhatsApp Business Platform usage may incur separate charges. A Cloudflare account, Meta WhatsApp Cloud API setup, OpenAI API key, and repository-scoped GitHub token are required before it can receive real messages.

## Food database rules

- The bot uses the serving quantity and nutrition values saved in [food-database.json](food-database.json).
- AI extracts food names and quantities only; it does not make up nutrition values.
- Foods that are not found, or quantities/units that cannot be matched, are not saved.
- Add or correct foods in the reference database before logging them through WhatsApp.

## Data flow

`WhatsApp → Cloudflare Worker → OpenAI extraction → food-database.json → data/nutrition-log.json → GitHub Pages dashboard`

## Security

- API keys and tokens must be stored as Cloudflare Worker secrets, never in the public website or repository.
- The bot accepts messages only from the phone number configured in the `ALLOWED_WA_NUMBER` secret. This sender restriction does not make the GitHub log private.
- Incoming webhook signatures are verified before processing.
- The dashboard is read-only; the bot writes the shared log through the GitHub Contents API.

## Local preview

Open `index.html` in a browser for the static layout. The live dashboard fetches `data/nutrition-log.json` from the published GitHub Pages site, so a local preview needs a local web server to load that JSON file.

## Targets

- Daily calorie limit: 1,800 kcal
- Protein: 160 g
- Carbohydrates: 155 g
- Fat: 60 g

These are the tracking targets configured for this dashboard, not a medical prescription.
