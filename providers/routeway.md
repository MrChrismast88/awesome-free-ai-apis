# Routeway

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 1 free model route(s) listed below.
- Free quota: 200 requests/day
- Rate limit: 5 RPM on :free models
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://routeway.ai/
- Website: https://routeway.ai/
- Base URL: `https://api.routeway.ai/v1`

## Free models (1)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| MiniMax M3.1 Flash (free) | `minimax-m3.1-flash:free` | chat | 42K | — |

## Quick test

```bash
curl https://api.routeway.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"minimax-m3.1-flash:free","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
