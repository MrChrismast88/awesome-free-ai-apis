# Awesome Free AI APIs

**Free AI APIs with no credit card — screened, live-tested, and shared by [@mrchrismast_](https://x.com/mrchrismast_) on X.**

Building an AI tool or agent but don't want to pay for API credits yet? This is my shortlist of free AI APIs that actually work: vision models that can read images, fast chat models, coding models, and image/video generation — all without linking a credit card.

⭐ If this saves you money, star the repo and follow [@mrchrismast_](https://x.com/mrchrismast_) for more free tools, Agent ID mints and AI agent experiments.

## ⚡ Use it right now — no account, no API key

These two were **live-tested on 2026-12-18** with Vietnamese prompts, English prompts and image (vision) requests. Both answered correctly at $0 cost.

| Provider | Endpoint | Model | Notes |
|---|---|---|---|
| Kilo AI Gateway | `https://ai-gateway.kilo.ai/api/v1` | `nvidia/nemotron-3.5-super-vl:free` | Vision ✅, Vietnamese ✅, ~6–14s per request, cost 0 |
| BlockRun | `https://blockrun.ai/api/v1` | Nemotron (server picks) | Vision ✅, Vietnamese ✅, model may change under load |

```bash
curl https://ai-gateway.kilo.ai/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"nvidia/nemotron-3.5-super-vl:free","max_tokens":1024,
       "messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

> ⚠️ These are reasoning models: if `max_tokens` is too small the reply content comes back empty even on HTTP 200. Keep `max_tokens >= 1024`.

## 🔑 Best free keys (2 minutes each, no card)

For stable quality, grab one or two free keys:

| Provider | Free model | Good for | Get a key |
|---|---|---|---|
| Google AI Studio (Gemini) | `gemini-3.8-flash` | Vision + Vietnamese, best all-rounder | https://aistudio.google.com/apikey |
| Groq | `qwen/qwen3.8-27b` | Vision, very fast | https://console.groq.com/keys |
| Z.AI | `glm-4.6v-flash` | Vision backup | https://z.ai |
| OpenRouter | `nvidia/nemotron-3.5-super-vl:free` | Many free models, one key | https://openrouter.ai/keys |
| Cloudflare Workers AI | `@cf/meta/llama-4-scout-17b-16e-instruct` | Vision + image (FLUX) | https://dash.cloudflare.com |

## 🔁 Failover router included

Free tiers run out. [`router.js`](router.js) is a zero-dependency Node router that automatically switches to the next provider on 429 / 5xx / timeout / empty content, and only sends image requests to vision-capable models:

```
Gemini → Groq → Z.AI → OpenRouter → Cloudflare → Kilo (anonymous) → BlockRun (anonymous)
```

No keys at all? It still works through the anonymous providers. Copy [`config.example.env`](config.example.env), fill in whichever keys you have, and run it.

## 🎨 Image & video (free)

- **NovAI** — free image + video generations per day (email sign-up)
- **Agnes AI** — free image model
- **Cloudflare Workers AI** — FLUX image generation inside the daily free allowance

## 📋 Full screening report

[`SCREENING-REPORT-VI.md`](SCREENING-REPORT-VI.md) has the full Vietnamese screening report: what was tested live, what was rejected (card required, phone verification, one-time trial credits), and the risks of free tiers.

## ⚠️ Honest notes

- Free tiers change constantly — models get removed and limits shrink. That's why the failover chain exists.
- Only send public content to free providers. Never send personal data, private keys or wallet info.
- Limits quoted from provider pages can change; the anonymous endpoints above are the ones verified by live test.

---

Shared with the community by **Mr Christmas** — follow [@mrchrismast_](https://x.com/mrchrismast_) on X.
