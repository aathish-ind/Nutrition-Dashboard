# Aathish AI Nutrition Bot

> **Privacy warning:** this repository is public. With this starter configuration, every food entry written to `data/nutrition-log.json` will also be publicly readable on GitHub and the published website. Do not deploy the auto-save bot with personal food logs unless you are comfortable making those records public. For private tracking, the log storage and dashboard access must be moved behind authentication (for example, a protected Cloudflare database/API).

A private WhatsApp food logger for the Nutrition Dashboard. It uses the existing `food-database.json`, extracts food names and quantities with the OpenAI Responses API, calculates nutrition from saved database values, and appends matched items to `data/nutrition-log.json`.

## What it does

- Receives text messages through the official WhatsApp Business Cloud API webhook.
- Accepts messages only from the phone number configured in `ALLOWED_WA_NUMBER`.
- Uses AI only to extract food names and quantities. Nutrition values are calculated from the repository database, not invented by the model.
- Automatically saves foods only when the food, quantity, and unit match a saved database entry.
- Does not save unmatched foods or foods with missing/unsupported quantities.
- Prevents a webhook retry from logging the same WhatsApp message twice.
- Supports `today` and `help` commands.
- Verifies Meta's `X-Hub-Signature-256` webhook signature.

Voice notes and image recognition are not included in this first version.

## Free hosting

The Worker is designed for Cloudflare Workers Free. The Cloudflare free plan has usage limits; check the current limits before relying on it for production. OpenAI API usage and WhatsApp messaging are separate from Cloudflare hosting and may cost money.

## 1. Create the required accounts

1. Create/sign in to a Cloudflare account: https://dash.cloudflare.com/
2. Create a Meta developer app and add the WhatsApp product: https://developers.facebook.com/
3. Follow Meta's WhatsApp Cloud API setup to obtain a WhatsApp Business phone number ID and access token.
4. Create an OpenAI API key: https://platform.openai.com/api-keys
5. Create a GitHub fine-grained personal access token restricted to this repository, with **Contents: Read and write** permission.

Do not put any secret in this repository, the dashboard HTML, or a WhatsApp message.

## 2. Deploy the Worker

Install Node.js, then install Wrangler:

```bash
npm install -g wrangler
wrangler login
cd bot
wrangler deploy
```

The deployment prints a URL similar to `https://aathish-nutrition-bot.<your-subdomain>.workers.dev`.

## 3. Add Worker secrets

From the `bot` directory, run these commands and paste each value when prompted:

```bash
wrangler secret put OPENAI_API_KEY
wrangler secret put OPENAI_MODEL
wrangler secret put WHATSAPP_ACCESS_TOKEN
wrangler secret put WHATSAPP_PHONE_NUMBER_ID
wrangler secret put WHATSAPP_VERIFY_TOKEN
wrangler secret put WHATSAPP_APP_SECRET
wrangler secret put ALLOWED_WA_NUMBER
wrangler secret put GITHUB_TOKEN
```

- `OPENAI_MODEL`: enter a model available to your OpenAI API project.
- `WHATSAPP_VERIFY_TOKEN`: create your own long random string. Use the same value in Meta's webhook settings.
- `ALLOWED_WA_NUMBER`: your personal WhatsApp number with country code, digits only (India example format: 91XXXXXXXXXX).
- `WHATSAPP_APP_SECRET`: the App Secret shown in your Meta app settings.
- `GITHUB_TOKEN`: repository-scoped token with Contents read/write access.

The non-secret repository and deployment settings are in `wrangler.toml`.

## 4. Configure Meta webhook

In your Meta app's WhatsApp configuration:

- Callback URL: `https://YOUR-WORKER.workers.dev/webhook`
- Verify token: the exact value saved as `WHATSAPP_VERIFY_TOKEN`
- Subscribe to the `messages` webhook field.

Use the test recipient and phone-number setup provided by Meta while testing. For real use, complete Meta's required business/phone setup and any app review or business verification applicable to your account.

## 5. Test

Send a text message from the allowed phone number, for example:

```
I ate 2 eggs
```

The bot should match the existing Whole Eggs entry and calculate 2/6 of the database's six-egg serving. It should then commit an entry to `data/nutrition-log.json`.

Try:

- `today` — daily calorie and macro totals.
- `help` — instructions.
- `I ate 100 g oats` — matches the oats entry.
- `I ate one bowl of pasta` — should not save unless pasta is in your food database.

## Data flow

`WhatsApp → Cloudflare Worker → OpenAI extraction → food-database.json → GitHub data/nutrition-log.json → GitHub Pages dashboard`

The bot commits log updates to the repository's `main` branch. GitHub Pages rebuilds/publishes the changed JSON file; the dashboard fetches it when opened or refreshed.
