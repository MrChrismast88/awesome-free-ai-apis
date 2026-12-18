# ModelScope

**Group:** Permanent free tier · **Sign-up:** Phone verification · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 21 free model route(s) listed below.
- Free quota: Counted in Magicubes: about 0.5, 1 or 2 per call depending on model size
- Rate limit: Concurrency limited dynamically according to platform load
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## Get access
- Create an account / API key: https://modelscope.cn
- Website: https://modelscope.cn
- Base URL: `https://api-inference.modelscope.cn/v1`

## Free models (21)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4 Flash 0731 | `deepseek-ai/DeepSeek-V4-Flash-0731` | chat | — | — |
| DeepSeek V4 Pro 0813 | `deepseek-ai/DeepSeek-V4-Pro-0813` | chat | — | — |
| DeepSeek V4.1 Flash | `deepseek-ai/DeepSeek-V4.1-Flash` | chat | — | — |
| DeepSeek V4.1 Flash (1017) | `deepseek-ai/DeepSeek-V4.1-Flash-1017` | chat | — | — |
| ERNIE 4.5 300B A47B | `PaddlePaddle/ERNIE-4.5-300B-A47B-PT` | chat | — | — |
| GLM-4.7 Flash | `ZhipuAI/GLM-4.7-Flash` | chat | — | — |
| GLM-5.2 | `ZhipuAI/GLM-5.2` | chat | — | — |
| Intern-S2 Preview | `Shanghai_AI_Laboratory/Intern-S2-Preview` | chat | — | — |
| InternVL3.5 241B A28B | `OpenGVLab/InternVL3_5-241B-A28B` | chat | — | yes |
| LongCat Flash Lite | `meituan-longcat/LongCat-Flash-Lite` | chat | — | — |
| MiniMax M3 | `MiniMax/MiniMax-M3` | chat | — | — |
| Nex N2.5 Pro | `nex-agi/Nex-N2.5-Pro` | chat | — | — |
| Qwen3.5 122B A10B | `Qwen/Qwen3.5-122B-A10B` | chat | — | — |
| Qwen3.5 27B | `Qwen/Qwen3.5-27B` | chat | — | — |
| Qwen3.5 35B A3B | `Qwen/Qwen3.5-35B-A3B` | chat | — | — |
| Qwen3.5 397B A17B | `Qwen/Qwen3.5-397B-A17B` | chat | — | — |
| Qwen3.8 27B | `Qwen/Qwen3.8-27B` | chat | — | — |
| Qwen3.8 Flash Next | `Qwen/Qwen3.8-Flash-Next` | chat | — | — |
| Step 3.5 Flash | `stepfun-ai/Step-3.5-Flash` | chat | — | — |
| Step 3.7 Flash | `stepfun-ai/Step-3.7-Flash` | chat | — | — |
| Step 5 Preview | `stepfun-ai/Step-5-Preview` | chat | — | — |

## Quick test

```bash
curl https://api-inference.modelscope.cn/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"deepseek-ai/DeepSeek-V4-Flash-0731","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
