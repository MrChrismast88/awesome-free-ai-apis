# Kilo AI Gateway

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 11 free model route(s) listed below.
- Free quota: Default free models only
- Rate limit: 200 requests/hour per IP on free models (anonymous use allowed)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## My live test
- ✅ Live-tested by me on 2026-12-18: anonymous request (no key) succeeded, vision + Vietnamese OK, cost 0, ~6–14s per request.

## Get access
- Create an account / API key: https://kilo.ai/gateway
- Website: https://kilo.ai/gateway
- Base URL: `https://ai-gateway.kilo.ai/api/v1`

## Free models (11)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| ERNIE 5.5 Flash Preview | `baidu/ernie-5.5-flash-preview:free` | chat | 1M | — |
| Glyph Cluster (stealth) | `stealth/glyph-cluster` | chat | 256K | — |
| Kilo Auto (Free) | `kilo-auto/free` | chat | 256K | — |
| LFM3 1.7B | `liquid/lfm-3-1.7b:free` | chat | 262K | — |
| Nemotron 3 Nano Omni Reasoning | `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | chat | 256K | yes |
| Nemotron 3 Ultra 550B A55B | `nvidia/nemotron-3-ultra-550b-a55b:free` | chat | 1M | — |
| Nemotron 3.5 Lightning | `nvidia/nemotron-3.5-lightning:free` | chat | 1M | — |
| Nemotron 3.5 Super VL | `nvidia/nemotron-3.5-super-vl:free` | chat | 1M | yes |
| Particle-1 | `particle-ai/particle-1:free` | chat | 1.1M | — |
| Recursive Flint v1.0 | `recursive/flint-v1.0:free` | chat | 262K | — |
| Reflection Beam 1.0 | `reflection/beam-free` | chat | 1M | — |

## Quick test

```bash
curl https://ai-gateway.kilo.ai/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"baidu/ernie-5.5-flash-preview:free","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
