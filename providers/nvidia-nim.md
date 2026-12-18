# NVIDIA NIM

**Group:** Permanent free tier · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- No published credit amount: free, rate-limited trial endpoints for development; Duration: Trial access (no expiry published)
- Rate limit: ~40 RPM (varies per model, not published)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://build.nvidia.com/explore/discover
- Website: https://build.nvidia.com/explore/discover
- Base URL: `https://integrate.api.nvidia.com/v1`

## Free models (16)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Cosmos Reason 2 8B | `nvidia/cosmos-reason2-8b` | chat | — | — |
| GLM-5.3 Flash | `z-ai/glm-5.3-flash` | chat | 1M | — |
| Gemma 3 12B IT | `google/gemma-3-12b-it` | chat | 128K | yes |
| Gemma 4 31B IT | `google/gemma-4-31b-it` | chat | 262K | — |
| Kimi K3.1 Pro | `moonshotai/kimi-k3.1-pro` | chat | — | — |
| Laguna XS 2.1 | `poolside/laguna-xs-2.1` | chat | — | — |
| MiniMax M3.1 Flash | `minimaxai/minimax-m3.1-flash` | chat | 1M | — |
| Mistral Large 4 | `mistralai/mistral-large-4-1t-a52b` | chat | 1M | — |
| Muse Glimmer 30B | `meta/muse-glimmer-30b` | chat | — | — |
| Nemotron 3 Nano Omni 30B (reasoning) | `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | chat | 256K | yes |
| Nemotron 3 Ultra 550B A55B | `nvidia/nemotron-3-ultra-550b-a55b` | chat | 1M | — |
| Nemotron 3.5 Bolt E4B (vision) | `nvidia/nemotron-3.5-bolt-e4b` | chat | 128K | yes |
| Nemotron 3.5 Lightning 30B A3B | `nvidia/nemotron-3.5-lightning-30b-a3b` | chat | 1M | — |
| Nemotron 3.5 Super VL | `nvidia/nemotron-3.5-super-vl-120b-a12b` | chat | 1M | yes |
| Riva Translate 4B v2 | `nvidia/riva-translate-4b-instruct-v2` | chat | — | — |
| Step 5 Preview | `stepfun-ai/step-5-preview` | chat | 1M | — |

## Quick test

```bash
curl https://integrate.api.nvidia.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"nvidia/cosmos-reason2-8b","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
