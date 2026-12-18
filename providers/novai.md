# NovAI

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 5 free models (text, vision, image, video) with a daily call cap
- Free quota: 10 free-model calls/day (5 free video generations/day), reset 00:00 UTC+8
- Rate limit: 5 requests/minute
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://aiapi-pro.com/register
- Website: https://aiapi-pro.com/free
- Base URL: `https://aiapi-pro.com/v1`

## Free models (5)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| GLM-4.1V-Thinking-Flash | `glm-4.1v-thinking-flash` | chat | 128K | yes |
| GLM-4.6V-Flash | `glm-4.6v-flash` | chat | — | yes |
| GLM-4.7-Flash | `glm-4.7-flash` | chat | 202K | — |
| CogView-3-Flash | `cogview-3-flash` | image | — | — |
| CogVideoX-Flash | `cogvideox-flash` | video | — | — |

## Quick test

```bash
curl https://aiapi-pro.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"glm-4.1v-thinking-flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
