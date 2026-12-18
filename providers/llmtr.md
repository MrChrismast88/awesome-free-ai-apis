# LLMTR

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 9 free model route(s) listed below.
- Free quota: Per-model daily allowance (e.g. 200K tokens/day on dated previews)
- Rate limit: Not published; lower allowance in an account's first 24h
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://llmtr.com/en/terms
- Website: https://llmtr.com/en/terms
- Base URL: `https://llmtr.com/v1`

## Free models (9)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4.1 Flash | `evren/deepseek-v4.1-flash-tr` | chat | 1.1M | — |
| GLM-5.3 | `evren/glm-5.3-fp8` | chat | 512K | — |
| Gemma 4 31B | `evren/gemma-4-31b` | chat | 256K | — |
| K-EXAONE 2.5 | `lgai/k-exaone-2.5` | chat | 524K | — |
| Nemotron 3 Ultra 550B | `nvidia/nemotron-3-ultra-550b-a55b` | chat | 1M | — |
| Nemotron 3.5 Super VL (free) | `nvidia/nemotron-3.5-super-vl-free` | chat | 1M | yes |
| Qwen3.8 27B (free) | `qwen/qwen3.8-27b-free` | chat | 131K | — |
| Qwen3.8 Flash Next | `evren/qwen3.8-flash-next` | chat | 256K | — |
| GPT-OSS Safeguard 20B | `openai/gpt-oss-safeguard-20b` | moderation | 131K | — |

## Quick test

```bash
curl https://llmtr.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"evren/deepseek-v4.1-flash-tr","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
