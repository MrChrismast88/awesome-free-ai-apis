# FreeInference

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** yes

## What is free
- 3 free model route(s) listed below.
- Free quota: No published daily cap
- Rate limit: Not published ("generous quota"; HTTP 429 when rate-limited)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://freeinference.org
- Website: https://freeinference.org
- Base URL: `https://freeinference.org/v1`
- Anthropic-compatible URL: `https://freeinference.org/anthropic`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash | `deepseek-v4-flash` | chat | 1M | — |
| Qwen3.6 35B A3B | `qwen3.6-35b` | chat | — | — |
| BGE-M3 (embeddings) | `bge-m3` | embedding | 8K | — |

## Quick test

```bash
curl https://freeinference.org/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-v4-flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
