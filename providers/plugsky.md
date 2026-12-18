# Plugsky

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 2 free model route(s) listed below.
- Free quota: 500 requests/day (about 100/day for accounts created from 2 Nov 2026)
- Rate limit: 30 RPM
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://plugsky.com/
- Website: https://plugsky.com/
- Base URL: `https://api.plugsky.com/v1`

## Free models (2)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| plugsky-lite | `plugsky-lite` | chat | — | — |
| plugsky-micro | `plugsky-micro` | chat | — | — |

## Quick test

```bash
curl https://api.plugsky.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"plugsky-lite","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
