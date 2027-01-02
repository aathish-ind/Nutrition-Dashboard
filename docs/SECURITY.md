# Security

## Secrets

Store all API keys, access tokens, app secrets, and webhook verification tokens as Cloudflare Worker secrets. Never place them in `index.html`, committed configuration files, screenshots, or food messages.

The GitHub token should be fine-grained and restricted to this repository, with only the Contents permissions needed by the bot.

## Webhook protection

- Verify Meta's `X-Hub-Signature-256` before processing webhook payloads.
- Restrict accepted senders with the `ALLOWED_WA_NUMBER` Worker secret.
- Keep dependencies and the Worker runtime configuration current.
- Review deployment logs without printing secret values or full personal message contents.

## Public nutrition log

The repository is public, and `data/nutrition-log.json` is committed to Git. Treat every logged food entry as public information. Restricting the WhatsApp sender with `ALLOWED_WA_NUMBER` controls who can submit entries; it does not restrict who can read the log. Do not store sensitive notes or personal identifiers in food entries.

## If a secret is exposed

Revoke or rotate the exposed credential immediately. Deleting the visible line does not remove it from Git history. Review recent commits and redeploy the Worker with the rotated secret.
