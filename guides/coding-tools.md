# Free models in Claude Code / Cursor

Shared by [Mr Christmas (@mrchrismast_)](https://x.com/mrchrismast_).

Some free providers expose an **Anthropic-compatible** endpoint, which means coding tools that speak the Anthropic API (Claude Code and friends) can use free models directly. Others are OpenAI-compatible, which Cursor / Cline / OpenCode accept as a custom base URL.

## Anthropic-compatible free providers (10)

| Provider | Anthropic URL | Sign-up | Free models |
|---|---|---|---|
| [FreeInference](../providers/freeinference.md) | `https://freeinference.org/anthropic` | Email / account, no card | 3 |
| [Z.AI (GLM)](../providers/z-ai.md) | `https://api.z.ai/api/anthropic` | Email / account, no card | 3 |
| [AIHubMix (free models)](../providers/aihubmix.md) | `see provider page` | Email / account, no card | 8 |
| [Gonka Broker](../providers/gonka-broker.md) | `see provider page` | Phone verification | 3 |
| [Moark (Gitee AI)](../providers/moark.md) | `see provider page` | Phone verification | 3 |
| [OpenRouter](../providers/openrouter.md) | `https://openrouter.ai/api` | Email / account, no card | 14 |
| [Token Harbor](../providers/token-harbor.md) | `see provider page` | Email / account, no card | 3 |
| [Munito AI](../providers/munito.md) | `see provider page` | Phone verification | 5 |
| [Logfare](../providers/logfare.md) | `https://logfare.ai` | Email / account, no card | 3 |
| [Wallaby](../providers/wallaby.md) | `see provider page` | Email / account, no card | 2 |

## Claude Code

Point Claude Code at a free Anthropic-compatible endpoint with environment variables (exact variable names per Claude Code docs):

```bash
export ANTHROPIC_BASE_URL=<anthropic_url from the provider page>
export ANTHROPIC_API_KEY=<your free key>
export ANTHROPIC_MODEL=<free model id from the provider page>
claude
```

## Cursor / Cline / OpenCode

Add a custom OpenAI-compatible provider: base URL + API key + model ID from any [provider page](../README.md). Groq and OpenRouter free routes are good first tries for coding.

## Honest expectations

Free models are weaker than frontier paid models for large refactors. They shine for boilerplate, small fixes, explanations and agent experiments where volume matters more than perfection. Keep your real API key for the hard problems, and never send private code you wouldn't share publicly to a free endpoint.
