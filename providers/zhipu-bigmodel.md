# Zhipu BigModel (China)

**Group:** Permanent free tier · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 6 free model route(s) listed below.
- Free quota: Not published
- Rate limit: Low concurrency on free Flash models (GLM-4.7-Flash reported at 1 concurrent request)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://docs.bigmodel.cn/cn/guide/start/model-overview
- Website: https://docs.bigmodel.cn/cn/guide/start/model-overview
- Base URL: `https://open.bigmodel.cn/api/paas/v4`

## Free models (6)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| GLM-4-Flash-250414 | `glm-4-flash-250414` | chat | 128K | — |
| GLM-4.1V-Thinking-Flash | `glm-4.1v-thinking-flash` | chat | 64K | yes |
| GLM-4.5-Flash | `glm-4.5-flash` | chat | 128K | — |
| GLM-4.6V-Flash (vision) | `glm-4.6v-flash` | chat | 128K | yes |
| GLM-4.7-Flash | `glm-4.7-flash` | chat | 200K | — |
| GLM-4V-Flash | `glm-4v-flash` | chat | 16K | — |

## Quick test

```bash
curl https://open.bigmodel.cn/api/paas/v4/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"glm-4-flash-250414","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
