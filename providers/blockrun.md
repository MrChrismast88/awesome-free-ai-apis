# BlockRun

**Group:** Permanent free tier · **Sign-up:** No account · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 9 open models free with no key, no sign-up and no wallet
- Free quota: No published cap
- Rate limit: Not published (busy free models are answered by another free model)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## My live test
- ✅ Live-tested by me on 2026-12-18: anonymous request (no key) succeeded, vision + Vietnamese OK; the server may swap the model under load.

## Get access
- No sign-up and no API key needed — call the endpoint directly.
- Website: https://blockrun.ai/free
- Base URL: `https://blockrun.ai/api/v1`

## Free models (9)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Inkling 2 Small | `thinkingmachines/inkling-2-small` | chat | 1M | yes |
| Laguna XS 2.1 | `poolside/laguna-xs-2.1` | chat | 131K | — |
| MiniMax M3.1 Flash | `nvidia/minimax-m3.1-flash` | chat | 1M | — |
| Nemotron 3 Nano Omni 30B A3B Reasoning | `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | chat | 256K | yes |
| Nemotron 3 Ultra 550B | `nvidia/nemotron-3-ultra-550b` | chat | 1M | — |
| Nemotron 3.5 Bolt | `nvidia/nemotron-3.5-bolt` | chat | 131K | yes |
| Nemotron 3.5 Lightning | `nvidia/nemotron-3.5-lightning` | chat | 1M | — |
| Nemotron 3.5 Super 120B | `nvidia/nemotron-3-super-120b` | chat | 131K | yes |
| Step 5 Preview | `stepfun/step-5-preview` | chat | 1M | yes |

## Quick test

```bash
curl https://blockrun.ai/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"thinkingmachines/inkling-2-small","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
