# Cloudflare Workers AI

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 16 free model route(s) listed below.
- Free quota: 10,000 neurons/day
- Rate limit: Varies by model
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://dash.cloudflare.com/
- Website: https://dash.cloudflare.com/
- Base URL: `https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1`

## Free models (16)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Apertus v1.5 8B | `@cf/swiss-ai/apertus-v1.5-8b` | chat | 262K | — |
| EuroLLM 9B | `@cf/utter-project/eurollm-9b-it` | chat | 32K | — |
| GLM 4.7 Flash | `@cf/zai-org/glm-4.7-flash` | chat | 131K | — |
| GPT OSS 120B | `@cf/openai/gpt-oss-120b` | chat | 128K | — |
| GPT OSS 20B | `@cf/openai/gpt-oss-20b` | chat | 128K | — |
| Gemma 4 26B A4B | `@cf/google/gemma-4-26b-a4b-it` | chat | 256K | — |
| Gemma SEA-LION v4 27B | `@cf/aisingapore/gemma-sea-lion-v4-27b-it` | chat | 128K | — |
| Granite 4.0 H Micro | `@cf/ibm-granite/granite-4.0-h-micro` | chat | 131K | — |
| Llama 3.2 11B Vision | `@cf/meta/llama-3.2-11b-vision-instruct` | chat | 128K | yes |
| Llama 3.3 70B Instruct (fp8 fast) | `@cf/meta/llama-3.3-70b-instruct-fp8-fast` | chat | 24K | — |
| Llama 4 Scout 17B | `@cf/meta/llama-4-scout-17b-16e-instruct` | chat | 131K | yes |
| Mistral Small 3.1 24B | `@cf/mistralai/mistral-small-3.1-24b-instruct` | chat | 128K | — |
| Qwen2.5 Coder 32B | `@cf/qwen/qwen2.5-coder-32b-instruct` | chat | 32K | — |
| Qwen3.8 27B | `@cf/qwen/qwen3.8-27b` | chat | 262K | — |
| FLUX.2 Dev (image) | `@cf/black-forest-labs/flux-2-dev` | image | — | — |
| Whisper Large v3 Turbo | `@cf/openai/whisper-large-v3-turbo` | transcription | — | — |

## Quick test

```bash
curl https://api.cloudflare.com/client/v4/accounts/{account_id}/ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"@cf/swiss-ai/apertus-v1.5-8b","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
