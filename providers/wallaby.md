# Wallaby

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** yes

## What is free
- $0.50 free trial credit, no card
- Free quota: Credit-based
- Rate limit: Not published
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://api.wallabytoken.com/register
- Website: https://wallabytoken.com/pricing
- Base URL: `https://api.wallabytoken.com/v1`

## Free models (2)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Kimi K3 | `kimi-k3` | chat | — | — |
| Kimi K3.1 Pro | `kimi-k3.1-pro` | chat | — | yes |

## Quick test

```bash
curl https://api.wallabytoken.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"kimi-k3","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
