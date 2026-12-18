# LLM.kiwi

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 5 free model route(s) listed below.
- Free quota: Not published
- Rate limit: Baseline rate limits (figures not published)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://llm.kiwi/pricing
- Website: https://llm.kiwi/pricing
- Base URL: `https://api.llm.kiwi/v1`

## Free models (5)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Auto router | `auto` | chat | — | — |
| MiniMax M2.5 | `minimax-m2.5` | chat | — | — |
| MiniMax M3 | `minimax-m3` | chat | — | — |
| Nemotron 3 Super | `nemotron-3-super` | chat | — | — |
| Nemotron 3 Ultra | `nemotron-3-ultra` | chat | — | — |

## Quick test

```bash
curl https://api.llm.kiwi/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"auto","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
