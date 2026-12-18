# Synap

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Daily free token allowance on Qwen3 Coder 30B, served on its own GPUs
- Free quota: 100K tokens + 50 requests/day for the first 7 days, then 50K tokens + 10 requests/day
- Rate limit: 10 requests/minute per key; max 4,096 output tokens per request
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://synap402.com/login
- Website: https://synap402.com
- Base URL: `https://synap402.com/v1`

## Free models (1)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Qwen3 Coder 30B | `qwen3-coder-30b` | chat | — | — |

## Quick test

```bash
curl https://synap402.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"qwen3-coder-30b","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
