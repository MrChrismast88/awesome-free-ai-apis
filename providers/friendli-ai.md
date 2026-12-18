# Friendli AI

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Trial credits at onboarding (amount not published); Duration: One-time
- Free quota: Credit-based
- Rate limit: Tier 0: adaptive (60 RPM from Tier 1)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://friendli.ai/
- Website: https://friendli.ai/
- Base URL: `https://inference.friendli.ai/v1`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| GLM 5.3 Flash | `zai-org/GLM-5.3-Flash` | chat | 1M | — |
| GLM-5.1 | `zai-org/GLM-5.1` | chat | — | — |
| Gemma 4 31B | `google/gemma-4-31B-it` | chat | 262K | — |

## Quick test

```bash
curl https://inference.friendli.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"zai-org/GLM-5.3-Flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
