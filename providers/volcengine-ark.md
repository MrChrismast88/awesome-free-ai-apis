# Volcengine Ark (ByteDance Doubao)

**Group:** One-time trial credits · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Free trial token quota for new accounts (amount not published)
- Rate limit: Up to 500 RPM and 1M TPM for the listed models (not guaranteed)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://www.volcengine.com/product/ark
- Website: https://www.volcengine.com/product/ark
- Base URL: `https://ark.cn-beijing.volces.com/api/v3`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Doubao Seed 2.1 Pro | `doubao-seed-2-1-pro-260915` | chat | 1M | — |
| Doubao Seed 2.1 Turbo | `doubao-seed-2-1-turbo-260628` | chat | 256K | — |
| Doubao Seed Evolving | `doubao-seed-evolving` | chat | 1M | — |

## Quick test

```bash
curl https://ark.cn-beijing.volces.com/api/v3/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"doubao-seed-2-1-pro-260915","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
