# SEA-LION API

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 4 free model route(s) listed below.
- Free quota: Not published
- Rate limit: 10 requests/minute per user (increase on request: sealion@aisingapore.org)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://docs.sea-lion.ai/guides/inferencing/api
- Website: https://docs.sea-lion.ai/guides/inferencing/api
- Base URL: `https://api.sea-lion.ai/v1`

## Free models (4)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Llama SEA-LION v3.5 70B Reasoning | `aisingapore/Llama-SEA-LION-v3.5-70B-R` | chat | 128K | — |
| Qwen SEA-LION v4.5 27B Instruct | `aisingapore/Qwen-SEA-LION-v4.5-27B-IT` | chat | 262K | — |
| SEA-LION Embedding 600M | `aisingapore/SEA-LION-ModernBERT-Embedding-600M` | embedding | 8K | — |
| SEA-Guard (safety) | `aisingapore/SEA-Guard` | moderation | — | — |

## Quick test

```bash
curl https://api.sea-lion.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"aisingapore/Llama-SEA-LION-v3.5-70B-R","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
