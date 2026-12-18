# Baseten

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Free credits for new accounts (amount not published)
- Rate limit: 15 RPM (Basic unverified); 120 RPM (Basic verified); may vary by model
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://www.baseten.co/
- Website: https://www.baseten.co/
- Base URL: `https://inference.baseten.co/v1`

## Free models (7)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Pro 0813 | `deepseek-ai/DeepSeek-V4-Pro-0813` | chat | 1M | — |
| DeepSeek V4.1 Flash | `deepseek-ai/DeepSeek-V4.1-Flash` | chat | 1M | — |
| GLM 5.3 | `zai-org/GLM-5.3` | chat | 1M | — |
| GLM 5.3 Flash | `zai-org/GLM-5.3-Flash` | chat | 1M | — |
| GPT OSS 120B | `openai/gpt-oss-120b` | chat | 128K | — |
| Kimi K3 | `moonshotai/Kimi-K3` | chat | 1M | — |
| Nemotron 3 Ultra | `nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B` | chat | 202K | — |

## Quick test

```bash
curl https://inference.baseten.co/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-ai/DeepSeek-V4-Pro-0813","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
