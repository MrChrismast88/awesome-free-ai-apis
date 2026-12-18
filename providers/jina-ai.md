# Jina AI (Embeddings / Reader API)

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Free tokens on an auto-generated key (amount not stated on page); Duration: Keys do not expire
- Free quota: Token-based
- Rate limit: Free key: 100 RPM, 100K TPM (embeddings); IP limit 10,000 req/60s
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://jina.ai/embeddings/
- Website: https://jina.ai/embeddings/
- Base URL: `https://api.jina.ai/v1`

## Free models (5)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Jina ColBERT v2 | `jina-colbert-v2` | chat | 8K | — |
| Jina Embeddings v3 | `jina-embeddings-v3` | embedding | 8K | — |
| Jina Embeddings v5 Omni Small | `jina-embeddings-v5-omni-small` | embedding | — | yes |
| Jina Embeddings v5 Text Nano | `jina-embeddings-v5-text-nano` | embedding | — | — |
| Jina Embeddings v5 Text Small | `jina-embeddings-v5-text-small` | embedding | — | — |

## Quick test

```bash
curl https://api.jina.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"jina-colbert-v2","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
