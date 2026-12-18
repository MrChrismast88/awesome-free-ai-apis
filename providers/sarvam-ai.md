# Sarvam AI

**Group:** One-time trial credits · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- INR 100 free credits on signup; Duration: One-time; credits do not expire (per third-party list)
- Free quota: Credit-based
- Rate limit: Not published (higher on Enterprise)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://www.sarvam.ai/api-pricing
- Website: https://www.sarvam.ai/api-pricing
- Base URL: `https://api.sarvam.ai/v1`

## Free models (2)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Sarvam 105B | `sarvam-105b` | chat | — | — |
| Sarvam 105B Conversations | `sarvam-105b-conversations` | chat | — | — |

## Quick test

```bash
curl https://api.sarvam.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"sarvam-105b","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
