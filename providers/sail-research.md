# Sail Research

**Group:** Renewable free credits · **Sign-up:** Card required · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- $5 free credits every month (payment method attached); Duration: Monthly, renewing
- Free quota: Credit-based
- Rate limit: Not published for Free plan (most relaxed on flex window)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://docs.sailresearch.com/pricing
- Website: https://docs.sailresearch.com/pricing
- Base URL: `https://api.sailresearch.com/v1`

## Free models (6)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Pro 0813 | `deepseek-ai/DeepSeek-V4-Pro-0813` | chat | — | — |
| DeepSeek V4.1 Flash 1017 | `deepseek-ai/DeepSeek-V4.1-Flash-1017` | chat | — | — |
| GLM 5.3 | `zai-org/GLM-5.3` | chat | — | — |
| GLM 5.3 Flash | `zai-org/GLM-5.3-Flash` | chat | — | — |
| Gemma 4 31B IT | `google/gemma-4-31B-it` | chat | — | — |
| Kimi K3 | `moonshotai/Kimi-K3` | chat | — | — |

## Quick test

```bash
curl https://api.sailresearch.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-ai/DeepSeek-V4-Pro-0813","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
