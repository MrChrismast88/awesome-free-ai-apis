# Qwen (Alibaba)

**Group:** One-time trial credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- ~1M tokens per model, 90 days (Singapore; newer models only since Oct 29, 2026); Duration: One-time per model
- Free quota: Credit-based
- Rate limit: 60 RPM
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://bailian.console.alibabacloud.com/
- Website: https://bailian.console.alibabacloud.com/
- Base URL: `https://dashscope-intl.aliyuncs.com/compatible-mode/v1`

## Free models (4)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Qwen3.7 Max | `qwen3.7-max` | chat | — | — |
| Qwen3.7 Plus | `qwen3.7-plus` | chat | — | — |
| Qwen3.8 Flash | `qwen3.8-flash` | chat | — | — |
| Qwen3.8 Max | `qwen3.8-max` | chat | — | — |

## Quick test

```bash
curl https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"qwen3.7-max","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
