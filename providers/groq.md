# Groq

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 6 free model route(s) listed below.
- Free quota: 1,000 requests/day and 200K tokens/day on gpt-oss / Qwen (varies by model)
- Rate limit: 30 RPM; 8K TPM on most chat models (varies by model)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://console.groq.com/
- Website: https://console.groq.com/
- Base URL: `https://api.groq.com/openai/v1`

## Free models (6)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| GPT-OSS 120B | `openai/gpt-oss-120b` | chat | 131K | — |
| GPT-OSS 20B | `openai/gpt-oss-20b` | chat | 131K | — |
| Qwen3.8 27B | `qwen/qwen3.8-27b` | chat | 131K | — |
| GPT-OSS Safeguard 20B | `openai/gpt-oss-safeguard-20b` | moderation | 131K | — |
| Whisper Large v3 | `whisper-large-v3` | transcription | — | — |
| Whisper Large v3 Turbo | `whisper-large-v3-turbo` | transcription | — | — |

## Quick test

```bash
curl https://api.groq.com/openai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"openai/gpt-oss-120b","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
