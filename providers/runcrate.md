# Runcrate (free inference)

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Free inference on selected open models (limits shown in the dashboard)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://www.runcrate.ai/inference/free
- Website: https://www.runcrate.ai/inference/free
- Base URL: `https://api.runcrate.ai/v1`

## Free models (5)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4.1 Flash | `deepseek-ai/DeepSeek-V4.1-Flash` | chat | — | — |
| GLM 5.3 | `zai-org/GLM-5.3` | chat | — | — |
| GLM 5.3 Flash | `zai-org/GLM-5.3-Flash` | chat | — | — |
| Qwen3.8 Flash | `Qwen/Qwen3.8-Flash` | chat | — | — |
| gpt-oss 120B | `openai/gpt-oss-120b` | chat | — | — |

## Quick test

```bash
curl https://api.runcrate.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-ai/DeepSeek-V4.1-Flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
