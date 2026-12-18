# Quickstart: a free AI API key in 2 minutes

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_).

## Fastest path (no card)

1. **Google AI Studio** — https://aistudio.google.com/apikey → Create API key. Best free vision + Vietnamese.
2. **Groq** — https://console.groq.com/keys → Create API Key. Fastest replies, vision included.
3. **OpenRouter** — https://openrouter.ai/keys → one key, many `:free` models.

## Zero sign-up

Don't want an account at all? Call the anonymous endpoints directly — both live-tested by me on 2026-12-18:

- Kilo AI Gateway: `https://ai-gateway.kilo.ai/api/v1` (model `nvidia/nemotron-3.5-super-vl:free`)
- BlockRun: `https://blockrun.ai/api/v1`

Keep `max_tokens >= 1024` — these are reasoning models and small limits return empty content.

## First call

```bash
curl https://api.groq.com/openai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $GROQ_API_KEY" \
  -d '{"model":"qwen/qwen3.8-27b","max_tokens":1024,"messages":[{"role":"user","content":"Say hello in Vietnamese"}]}'
```

Most providers in this repo speak the OpenAI chat-completions format, so the same code works when you swap base URL, key and model ID. Each [provider page](../README.md) lists its base URL and free model IDs.

## Safety

- Never paste your API key into chats, screenshots or public repos. Use environment variables.
- Only send public content to free providers — no personal data, no wallet/private-key material.
