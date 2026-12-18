# SimpleLLM

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 2 free model route(s) listed below.
- Free quota: Free-model hourly/daily request and token allowances (values per account, not published)
- Rate limit: Account-specific (read via GET /v1/rate-limit)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://simplellm.eu/docs/
- Website: https://simplellm.eu/docs/
- Base URL: `https://api.simplellm.eu/v1`

## Free models (2)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Gemma E4B Free | `free-gemma-4-E4B` | chat | 50K | — |
| Llama 3.1 8B Free | `free-Llama-3.1-8B-Instruct` | chat | 131K | — |

## Quick test

```bash
curl https://api.simplellm.eu/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"free-gemma-4-E4B","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
