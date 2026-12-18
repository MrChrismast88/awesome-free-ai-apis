# AMD Radeon Cloud (Token Factory)

**Group:** Renewable free credits · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 7 free model route(s) listed below.
- Free quota: Daily cap in points (pts), per account; resets 00:00 UTC+8
- Rate limit: 20 RPM per account, 30 RPM per API key, 120 RPM per IP, 8 concurrent requests per key
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://developer.amd.com.cn/radeon/tokenfactory
- Website: https://developer.amd.com.cn/radeon/tokenfactory
- Base URL: `https://developer.amd.com.cn/radeon/api/v1`

## Free models (7)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek-V4.1-Flash | `DeepSeek-V4.1-Flash` | chat | — | — |
| GLM-5.3-Flash | `GLM-5.3-Flash` | chat | — | — |
| Gemma-4-31B-IT | `Gemma-4-31B-IT` | chat | — | — |
| MiMo-V2.6-Flash | `MiMo-V2.6-Flash` | chat | — | — |
| MiniCPM-V-4.7-35B-A3B | `MiniCPM-V-4.7-35B-A3B` | chat | — | — |
| Qwen3.8-27B | `Qwen3.8-27B` | chat | — | — |
| Qwen3.8-Flash-Next | `Qwen3.8-Flash-Next` | chat | — | — |

## Quick test

```bash
curl https://developer.amd.com.cn/radeon/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"DeepSeek-V4.1-Flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
