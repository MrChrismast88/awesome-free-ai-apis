# OrcaRouter

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 5 free model route(s) listed below.
- Free quota: 50 requests/day without top-up (Hy4 preview: 250/day), reset at 00:00 UTC
- Rate limit: 10 RPM without top-up (Hy4 preview: 50 RPM)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://www.orcarouter.ai/
- Website: https://www.orcarouter.ai/
- Base URL: `https://api.orcarouter.ai/v1`

## Free models (5)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash (Free) | `deepseek/deepseek-v4-flash-free` | chat | 1M | — |
| DeepSeek V4.1 Flash (Free) | `deepseek/deepseek-v4.1-flash-free` | chat | 1M | — |
| GLM 5.3 Flash (Free) | `z-ai/glm-5.3-flash-free` | chat | 1M | — |
| Tencent Hy3 (Free) | `tencent/hy3-free` | chat | 256K | — |
| Tencent Hy4 preview (Free) | `tencent/hy4-preview-free` | chat | 1M | — |

## Quick test

```bash
curl https://api.orcarouter.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek/deepseek-v4-flash-free","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
