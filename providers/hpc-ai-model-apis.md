# HPC-AI Model APIs

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- $2 free voucher on signup ($4 with an invite code, per third-party list); Duration: One-time
- Free quota: Credit-based
- Rate limit: Not published
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://www.hpc-ai.com/model-apis
- Website: https://www.hpc-ai.com/model-apis
- Base URL: `https://api.hpc-ai.com/inference/v1`

## Free models (1)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Kimi K2.7 Code | `moonshotai/kimi-k2.7-code` | chat | — | — |

## Quick test

```bash
curl https://api.hpc-ai.com/inference/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"moonshotai/kimi-k2.7-code","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
