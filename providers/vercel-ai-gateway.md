# Vercel AI Gateway

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- $5/month; Duration: Monthly (stops once you buy AI Gateway credits)
- Free quota: $5 monthly credit; Free Tier eligible models only
- Rate limit: Lower per-model limits than the paid tier (429 on excess)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://vercel.com/ai-gateway
- Website: https://vercel.com/ai-gateway
- Base URL: `https://ai-gateway.vercel.sh/v1`

## Free models (10)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Ampersand v0.1 | `humansand/ampersand-v0.1` | chat | 1M | — |
| Beam 1.0 (free) | `reflection/beam-free` | chat | 1M | — |
| GLM-4.7 Flash | `zai/glm-4.7-flash` | chat | 200K | — |
| GPT-OSS 120B | `openai/gpt-oss-120b` | chat | 128K | — |
| Gemini 2.5 Flash | `google/gemini-2.5-flash` | chat | 1M | yes |
| Glyph Cluster | `stealth/glyph-cluster` | chat | 256K | — |
| Llama 3.3 70B | `meta/llama-3.3-70b` | chat | 128K | — |
| MiniMax M3.1 Flash | `minimax/minimax-m3.1-flash` | chat | 1M | — |
| Nemotron 3.5 Lightning (free) | `nvidia/nemotron-3.5-lightning-free` | chat | 1M | — |
| Recursive Flint v1.0 | `recursive/flint-v1.0` | chat | 262K | — |

## Quick test

```bash
curl https://ai-gateway.vercel.sh/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"humansand/ampersand-v0.1","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
