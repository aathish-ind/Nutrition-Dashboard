# Privacy and data storage

This project has two separate data paths. Their privacy properties are different.

## Dashboard browser data

The standalone tracker can store manually entered food and weight records in browser local storage on the device and browser where they were entered.

- There is no tracker account.
- Browser-local records do not automatically sync to another device.
- Clearing site data, using private browsing, or changing browsers can make local records unavailable.
- Anyone with access to the same browser profile may be able to view locally stored records.

## WhatsApp bot and GitHub log

The optional WhatsApp bot writes food entries to `data/nutrition-log.json` in this public GitHub repository. **That file is publicly readable by anyone.** GitHub Pages also serves the published file to website visitors.

The `ALLOWED_WA_NUMBER` setting limits which sender can ask the bot to write entries. It does not make the repository, log file, or published website private.

Do not log information you are unwilling to publish. For private tracking, move the log to authenticated storage (for example, a protected Cloudflare database/API) and ensure the dashboard requires authorized access.

## Recommended precautions

- Export local records regularly and keep backups in a private, trusted location.
- Never commit API keys, access tokens, phone numbers, or other secrets.
- Review repository visibility before enabling the bot.
- If public food history is not acceptable, do not deploy the GitHub-backed auto-save workflow.

This document describes the current project configuration and is not a guarantee about device, browser, GitHub, or network-level privacy.
