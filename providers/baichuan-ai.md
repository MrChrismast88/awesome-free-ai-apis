# Baichuan AI

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Trial credits for new accounts (terms not published)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://platform.baichuan-ai.com/
- Website: https://platform.baichuan-ai.com/
- Base URL: `https://api.baichuan-ai.com/v1`

## Free models (6)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Baichuan-M3 | `Baichuan-M3` | chat | 32K | — |
| Baichuan-M3-Plus | `Baichuan-M3-Plus` | chat | 32K | — |
| Baichuan3-Turbo-128k | `Baichuan3-Turbo-128k` | chat | 128K | — |
| Baichuan4 | `Baichuan4` | chat | 32K | — |
| Baichuan4-Air | `Baichuan4-Air` | chat | 32K | — |
| Baichuan4-Turbo | `Baichuan4-Turbo` | chat | 32K | — |

## Quick test

```bash
curl https://api.baichuan-ai.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"Baichuan-M3","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
