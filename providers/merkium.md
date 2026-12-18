# Merkium

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- All of Merkium's own models are available through the API at no charge
- Free quota: Not published
- Rate limit: 30 requests/minute per API key (HTTP 429 with Retry-After)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://chat.merkium.nl
- Website: https://www.merkium.nl/pricing
- Base URL: `https://chat.merkium.nl/api/v1`

## Free models (7)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Ceres 1.0 | `ceres-1.0` | chat | — | — |
| Ceres 1.0 Pro | `ceres-1.0-pro` | chat | — | — |
| Ganymede 1.1 | `ganymede-1.1` | chat | — | — |
| Pluto 1.1 Flash | `pluto-1.1-flash` | chat | — | — |
| Pluto 1.1 Pro | `pluto-1.1-pro` | chat | — | — |
| Pluto 1.2 Flash | `pluto-1.2-flash` | chat | — | — |
| Pluto 1.2 Pro | `pluto-1.2-pro` | chat | — | — |

## Quick test

```bash
curl https://chat.merkium.nl/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"ceres-1.0","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
