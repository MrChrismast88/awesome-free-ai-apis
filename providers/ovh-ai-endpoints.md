# OVH AI Endpoints

**Group:** Permanent free tier · **Sign-up:** Email / account, no card · **OpenAI-compatible:** yes · **Anthropic-compatible:** no

## What is free
- 26 free model route(s) listed below.
- Free quota: Unspecified
- Rate limit: 2 RPM per IP per model (anonymous, free); 400 RPM with a key (pay-as-you-go)
- Limits above are as published by the provider / community listings and can change; not re-verified unless noted below.

## My live test
- ⚠️ Live-tested by me on 2026-12-18: anonymous calls returned HTTP 429 (rate limit) 4/4 times from my IP — treat anonymous access as unreliable; a key works better.

## Get access
- Create an account / API key: https://endpoints.ai.cloud.ovh.net/
- Website: https://endpoints.ai.cloud.ovh.net/
- Base URL: `https://oai.endpoints.kepler.ai.cloud.ovh.net/v1`

## Free models (26)

| Model | Model ID | Type | Context | Vision |
|---|---|---|---|---|
| DeepSeek V4.1 Flash 1017 | `DeepSeek-V4.1-Flash-1017` | chat | 1.1M | — |
| GPT OSS 120B | `gpt-oss-120b` | chat | 128K | — |
| GPT OSS 20B | `gpt-oss-20b` | chat | 128K | — |
| Gemma 4 26B A4B | `gemma-4-26b-a4b` | chat | 262K | — |
| Laguna XS 2.1 | `laguna-xs-2.1` | chat | 131K | — |
| Llama 3.3 70B Instruct | `Meta-Llama-3_3-70B-Instruct` | chat | 128K | — |
| Mistral Small 3.2 24B | `Mistral-Small-3.2-24B-Instruct-2506` | chat | 128K | — |
| Nemotron 3 Nano 30B | `nemotron3-nano-30b` | chat | 262K | — |
| Nemotron 3 Nano Omni 30B | `nemotron3-omni-30b` | chat | 131K | yes |
| Qwen2.5 VL 72B Instruct | `Qwen2.5-VL-72B-Instruct` | chat | 32K | yes |
| Qwen3 VL 30B A3B | `qwen3-vl-30b-a3b` | chat | 33K | yes |
| Qwen3.5 397B A17B | `Qwen3.5-397B-A17B` | chat | — | — |
| Qwen3.5 9B | `Qwen3.5-9B` | chat | — | — |
| Qwen3.6 27B | `Qwen3.6-27B` | chat | — | — |
| Qwen3.6 35B A3B | `qwen3.6-35b-a3b` | chat | 262K | — |
| Qwen3.8 27B | `Qwen3.8-27B` | chat | — | — |
| Solaria 3 | `solaria-3` | chat | — | — |
| BGE-M3 (embeddings) | `bge-m3` | embedding | 8K | — |
| stable-diffusion-xl-base-v10 | `stable-diffusion-xl-base-v10` | image | — | — |
| Qwen3Guard-Gen-0.6B (Beta) | `Qwen3Guard-Gen-0.6B` | moderation | 32K | — |
| Qwen3Guard-Gen-8B (Beta) | `Qwen3Guard-Gen-8B` | moderation | 32K | — |
| nvr-tts-de-de | `nvr-tts-de-de` | speech | — | — |
| nvr-tts-en-us | `nvr-tts-en-us` | speech | — | — |
| nvr-tts-es-es | `nvr-tts-es-es` | speech | — | — |
| nvr-tts-it-it | `nvr-tts-it-it` | speech | — | — |
| Whisper Large v3 Turbo | `whisper-large-v3-turbo` | transcription | — | — |

## Quick test

```bash
curl https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $API_KEY" \
  -d '{"model":"DeepSeek-V4.1-Flash-1017","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

---

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_) · [Back to the full list](../README.md)
