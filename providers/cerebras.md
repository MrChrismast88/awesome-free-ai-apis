# Cerebras

**Group:** One-time trial credits · **Sign-up:** Card required · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- $5 after adding a verified payment method (expires after 30 days); Duration: 30 days
- Free quota: 1M tokens/day
- Rate limit: 5 RPM, 30K uncached / 90K total TPM, 1M tokens per hour and per day (Free Trial)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://cerebras.ai/inference
- Website: https://cerebras.ai/inference
- Base URL: `https://api.cerebras.ai/v1`

## Free models (2)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| GPT OSS 120B | `gpt-oss-120b` | chat | 128K | — |
| Qwen 3.8 27B | `qwen-3.8-27b` | chat | 128K | — |

## Quick test

```bash
curl https://api.cerebras.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"gpt-oss-120b","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
