# CheapLLM

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Free daily allowance on DeepSeek V4.1 Flash 1017 (amount not published)
- Rate limit: No per-key RPM/TPM cap; one request at a time per account
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://cheapllm.shop/
- Website: https://cheapllm.shop/
- Base URL: `https://cheapllm.shop/v1`

## Free models (1)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4.1 Flash 1017 | `deepseek-v4.1-flash-1017` | chat | — | — |

## Quick test

```bash
curl https://cheapllm.shop/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-v4.1-flash-1017","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
