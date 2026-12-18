# AMD Token Lab

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Free access through AMD Developer member perks (amount not published)
- Free quota: None specified
- Rate limit: 20 requests/minute per key
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://developer.amd.com/member-perks/
- Website: https://developer.amd.com/member-perks/
- Base URL: `https://api.tokenlab.amd.com/v1`

## Free models (6)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek-V4-Flash | `` | chat | — | — |
| DeepSeek-V4.1-Flash | `` | chat | — | — |
| Gemma-4-31B-IT | `` | chat | 262K | — |
| MiniCPM-V-4.7-35B-A3B | `` | chat | — | — |
| MiniCPM5-2B | `` | chat | — | — |
| Qwen3.8-27B | `` | chat | — | — |

## Quick test

```bash
curl https://api.tokenlab.amd.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
