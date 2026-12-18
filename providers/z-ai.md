# Z.AI (GLM)

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** yes

## What is free
- 3 free model route(s) listed below.
- Free quota: ~1,000 requests/day (Flash tier)
- Rate limit: ~1 request/second (Flash models)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://z.ai/
- Website: https://z.ai/
- Base URL: `https://api.z.ai/api/paas/v4`
- Anthropic-compatible URL: `https://api.z.ai/api/anthropic`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| GLM-4.5-Flash | `glm-4.5-flash` | chat | 128K | — |
| GLM-4.6V-Flash (vision) | `glm-4.6v-flash` | chat | — | yes |
| GLM-4.7-Flash | `glm-4.7-flash` | chat | 128K | — |

## Quick test

```bash
curl https://api.z.ai/api/paas/v4/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"glm-4.5-flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
