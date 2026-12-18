# Pollinations.ai

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 5 free model route(s) listed below.
- Free quota: Free usage paid from Quest Pollen earned in the dashboard
- Rate limit: API key required (anonymous access removed); no card
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://pollinations.ai
- Website: https://pollinations.ai
- Base URL: `https://gen.pollinations.ai/v1`

## Free models (5)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash | `deepseek/deepseek-v4-flash` | chat | 1M | — |
| GLM 5.3 Flash | `z-ai/glm-5.3-flash` | chat | 1M | — |
| GPT-OSS 20B | `openai/gpt-oss-20b` | chat | 131K | — |
| Kimi K2.6 | `moonshotai/kimi-k2.6` | chat | 262K | — |
| Mistral Large 3 | `mistralai/mistral-large-3` | chat | 256K | — |

## Quick test

```bash
curl https://gen.pollinations.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek/deepseek-v4-flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
