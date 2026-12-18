# Dahl Inference

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 100M free tokens (one-time launch promotion)
- Free quota: No daily cap: one-time 100M token promotion
- Rate limit: Not published
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://inference.dahl.global/
- Website: https://inference.dahl.global/
- Base URL: `https://inference.dahl.global/v1`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash 0731 | `deepseek-ai/DeepSeek-V4-Flash-0731` | chat | — | — |
| GLM-5.3 Flash | `zai-org/GLM-5.3-Flash` | chat | — | — |
| MiniMax M2.7 | `MiniMaxAI/MiniMax-M2.7` | chat | — | — |

## Quick test

```bash
curl https://inference.dahl.global/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-ai/DeepSeek-V4-Flash-0731","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
