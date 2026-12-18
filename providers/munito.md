# Munito AI

**Group:** Renewable free credits · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** yes

## What is free
- Free tier for new accounts with a verified phone number, when capacity is available
- Free quota: Daily free allowance (amount not published on the pricing page)
- Rate limit: Not published
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://console.munito.ai/
- Website: https://docs.munito.ai/pricing
- Base URL: `https://api.munito.ai/inference/v1`

## Free models (5)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash | `deepseek-ai/deepseek-v4-flash` | chat | 1M | — |
| DeepSeek V4.1 Flash 1017 | `deepseek-ai/deepseek-v4.1-flash-1017` | chat | 1M | — |
| GLM-5.3-Flash | `zai-org/glm-5.3-flash` | chat | 1M | — |
| Gemma 4 12B | `google/gemma-4-12b` | chat | 32K | — |
| Qwen3.8 27B | `qwen/qwen3.8-27b` | chat | 256K | — |

## Quick test

```bash
curl https://api.munito.ai/inference/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-ai/deepseek-v4-flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
