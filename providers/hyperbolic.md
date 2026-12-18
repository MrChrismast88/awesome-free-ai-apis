# Hyperbolic

**Group:** One-time trial credits · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- $1 after phone verification (Free Tier); Duration: One-time
- Free quota: Credit-based
- Rate limit: 300 requests/minute per API key
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://app.hyperbolic.xyz/
- Website: https://app.hyperbolic.xyz/
- Base URL: `https://api.hyperbolic.ai/inference/v1`

## Free models (5)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash 0731 | `deepseek-v4-flash-0731` | chat | — | — |
| DeepSeek V4.1 Flash | `deepseek-v4.1-flash` | chat | — | — |
| GLM-5.3 Flash | `glm-5.3-flash` | chat | — | — |
| MiMo V2.6 Flash | `mimo-v2.6-flash` | chat | — | — |
| Qwen3.8 27B | `qwen3.8-27b` | chat | — | — |

## Quick test

```bash
curl https://api.hyperbolic.ai/inference/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-v4-flash-0731","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
