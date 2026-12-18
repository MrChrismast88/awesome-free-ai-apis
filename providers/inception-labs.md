# Inception Labs

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 100M tokens; Duration: One-time (new accounts)
- Free quota: No daily cap: one-time 100M token grant
- Rate limit: 1,000 RPM, 1M input tokens/min, 100K output tokens/min (Free Tier)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://www.inceptionlabs.ai/
- Website: https://www.inceptionlabs.ai/
- Base URL: `https://api.inceptionlabs.ai/v1`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Mercury 2 | `mercury-2` | chat | 128K | — |
| Mercury 2.5 | `mercury-2.5` | chat | 260K | — |
| Mercury 3 | `mercury-3` | chat | 1M | — |

## Quick test

```bash
curl https://api.inceptionlabs.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"mercury-2","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
