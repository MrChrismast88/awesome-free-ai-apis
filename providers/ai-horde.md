# AI Horde (OpenAI-compatible front)

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 4 free model route(s) listed below.
- Free quota: No fixed cap (volunteer capacity)
- Rate limit: Queue-based; anonymous requests have the lowest priority, registered users earn kudos for priority
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://aihorde.net
- Website: https://aihorde.net
- Base URL: `https://oai.aihorde.net/v1`

## Free models (4)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| L3 8B Stheno v3.2 | `koboldcpp/L3-8B-Stheno-v3.2` | chat | 8K | — |
| Llama 3.2 1B Instruct | `koboldcpp/Llama-3.2-1B-Instruct` | chat | 32K | — |
| Qwen3 4B | `koboldcpp/Qwen3-4B` | chat | 8K | — |
| Rocinante XL 16B | `koboldcpp/Rocinante-XL-16B-v1` | chat | 16K | — |

## Quick test

```bash
curl https://oai.aihorde.net/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"koboldcpp/L3-8B-Stheno-v3.2","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
