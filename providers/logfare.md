# Logfare

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** yes

## What is free
- Free standard-tier models with fair-use limits
- Free quota: Not published
- Rate limit: Fair-use limits (figures not published)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://logfare.ai/register
- Website: https://logfare.ai
- Base URL: `https://logfare.ai/v1`
- Anthropic-compatible URL: `https://logfare.ai`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4.1 Flash | `deepseek-v4.1-flash` | chat | 1M | yes |
| DeepSeek V4.1 Flash 1017 | `deepseek-v4.1-flash-1017` | chat | 1M | yes |
| Logfare Auto (router) | `logfare/auto` | chat | — | yes |

## Quick test

```bash
curl https://logfare.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-v4.1-flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
