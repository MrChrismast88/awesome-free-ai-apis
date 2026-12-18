# UncensoredLabs

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Free trial access for new accounts (amount not published)
- Free quota: No daily quota published
- Rate limit: Not published (HTTP 429 with Retry-After when limited)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://uncensoredlabs.dev/
- Website: https://uncensoredlabs.dev/
- Base URL: `https://uncensoredlabs.dev/v1`

## Free models (8)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4.1 Flash 1017 | `deepseek-v4.1-flash-fast` | chat | 1M | — |
| DeepSeek V4.1 Flash 1017 Abliterated | `deepseek-v4.1-flash-1017-abliterated` | chat | 1M | — |
| DeepSeek V4.1 Flash 1017 Fast Abliterated | `deepseek-v4.1-flash-abliterated-fast` | chat | 1M | — |
| GLM-5.3 Abliterated | `glm-5.3-abliterated` | chat | 1M | — |
| GLM-5.3 Flash Abliterated | `glm-5.3-flash-abliterated` | chat | 1M | — |
| Kimi K3.1 Pro | `kimi-k3.1-pro` | chat | 1M | — |
| Kimi K3.1 Pro Abliterated | `kimi-k3.1-pro-abliterated` | chat | 1M | — |
| MiniMax M3.1 Flash | `minimax-m3.1-flash` | chat | 1M | — |

## Quick test

```bash
curl https://uncensoredlabs.dev/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-v4.1-flash-fast","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
