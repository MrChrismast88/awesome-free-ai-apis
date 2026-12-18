# Failover & rate limits

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_).

Free tiers are generous until they aren't: you hit a per-minute or per-day cap and start getting HTTP 429. The fix is a chain — when one provider says no, the next one answers.

## The chain I use

```
Gemini → Groq → Z.AI → OpenRouter → Cloudflare → Kilo (anonymous) → BlockRun (anonymous)
```

- Providers with a key you actually have come first (better quality, your own quota).
- Anonymous providers sit at the end as the always-on safety net — no key, slightly slower.
- Image requests only go to vision-capable models; text-only routes are skipped for those calls.

## When to switch

- HTTP 429 (rate limit / quota), 5xx, timeout, network error.
- HTTP 200 with **empty content** — reasoning models do this when `max_tokens` is too small; treat it as a failure and move on (and keep `max_tokens >= 1024`).

## Included router

[`../router.js`](../router.js) implements exactly this with zero dependencies. Copy [`../config.example.env`](../config.example.env), fill in the keys you have, and point your app at the router. It logs which provider answered and why it switched.

## Rate-limit hygiene

- Respect published limits; don't hammer anonymous endpoints — shared-IP caps (like OVH's in my live test) punish everyone.
- Cache repeated prompts, batch where you can, and keep a daily counter per key so you switch before the hard cap.
- The same model family is often free on several hosts — see the failover table in [MODELS.md](../MODELS.md).
