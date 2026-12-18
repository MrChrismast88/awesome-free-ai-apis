# Google AI Studio

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 8 free model route(s) listed below.
- Free quota: Varies by model (shown in AI Studio). Free: Gemini 4 Hydrogen, Gemini 3.x Flash / Flash-Lite and Gemma 4; Gemini 3.x Pro and the other Gemini 4 models are paid
- Rate limit: Varies by model (per-model limits are now shown only inside AI Studio)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://aistudio.google.com/
- Website: https://aistudio.google.com/
- Base URL: `https://generativelanguage.googleapis.com/v1beta/openai`

## Free models (8)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Gemini 3 Flash Preview | `gemini-3-flash-preview` | chat | 1M | yes |
| Gemini 3.1 Flash-Lite | `gemini-3.1-flash-lite` | chat | 1M | yes |
| Gemini 3.5 Flash-Lite | `gemini-3.5-flash-lite` | chat | 1M | yes |
| Gemini 3.6 Flash | `gemini-3.6-flash` | chat | 1M | yes |
| Gemini 3.8 Flash | `gemini-3.8-flash` | chat | 1M | yes |
| Gemini 4 Hydrogen | `gemini-4-hydrogen` | chat | — | yes |
| Gemma 4 26B A4B IT | `gemma-4-26b-a4b-it` | chat | 256K | — |
| Gemma 4 31B IT | `gemma-4-31b-it` | chat | 256K | — |

## Quick test

```bash
curl https://generativelanguage.googleapis.com/v1beta/openai/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"gemini-3-flash-preview","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
