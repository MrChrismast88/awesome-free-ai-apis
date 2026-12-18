# Aion Labs

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 3 free model route(s) listed below.
- Free quota: Daily free credit allowance (amount not published by Aion Labs)
- Rate limit: Not published (daily credit allowance)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://www.aionlabs.ai/pricing/
- Website: https://www.aionlabs.ai/pricing/
- Base URL: `https://api.aionlabs.ai/v1`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Aion 2.0 | `aion-labs/aion-2.0` | chat | 131K | — |
| Aion 3.0 Mini | `aion-labs/aion-3.0-mini` | chat | 131K | — |
| Aion 3.5 Mini | `aion-labs/aion-3.5-mini` | chat | 262K | — |

## Quick test

```bash
curl https://api.aionlabs.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"aion-labs/aion-2.0","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
