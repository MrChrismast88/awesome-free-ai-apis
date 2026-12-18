# Nous Portal

**Group:** Permanent free tier · **Sign-up:** Card required · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- $0 plan, but a payment method is required at sign-up (Stripe $0 checkout)
- Free quota: Free models only (no monthly credit)
- Rate limit: Standard rate limits (figures not published)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://portal.nousresearch.com
- Website: https://portal.nousresearch.com
- Base URL: `https://inference-api.nousresearch.com/v1`

## Free models (4)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Hunyuan Hy4 Flash | `tencent/hy4-flash:free` | chat | 1.1M | — |
| Qwen4 Max | `qwen/qwen4-max:free` | chat | 1M | — |
| StepFun Step 3.7 Flash | `stepfun/step-3.7-flash:free` | chat | 262K | — |
| Upstage Solar Mini 4 | `upstage/solar-mini4:free` | chat | 524K | — |

## Quick test

```bash
curl https://inference-api.nousresearch.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"tencent/hy4-flash:free","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
