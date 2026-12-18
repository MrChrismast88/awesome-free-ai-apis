# AIHubMix (free models)

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** yes

## What is free
- 8 free model route(s) listed below.
- Free quota: 100 requests/day and 1M tokens/day per account (500 RPD on some, e.g. glm-4.7-flash-free, coding-minimax-m3-free)
- Rate limit: 5 RPM per account on most *-free routes
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://aihubmix.com
- Website: https://aihubmix.com
- Base URL: `https://aihubmix.com/v1`

## Free models (8)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Coding GLM 5.3 (free) | `coding-glm-5.3-free` | chat | 1M | — |
| Coding GLM 5.3 Flash (free) | `coding-glm-5.3-flash-free` | chat | 1M | — |
| Coding Kimi K3 (free) | `coding-kimi-k3-free` | chat | 1M | — |
| Coding MiniMax M3 (free) | `coding-minimax-m3-free` | chat | 1M | — |
| GLM 4.7 Flash (free) | `glm-4.7-flash-free` | chat | 200K | — |
| Gemma 4 31B IT (free) | `gemma-4-31b-it-free` | chat | 262K | — |
| Nemotron 3 Ultra 550B A55B (free) | `nemotron-3-ultra-550b-a55b-free` | chat | 1M | — |
| Xiaomi MiMo V2.6 Pro (free) | `xiaomi-mimo-v2.6-pro-free` | chat | 1M | — |

## Quick test

```bash
curl https://aihubmix.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"coding-glm-5.3-free","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
