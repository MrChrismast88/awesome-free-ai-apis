# Kiosapi.id

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 3 free model route(s) listed below.
- Free quota: 50 requests/day per account shared across free models, reset 07:00 WIB
- Rate limit: 5 requests/minute (free models)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://kiosapi.id/pricing
- Website: https://kiosapi.id/pricing
- Base URL: `https://api.kiosapi.id/v1`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| GLM 4.7 Flash | `zai/glm-4.7-flash` | chat | — | — |
| Gemma 4 26B | `google/gemma-4-26b` | chat | — | — |
| SEA-LION 27B | `aisingapore/sea-lion-27b` | chat | — | — |

## Quick test

```bash
curl https://api.kiosapi.id/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"zai/glm-4.7-flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
