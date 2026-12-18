# BeatAPI

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 3 free text models for a limited time, no top-up needed
- Free quota: Daily allowance (may change)
- Rate limit: 1 successful free request/minute before the first top-up (up to 10 after)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://beatapi.io/dashboard/apikeys
- Website: https://beatapi.io
- Base URL: `https://api.beatapi.io/v1`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4.1 Flash (free) | `deepseek-v4.1-flash-free` | chat | — | — |
| GLM-5.3-Flash (free) | `glm-5.3-flash-free` | chat | — | — |
| Hunyuan HY4 Flash (free) | `hy4-flash-free` | chat | — | — |

## Quick test

```bash
curl https://api.beatapi.io/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-v4.1-flash-free","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
