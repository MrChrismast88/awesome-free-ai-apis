# NLP Cloud

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- Free plan with limited throughput, no card
- Rate limit: Variable, very limited throughput; 2 parallel requests
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://nlpcloud.com/
- Website: https://nlpcloud.com/
- Base URL: `https://api.nlpcloud.io/v1`

## Free models (3)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| ChatDolphin | `chatdolphin` | chat | 8K | — |
| Fine-tuned LLaMA 3.3 70B | `finetuned-llama-3-70b` | chat | 128K | — |
| GPT-OSS 120B | `gpt-oss-120b` | chat | 128K | — |

## Quick test

```bash
curl https://api.nlpcloud.io/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"chatdolphin","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
