# VLM Run Gateway

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 100 free credits on sign-up (~$1, at $0.01/credit); Duration: One-time, then pay-as-you-go
- Free quota: Anonymous: 100 requests/day per IP
- Rate limit: Anonymous: 10/min, 30/hr per IP; with free key: 240/min, 10,000/hr
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://docs.vlm.run/gateway/rate-limits
- Website: https://docs.vlm.run/gateway/rate-limits
- Base URL: `https://gateway.vlm.run/v1/openai`

## Free models (5)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DiffusionGemma 26B A4B | `google/diffusiongemma-26b-a4b-it` | chat | 82K | — |
| Gemma 4 26B A4B IT | `google/gemma4-26b-a4b-it` | chat | 82K | — |
| Qwen3.5 0.8B | `qwen/qwen3.5-0.8b` | chat | 82K | — |
| Qwen3.8 27B | `qwen/qwen3.8-27b` | chat | 168K | — |
| GLM OCR | `zai-org/glm-ocr` | ocr | 8K | — |

## Quick test

```bash
curl https://gateway.vlm.run/v1/openai/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"google/diffusiongemma-26b-a4b-it","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
