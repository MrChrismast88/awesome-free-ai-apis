# OpenRouter

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** yes

## What is free
- 14 free model route(s) listed below.
- Free quota: 50 requests/day (up to 1000 with $10 topup)
- Rate limit: 20 requests/minute
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://openrouter.ai/
- Website: https://openrouter.ai/
- Base URL: `https://openrouter.ai/api/v1`
- Anthropic-compatible URL: `https://openrouter.ai/api`

## Free models (14)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Cohere North Mini Code | `cohere/north-mini-code:free` | chat | 256K | — |
| Dots3-Note Preview | `dots-studio/dots-3-note-preview:free` | chat | 512K | — |
| ERNIE 5.5 Flash Preview | `baidu/ernie-5.5-flash-preview:free` | chat | 1M | — |
| Gemma 4 26B A4B IT | `google/gemma-4-26b-a4b-it:free` | chat | 262K | — |
| Gemma 4 31B IT | `google/gemma-4-31b-it:free` | chat | 262K | — |
| LFM3 1.7B | `liquid/lfm-3-1.7b:free` | chat | 262K | — |
| Ling 3.2 Flash | `inclusionai/ling-3.2-flash:free` | chat | 1.1M | — |
| NVIDIA Nemotron 3 Ultra | `nvidia/nemotron-3-ultra-550b-a55b:free` | chat | 1M | — |
| NVIDIA Nemotron 3.5 Lightning | `nvidia/nemotron-3.5-lightning:free` | chat | 1M | — |
| Nemotron 3 Nano Omni 30B A3B Reasoning | `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | chat | 256K | yes |
| Nemotron 3.5 Super VL | `nvidia/nemotron-3.5-super-vl:free` | chat | 1M | yes |
| Particle-1 | `particle-ai/particle-1:free` | chat | 1.1M | — |
| Recursive Flint v1.0 (free) | `recursive/flint-v1.0:free` | chat | 262K | — |
| Inkling 2 Small | `thinkingmachines/inkling-2-small:free` | video | 1.1M | — |

## Quick test

```bash
curl https://openrouter.ai/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"cohere/north-mini-code:free","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
