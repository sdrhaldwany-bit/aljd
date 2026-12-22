# aljd — Telegram bot runtime

هذا المشروع هو نقطة تشغيل خلفية لبوت Telegram باستخدام Cloudflare Workers.

## الحالة الحالية
- Worker endpoint deployed separately as `aljd`.
- `GET /` and `GET /health` provide a health check.
- Telegram webhook route is intentionally not activated yet.
- No bot token is stored in source code or GitHub.
- Bot commands and the `/start` response will be added after the required behavior is specified.

## Runtime model
Cloudflare Workers are request-driven, not persistent Python processes. Telegram should connect through a webhook rather than long-polling. The webhook must only be configured after its handler and secret validation are implemented.

## Local configuration
Use Wrangler with the included `wrangler.toml`. Store Telegram credentials as Cloudflare Worker secrets, never in repository files.
