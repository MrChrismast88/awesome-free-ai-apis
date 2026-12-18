# Kado

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 2 free model route(s) listed below.
- Free quota: 1,000 requests per end user per UTC day (routed to overflow after 200)
- Rate limit: 60 requests/min and 5 concurrent requests per end user
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://kado.so/
- Website: https://kado.so/
- Base URL: `https://api.kado.so/v1`

## Free models (2)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Kado Overflow (DeepSeek-V4-Flash) | `kado-overflow` | chat | — | — |
| Kado Standard (DeepSeek-V4.1-Flash-1017) | `kado` | chat | — | — |

## Quick test

```bash
curl https://api.kado.so/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"kado-overflow","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
