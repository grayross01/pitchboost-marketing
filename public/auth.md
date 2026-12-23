# PitchBoost agent authentication

PitchBoost authenticates API and MCP requests with an **API key** (a Bearer token). The ChatGPT plugin and Claude are the exceptions: there, people sign in to their PitchBoost account (OAuth) and need no key.

## Get a key

Create one in your account at https://app.pitchboost.ai/dashboard/settings/api-keys. Keys look like `pb_live_...` and are shown only once.

## Use it

Send the key as a Bearer token on every request:

    Authorization: Bearer pb_live_xxxxxxxx

- REST API: `POST https://app.pitchboost.ai/api/v1/decks`
- To try it with no key and no account: `POST https://app.pitchboost.ai/api/v1/decks/sample` with `{"prompt": "..."}`. It returns a link that works for 7 days; three decks a day per address.
- MCP server (Streamable HTTP): `https://app.pitchboost.ai/api/mcp`

Each key is scoped to one team, and every request acts only on that team's data.

## Discover

- OpenAPI: https://pitchboost.ai/openapi.json
- MCP server card: https://pitchboost.ai/.well-known/mcp/server-card.json
- API catalog: https://pitchboost.ai/.well-known/api-catalog
