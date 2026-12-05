# Provider catalog
Reviewed December 5, 2026 against the supplied pricing screenshots and official provider model/lifecycle pages.

## openai
- `gpt-6.2-astra`
- `gpt-6.2-sol`
- `gpt-6-astra`
- `gpt-6.1-sol`
- `gpt-6.1-terra`
- `gpt-6-luna`
- `gpt-6-sol`
- `gpt-5.6-sol`
- `gpt-5.6-terra`
- `gpt-5.6-luna`
- `gpt-5.5`
- `gpt-5.5-pro`
- `gpt-5.4`
- `gpt-5.4-pro`
- `gpt-5.4-mini`
- `gpt-5.4-nano` — announced retirement 2027-04-01
- `gpt-5.2`
- `gpt-5.2-pro`
- `gpt-5.1` — announced retirement 2027-04-01
- `gpt-5` — announced retirement 2026-12-11
- `gpt-5-mini` — announced retirement 2026-12-11
- `gpt-5-nano` — announced retirement 2026-12-11
- `gpt-5-pro` — announced retirement 2026-12-11
- `gpt-4.1` — announced retirement 2027-01-14
- `gpt-4.1-mini` — announced retirement 2027-01-14
- `gpt-4o` — announced retirement 2027-01-14
- `gpt-4o-mini` — announced retirement 2027-01-14
- `o3` — announced retirement 2026-12-11
- `o3-pro` — announced retirement 2026-12-11

## anthropic
- `claude-haiku-5-5`
- `claude-sonnet-5-5`
- `claude-opus-5-5`
- `claude-fable-5-2`
- `claude-mythos-5-2` — restricted provider access
- `claude-fable-5-1`
- `claude-mythos-5-1` — restricted provider access
- `claude-fable-5`
- `claude-mythos-5` — restricted provider access
- `claude-opus-5`
- `claude-opus-4-8`
- `claude-opus-4-7`
- `claude-opus-4-6`
- `claude-opus-4-5-20251101` — announced retirement 2027-01-22
- `claude-sonnet-5`
- `claude-sonnet-4-6`
- `claude-haiku-4-5-20251001`

All are text-capable IDs; no audio, image generation, embeddings or arbitrary models. Anthropic Opus 4/4.1 and Sonnet 4/4.5 already retired on direct Claude API, so excluded. Current account model discovery intersects the reviewed catalog; access depends on key/project/workspace, and actual inference is the final check. No automatic fallback or background processing; Pro uses Responses, all others use existing synchronous Chat Completions or Messages. Existing 30-second timeout and 1,024-token maximum remain; expensive reasoning models may produce no visible answer or time out and incur charges. Mythos requires provider-approved access. Do not enable paid high-cost models on a server key without explicit administrator configuration.

Deprecation is not shutdown. Review official lifecycle pages before each release and remove confirmed retired IDs via a coordinated TS/SQL change, with explicit server reconfiguration (never silently switch providers or payers). Dates are advisory, not automatic shutdown claims.

Sources: https://developers.openai.com/api/docs/models/all ; https://developers.openai.com/api/docs/deprecations ; https://platform.claude.com/docs/en/models/overview ; https://platform.claude.com/docs/en/about-claude/model-deprecations .
