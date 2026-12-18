# Novita AI

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- No automatic sign-up credit; $10 per referral (both sides); Duration: One-time
- Free quota: Credit-based
- Rate limit: 60 RPM
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://novita.ai/
- Website: https://novita.ai/
- Base URL: `https://api.novita.ai/v3/openai`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| GLM 5.3 | `zai-org/glm-5.3` | chat | 1M | — |
| Llama 3.3 70B Instruct | `meta-llama/llama-3.3-70b-instruct` | chat | 131K | — |
| Qwen3.8 27B | `qwen/qwen3.8-27b` | chat | — | — |

## Quick test

```bash
curl https://api.novita.ai/v3/openai/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"zai-org/glm-5.3","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
