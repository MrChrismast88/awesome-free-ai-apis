# Fireworks AI

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Free starter credit for new accounts (amount no longer stated by Fireworks; historically $1); Duration: One-time
- Free quota: Credit-based
- Rate limit: 10 RPM (no payment method) / up to 6,000 RPM (with card + credits)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://fireworks.ai/
- Website: https://fireworks.ai/
- Base URL: `https://api.fireworks.ai/inference/v1`

## Free models (7)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4.1 Flash | `accounts/fireworks/models/deepseek-v4p1-flash` | chat | 1M | — |
| GLM 5.3 | `accounts/fireworks/models/glm-5p3` | chat | 1M | — |
| GLM 5.3 Flash | `accounts/fireworks/models/glm-5p3-flash` | chat | — | — |
| GPT-OSS 120B | `accounts/fireworks/models/gpt-oss-120b` | chat | — | — |
| Kimi K3 | `accounts/fireworks/models/kimi-k3` | chat | 1M | — |
| MiniMax M3 | `accounts/fireworks/models/minimax-m3` | chat | — | — |
| Nemotron 3.5 Lightning 30B A3B | `accounts/fireworks/models/nemotron-lightning-3p5-30b-a3b` | chat | — | — |

## Quick test

```bash
curl https://api.fireworks.ai/inference/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"accounts/fireworks/models/deepseek-v4p1-flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
