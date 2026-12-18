# Moark (Gitee AI)

**Group:** Renewable free credits · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** yes

## What is free
- 3 free model route(s) listed below.
- Free quota: 100 free calls/day per user (free experience access token)
- Rate limit: Not published
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://moark.com/docs/FAQ
- Website: https://moark.com/docs/FAQ
- Base URL: `https://api.moark.com/v1`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash 0731 | `deepseek-v4-flash-0731` | chat | — | — |
| GLM 5.3 Flash | `GLM-5.3-Flash` | chat | — | — |
| Qwen3.8 27B | `qwen3.8-27b` | chat | — | — |

## Quick test

```bash
curl https://api.moark.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-v4-flash-0731","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
