# iFlytek Spark Lite

**Group:** Permanent free tier · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 1 free model route(s) listed below.
- Free quota: Not published (Lite is free)
- Rate limit: Not published on the HTTP doc
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://www.xfyun.cn/doc/spark/HTTP调用文档.html
- Website: https://www.xfyun.cn/doc/spark/HTTP调用文档.html
- Base URL: `https://spark-api-open.xf-yun.com/v1`

## Free models (1)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| Spark Lite | `lite` | chat | — | — |

## Quick test

```bash
curl https://spark-api-open.xf-yun.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"lite","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
