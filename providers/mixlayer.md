# Mixlayer

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 1 free model route(s) listed below.
- Free quota: Not published
- Rate limit: Per-organization, per-model RPM/TPM (values shown in console only)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://docs.mixlayer.com/credits-and-limits
- Website: https://docs.mixlayer.com/credits-and-limits
- Base URL: `https://models.mixlayer.ai/v1`

## Free models (1)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Qwen3.5 4B (free) | `qwen/qwen3.5-4b-free` | chat | 131K | — |

## Quick test

```bash
curl https://models.mixlayer.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"qwen/qwen3.5-4b-free","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
