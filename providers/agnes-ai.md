# Agnes AI

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 3 free model route(s) listed below.
- Free quota: Not published
- Rate limit: About 30 RPM per account (video 2 RPM), per third-party listings
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://agnes-ai.com
- Website: https://agnes-ai.com
- Base URL: `https://apihub.agnes-ai.com/v1`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Agnes 2.5 Flash | `agnes-2.5-flash` | chat | 512K | — |
| Agnes 3.0 Flash | `agnes-3.0-flash` | chat | 512K | — |
| Agnes Image 2.1 Flash (image) | `agnes-image-2.1-flash` | image | — | — |

## Quick test

```bash
curl https://apihub.agnes-ai.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"agnes-2.5-flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
