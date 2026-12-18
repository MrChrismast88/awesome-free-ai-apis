# BazaarLink

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 4 free model route(s) listed below.
- Free quota: 60 weighted units/day (120 with credit), resets 00:00 UTC
- Rate limit: 10 RPM (20 RPM with any credit), 2 concurrent requests
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://bazaarlink.ai/free
- Website: https://bazaarlink.ai/free
- Base URL: `https://api.bazaarlink.ai/v1`

## Free models (4)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash 0731 (free) | `deepseek/deepseek-v4-flash-0731free:free` | chat | — | — |
| Glyph Cluster (stealth) | `stealth/glyph-cluster:free` | chat | — | — |
| Nemotron 3.5 Lightning (free) | `nvidia/nemotron-3.5-lightning-free:free` | chat | — | — |
| Qwen3.7 Flash | `qwen/qwen3.7-flash:free` | chat | — | — |

## Quick test

```bash
curl https://api.bazaarlink.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek/deepseek-v4-flash-0731free:free","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
