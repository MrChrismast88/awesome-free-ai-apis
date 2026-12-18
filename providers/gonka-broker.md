# Gonka Broker

**Group:** Renewable free credits · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** yes

## What is free
- 3 free model route(s) listed below.
- Free quota: Monthly free token grant after SMS verification (does not accumulate)
- Rate limit: Network limits (see docs.gonkabroker.com Limits & Quotas)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://gonkabroker.com
- Website: https://gonkabroker.com
- Base URL: `https://proxy.gonkabroker.com/v1`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash 0731 | `deepseek-ai/DeepSeek-V4-Flash-0731` | chat | — | — |
| GLM-5.3 Flash | `zai-org/GLM-5.3-Flash` | chat | 1M | — |
| MiniMax M2.7 | `MiniMaxAI/MiniMax-M2.7` | chat | — | — |

## Quick test

```bash
curl https://proxy.gonkabroker.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-ai/DeepSeek-V4-Flash-0731","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
