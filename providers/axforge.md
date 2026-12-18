# AxForge

**Group:** Renewable free credits · **Sign-up:** Card required · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 3M free serverless tokens every 30 days (launch offer; $0 card check)
- Rate limit: 120 calls/minute per key for each kind of call; 1 concurrent call on free accounts
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://axforge.ai/
- Website: https://axforge.ai/
- Base URL: `https://api.axforge.ai/v1`

## Free models (4)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| GLM-5.3-Flash | `glm-5.3-flash` | chat | 500K | — |
| MiMo-V2.6-Flash | `mimo-v2.6-flash` | chat | 262K | — |
| Qwen3.8 27B | `qwen3.8-27b` | chat | 262K | — |
| Qwen3.8 Flash Next | `qwen3.8-flash-next` | chat | 500K | — |

## Quick test

```bash
curl https://api.axforge.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"glm-5.3-flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
