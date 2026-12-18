# Token Harbor

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** yes

## What is free
- 3 free model route(s) listed below.
- Free quota: Free allowance, resets on a rolling 7-day period
- Rate limit: 60 requests/min and 1,800/hour per account (100/min, 3,000/hour per IP)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://tokenharbor.ai
- Website: https://tokenharbor.ai
- Base URL: `https://tokenharbor.ai/v1`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4.1 Flash | `deepseek-v4.1-flash:free` | chat | — | — |
| MiMo V2.6 Flash | `mimo-v2.6-flash:free` | chat | — | — |
| TH-Rudder | `th-rudder` | chat | — | — |

## Quick test

```bash
curl https://tokenharbor.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-v4.1-flash:free","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
