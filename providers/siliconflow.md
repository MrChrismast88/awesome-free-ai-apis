# SiliconFlow

**Group:** Permanent free tier · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- $1; Duration: One-time (starter credit for all accounts)
- Free quota: Not published on the public site
- Rate limit: Fixed limits on free models, shown in the console after login
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://www.siliconflow.cn/pricing
- Website: https://www.siliconflow.cn/pricing
- Base URL: `https://api.siliconflow.cn/v1`

## Free models (7)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek R1 0528 Qwen3 8B | `deepseek-ai/DeepSeek-R1-0528-Qwen3-8B` | chat | 131K | — |
| GLM-4 9B 0414 | `THUDM/GLM-4-9B-0414` | chat | 32K | — |
| GLM-Z1 9B | `THUDM/GLM-Z1-9B-0414` | chat | — | — |
| Qwen2.5 7B Instruct | `Qwen/Qwen2.5-7B-Instruct` | chat | — | — |
| Qwen3 8B | `Qwen/Qwen3-8B` | chat | 128K | — |
| Qwen3.5 4B | `Qwen/Qwen3.5-4B` | chat | 262K | — |
| Xing4.0 29B A4B | `XingChenAGI/Xing4.0-29B` | chat | 256K | — |

## Quick test

```bash
curl https://api.siliconflow.cn/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-ai/DeepSeek-R1-0528-Qwen3-8B","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
