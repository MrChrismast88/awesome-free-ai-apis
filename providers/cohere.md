# Cohere

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 10 free model route(s) listed below.
- Free quota: 1,000 API calls/month (trial key)
- Rate limit: 20 requests/minute
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://cohere.com/
- Website: https://cohere.com/
- Base URL: `https://api.cohere.ai/compatibility/v1`

## Free models (10)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Aya Expanse 32B | `c4ai-aya-expanse-32b` | chat | 128K | — |
| Command A (111B) | `command-a-03-2025` | chat | 256K | — |
| Command A Reasoning | `command-a-reasoning-08-2025` | chat | 256K | — |
| Command A Translate | `command-a-translate-08-2025` | chat | 8K | — |
| Command A Vision | `command-a-vision-07-2025` | chat | 128K | yes |
| Command A+ | `command-a-plus-05-2026` | chat | 128K | — |
| Command R (08-2024) | `command-r-08-2024` | chat | 128K | — |
| Command R+ (08-2024) | `command-r-plus-08-2024` | chat | 128K | — |
| Command R7B (12-2024) | `command-r7b-12-2024` | chat | 128K | — |
| North Mini Code | `north-mini-code-1.0` | chat | 256K | — |

## Quick test

```bash
curl https://api.cohere.ai/compatibility/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"c4ai-aya-expanse-32b","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
