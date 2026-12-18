# Inpherio

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 5 free model route(s) listed below.
- Free quota: Up to 100 free calls/day across all free models
- Rate limit: Up to 50 calls/hour per model (each model has its own limit); one free request at a time
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://inpherio.co.uk/
- Website: https://inpherio.co.uk/
- Base URL: `https://inpherio.co.uk/v1`

## Free models (5)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Granite 3.3 2B | `granite3.3:2b` | chat | 131K | — |
| Qwen3.5 0.8B | `qwen3.5:0.8b` | chat | 262K | — |
| Qwen3.5 2B | `qwen3.5:2b` | chat | 262K | — |
| EmbeddingGemma 2 270M | `embeddinggemma-2:270m` | embedding | — | — |
| Qwen3 Embedding 0.6B | `qwen3-embedding:0.6b` | embedding | — | — |

## Quick test

```bash
curl https://inpherio.co.uk/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"granite3.3:2b","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
