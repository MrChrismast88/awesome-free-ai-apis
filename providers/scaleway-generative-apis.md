# Scaleway Generative APIs

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 1M tokens (+60 min audio transcription), all serverless models; Duration: One-time
- Free quota: Credit-based
- Rate limit: Organization quota in tokens/minute (see console)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://console.scaleway.com/generative-api/models
- Website: https://console.scaleway.com/generative-api/models
- Base URL: `https://api.scaleway.ai/v1`

## Free models (19)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash (0731) | `deepseek-v4-flash-0731` | chat | 256K | — |
| DeepSeek V4.1 Flash (1017) | `deepseek-v4.1-flash-1017` | chat | 256K | — |
| Devstral 2 123B | `devstral-2-123b-instruct-2512` | chat | 200K | — |
| GLM 5.3 | `glm-5.3` | chat | 256K | — |
| GPT-OSS 120B | `gpt-oss-120b` | chat | 128K | — |
| Gemma 3 27B IT | `gemma-3-27b-it` | chat | 40K | yes |
| Gemma 4 26B A4B IT | `gemma-4-26b-a4b-it` | chat | 256K | — |
| Holo2 30B A3B | `holo2-30b-a3b` | chat | 22K | — |
| Llama 3.3 70B Instruct | `llama-3.3-70b-instruct` | chat | 128K | — |
| Mistral Medium 3.5 128B | `mistral-medium-3.5-128b` | chat | 128K | — |
| Mistral Small 3.2 24B | `mistral-small-3.2-24b-instruct-2506` | chat | 128K | — |
| Pixtral 12B | `pixtral-12b-2409` | chat | 128K | yes |
| Qwen3 235B A22B Instruct 2507 | `qwen3-235b-a22b-instruct-2507` | chat | 250K | — |
| Qwen3 Coder 30B A3B | `qwen3-coder-30b-a3b-instruct` | chat | 128K | — |
| Qwen3.5 397B A17B | `qwen3.5-397b-a17b` | chat | — | — |
| Qwen3.6 35B A3B | `qwen3.6-35b-a3b` | chat | 256K | — |
| Qwen3.8 27B | `qwen3.8-27b` | chat | — | — |
| Voxtral Small 24B | `voxtral-small-24b-2507` | chat | 32K | — |
| Whisper Large v3 | `whisper-large-v3` | transcription | — | — |

## Quick test

```bash
curl https://api.scaleway.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-v4-flash-0731","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
