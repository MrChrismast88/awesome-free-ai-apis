# Requesty

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 8 free model route(s) listed below.
- Free quota: 200 requests/day (new orgs) / 1,000/day (paying orgs), shared across free models
- Rate limit: 20 RPM on free models (60 RPM for paying orgs)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://requesty.ai/
- Website: https://requesty.ai/
- Base URL: `https://router.requesty.ai/v1`

## Free models (8)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Gemma 4 31B IT | `google/gemma-4-31b-it` | chat | 262K | — |
| Meta Muse Glimmer 30B | `nvidia/muse-glimmer-30b` | chat | 131K | — |
| Mistral Leanstral 1.5 | `mistral/leanstral-1-5` | chat | 262K | — |
| NVIDIA Nemotron 3 Ultra | `nvidia/nemotron-3-ultra-550b-a55b` | chat | 1M | — |
| Nemotron 3 Nano 30B A3B | `nvidia/nemotron-3-nano-30b-a3b` | chat | 262K | — |
| Nemotron 3 Nano Omni Reasoning | `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | chat | 131K | yes |
| Nemotron 3.5 Lightning 30B A3B | `nvidia/nemotron-3.5-lightning-30b-a3b` | chat | 1M | — |
| inclusionAI Ling 3.1 Flash | `novita/ling-3.1-flash` | chat | 262K | — |

## Quick test

```bash
curl https://router.requesty.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"google/gemma-4-31b-it","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
