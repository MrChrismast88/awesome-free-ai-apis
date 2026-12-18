# OpenTyphoon (Typhoon API)

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 2 free model route(s) listed below.
- Free quota: No daily cap published
- Rate limit: 5 requests/second, 200 RPM (text models); 20 RPM for OCR
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://opentyphoon.ai
- Website: https://opentyphoon.ai
- Base URL: `https://api.opentyphoon.ai/v1`

## Free models (2)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Typhoon 2.5 30B A3B Instruct | `typhoon-v2.5-30b-a3b-instruct` | chat | — | — |
| Typhoon OCR 1.5 | `typhoon-ocr-v1.5` | ocr | — | — |

## Quick test

```bash
curl https://api.opentyphoon.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"typhoon-v2.5-30b-a3b-instruct","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
