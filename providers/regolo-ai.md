# Regolo.ai

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 30-day trial, 1M tokens/day, no card; Duration: 30 days
- Free quota: 1M tokens per day during the 30-day trial
- Rate limit: Not published (trial)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://regolo.ai
- Website: https://regolo.ai
- Base URL: `https://api.regolo.ai/v1`

## Free models (6)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Apertus 70B | `apertus-70b` | chat | — | — |
| GLM-5.2 | `glm5.2` | chat | — | — |
| GPT-OSS 120B | `gpt-oss-120b` | chat | 128K | — |
| Gemma 4 31B | `gemma4-31b` | chat | — | — |
| Mistral Small 4 119B | `mistral-small-4-119b` | chat | — | — |
| Qwen3.8 27B | `qwen3.8-27b` | chat | — | — |

## Quick test

```bash
curl https://api.regolo.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"apertus-70b","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
