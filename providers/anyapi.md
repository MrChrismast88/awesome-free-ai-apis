# AnyAPI

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Free plan: 100K AnyTokens per day plus all models marked (free)
- Free quota: 100K AnyTokens/day
- Rate limit: Limited API calls on the Free plan (figures not published)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://dash.anyapi.ai/
- Website: https://anyapi.ai/pricing
- Base URL: `https://api.anyapi.ai/v1`

## Free models (2)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Gemma 3n 4B (free) | `google/gemma-3n-4b:free` | chat | 33K | — |
| Qwen2.5 Coder 32B Instruct (free) | `qwen/qwen2.5-coder-32b-instruct:free` | chat | 131K | — |

## Quick test

```bash
curl https://api.anyapi.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"google/gemma-3n-4b:free","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
