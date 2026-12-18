# Hanzo AI

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 5 free model route(s) listed below.
- Free quota: 50 requests/day (provider's published figure)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://hanzo.ai/
- Website: https://hanzo.ai/
- Base URL: `https://api.hanzo.ai/v1`

## Free models (5)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Hanzo Zen | `hanzo/zen` | chat | 1M | — |
| Nemotron 3 Ultra | `nvidia/nemotron-3-ultra-550b-a55b` | chat | 262K | — |
| Nemotron 3.5 Lightning 30B | `nvidia/nemotron-3.5-lightning-30b-a3b` | chat | 1M | — |
| Zen Coder | `zen-coder` | chat | 1M | — |
| Zen VL | `zen-vl` | chat | 1M | yes |

## Quick test

```bash
curl https://api.hanzo.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"hanzo/zen","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
