# SenseNova (SenseTime)

**Group:** Permanent free tier · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 1 free model route(s) listed below.
- Free quota: Not published (\"限时放量\" during public beta)
- Rate limit: Not published
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://www.sensenova.cn/token-plan
- Website: https://www.sensenova.cn/token-plan
- Base URL: `https://token.sensenova.cn/v1`

## Free models (1)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| SenseNova 6.8 Flash Lite | `sensenova-6.8-flash-lite` | chat | — | — |

## Quick test

```bash
curl https://token.sensenova.cn/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"sensenova-6.8-flash-lite","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
