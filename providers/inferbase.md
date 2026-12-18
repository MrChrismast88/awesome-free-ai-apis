# Inferbase

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 4 free model route(s) listed below.
- Free quota: $0.50 of managed model usage per day; 5,000 requests per month
- Rate limit: 100 managed requests per day
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://inferbase.ai
- Website: https://inferbase.ai
- Base URL: `https://api.inferbase.ai/v1`

## Free models (4)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash | `deepseek-v4-flash` | chat | 1M | — |
| GPT-OSS 120B | `openai-gpt-oss-120b` | chat | 128K | — |
| Gemma 4 31B IT | `google-gemma-4-31b-it` | chat | 256K | — |
| Qwen3.6 27B | `qwen3-6-27b` | chat | — | — |

## Quick test

```bash
curl https://api.inferbase.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-v4-flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
