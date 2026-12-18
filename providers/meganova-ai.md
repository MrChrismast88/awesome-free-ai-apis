# MegaNova AI

**Group:** Renewable free credits · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 10 free model route(s) listed below.
- Free quota: Tier 1: 50-500 free-model requests/day (varies by model)
- Rate limit: Tier 1 (free): 20-200 RPM
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://docs.meganova.ai/tiers
- Website: https://docs.meganova.ai/tiers
- Base URL: `https://api.meganova.ai/v1`

## Free models (10)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| GLM 4.7 Flash (needs $1 top-up per third-party list) | `zai-org/GLM-4.7-Flash` | chat | 131K | — |
| L3 70B Euryale v2.1 | `Sao10K/L3-70B-Euryale-v2.1` | chat | 8K | — |
| L3 8B Stheno v3.2 | `Sao10K/L3-8B-Stheno-v3.2` | chat | 8K | — |
| L3.3 MS Nevoria 70B | `Steelskull/L3.3-MS-Nevoria-70b` | chat | 65K | — |
| MN Violet Lotus 12B | `FallenMerick/MN-Violet-Lotus-12B` | chat | 66K | — |
| Manta Flash 1.0 | `meganova-ai/manta-flash-1.0` | chat | 16K | — |
| Manta Mini 1.0 | `meganova-ai/manta-mini-1.0` | chat | 8K | — |
| Manta Pro 1.0 | `meganova-ai/manta-pro-1.0` | chat | 65K | — |
| Mistral Small 3.2 24B | `mistralai/Mistral-Small-3.2-24B-Instruct-2506` | chat | 8K | — |
| Sapphira L3.3 70B | `BruhzWater/Sapphira-L3.3-70b-0.1` | chat | 66K | — |

## Quick test

```bash
curl https://api.meganova.ai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"zai-org/GLM-4.7-Flash","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
