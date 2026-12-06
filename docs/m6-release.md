# M6 verification and release gates

> Historical milestone notes below describe the state at their recorded dates. For current public cutover and acceptance, see [M6.15](m615-public-cutover.md).

## Current status

Release candidate source, not public launch. Existing Supabase project has the M6 migrations. No hosting purchases, DNS changes, global command deployment, or public mode activation were made.

## Local update (Windows / Node 22)

Stop both processes. From the root:
```cmd
git pull origin main
npm install
npm run typecheck
npm test
npm run build
npm audit --audit-level=high
```
Review and commit the generated package-lock.json; CI uses npm ci once it exists. Do not commit secrets. Existing encryption keys must remain unchanged. Sign in again after the session migration; old cookies deliberately no longer authenticate.

```cmd
npm run dev -w @chromatic/dashboard
npm run start -w @chromatic/bot
```
Run in separate terminals. Keep CHROMATIC_MODE=preview (default) and existing test IDs. Add keys in dashboard, choose server default and allowed alternatives, save settings. Direct provider catalog is a conservative candidate allowlist intersected with actual model discovery on credential save/check, not an unrestricted arbitrary-model selector. Check models before selection. Claude workspace ID is optional except when required by the key. No provider fallback.

## Tests before launch

- Test OpenAI existing key, Claude direct key (workspace where required); personal/server scope; invalid key, missing key, disallowed alternative, provider timeout and quota failure. Model listing does not prove inference access; make one authorized prompt per model/provider. Verify actual input/output tokens, including thinking/cache tokens, and that no prompt/key is logged.
- Test two separate guilds and multiple users in beta; deny overrides allow, live role removal, cross-guild/channel/user/payer/provider memory isolation; reset during inference; concurrent global and guild caps. Verify session revocation after logout and account deletion; account deletion retains limited usage IDs for up to 30 days for quota integrity. Test stale cookies and unauthorized dashboard mutations.
- Verify install/invite, dashboard settings/role picker, theme, mobile, keyboard navigation, HTTPS, CSP, OAuth redirects, graceful restart, guild removal, kill switch and recovery. Verify backup restore using preserved encryption keys in isolated staging; no real keys in fixtures. Confirm dependency audit and clean CI before launch.

## Modes

- preview: existing test guild/user only, prefix enabled unless explicitly disabled.
- beta: CHROMATIC_MODE=beta, CHROMATIC_BETA_GUILD_IDS=comma-separated approved IDs. Prefix disabled unless approved intent and CHROMATIC_PREFIX_ENABLED=true.
- public: explicitly set CHROMATIC_MODE=public only after owner signoff. Global commands register on startup. Disable old test-guild commands as part of cutover if duplicate commands appear. No public mode yet.

Emergency stop (SQL editor as database owner): `update public.service_controls set inference_enabled=false where singleton;` Restore with true after review. In-flight calls cannot be recalled. Local process switch CHROMATIC_INFERENCE_DISABLED=true takes effect at restart. For coordinated cutover, stop old bot/dashboard, confirm new versions, then revoke service_role execution on legacy m5_reserve/m5_settings/m5_finish (review migration/test compatibility). Old OpenAI-only admission is temporarily retained and rejects non-OpenAI guild configurations; do not leave legacy runtimes active in beta.

## Deployment (approval required)

Use a persistent Docker host with sufficient RAM and a supported Node 22 runtime. Dashboard can be Vercel if plan terms permit, otherwise a separate HTTPS Node host. Set exact DASHBOARD_URL and Discord redirect /auth/callback. Keep all keys server-only. Set bot health port via compose; health checks are local only. Monitor failures, quota pressure, storage, gateway disconnects, logs and VPS budget. Never put keys into Docker build args, Git, browser env, or preview deployments. Isolate staging from production; preserve CREDENTIAL_KEY_V1 and MEMORY_KEY_V1 securely with backup, DASHBOARD_SESSION_KEY separately. Before rotating encryption keys, develop and test re-encryption and rollback; do not just replace them. Confirm backup availability and restore procedure for chosen Supabase plan. Do not use CLI migration repair/push against production until history is reviewed; local foundation filename now aligns with remote version. No billing or DPT.

Remaining release gates: generate and commit lockfile; passing CI and actual builds/audit; browser/provider and multi-guild live checks; full security review including nonce-based CSP evaluation, encryption rotation, revocation during in-flight requests, load testing and retention/backup verification; approve legal policies, actual host and budget, DNS/OAuth, and public launch. Additional gateways/cloud providers remain disabled.

### Public website smoke test (M6.4 Part 4)

Open `/` in a signed-out private browser and verify public marketing, both theme modes, mobile layout and the single three-feature illustration. Verify the public Discord installation link requests only bot/applications.commands with permissions 274877975552 (adds Send Messages in Threads), not Administrator. Hosted preview restrictions remain active regardless of installation. Open `/dashboard` signed out and confirm no private data is displayed, then sign in; successful OAuth redirects to `/dashboard` and failures return to `/?error=login`. Test personal settings, server picker, section links, settings saves and readback, memory/credential operations, role policy changes, usage periods, legacy `/?guild=...` and `/?days=...` links, logout and account deletion redirect. Public `/terms` and `/privacy` remain available; expanded policy drafts are available; final legal review remains pending. The configured DASHBOARD_URL origin and OAuth `/auth/callback` do not change. No bot rebuild or Supabase migration is required.

### Policy verification (M6.4 Part 5)

- Open /terms and /privacy while signed out and signed in; confirm the draft notice, revision date, table of contents anchors, cross-links, external references, desktop/mobile readability, light/dark themes and keyboard navigation. Check links on the public homepage, dashboard sign-in and authenticated footer.
- The automated policy tests require both repository Markdown documents to exactly match the shared dashboard content and check unique valid anchors, reference URLs and core BYOK/privacy disclosures. No new acceptance logging or enforcement is implemented. Confirm the final operator identity, jurisdiction, actual retention/backup details, age/region eligibility, final text and a legally appropriate notice/assent mechanism before public launch. No legal signoff implied.
- Provider compliance gate: verify current OpenAI and Anthropic API client terms, account eligibility, age/region requirements and content safeguards before public access. Only these two providers are supported. Support/privacy/abuse/security contact is support@chromatic.bot (owner confirmed active).
- Review Discord terms including the published December 15, 2026 update and current developer policies before launch. Review OpenAI and Anthropic account/integration terms as well. Keep preview restrictions, billing and managed inference unchanged. Dashboard-only change: no Supabase migration or VPS rebuild required.

### Organization and domain cutover (2026-12-03)

Canonical repository is https://github.com/chromatic-bots/chromatic; owner reports Vercel reconnected and VPS/local origin updated. Production branch main, development branch dev. Verify the actual Vercel production Git connection, domain TLS, production DASHBOARD_URL=https://chromatic.bot, and Discord OAuth redirect https://chromatic.bot/auth/callback. Test sign-in from the new origin before retiring the old redirect. Use a separate Discord app and isolated database/credentials for development; remove localhost from the production OAuth application once dev is independent. Confirm preview isolation, branch protection and rollback. Repository transfer does not itself complete these launch gates. Future Slack/Teams/Telegram/Twitch development is documented in PROJECT.md; no platform expansion or monetization changes are required for M6 Discord release.

### M6.5 command experience gate

Read docs/commands.md. Apply supabase/migrations/20261204001105_m65_discord_experience.sql to isolated staging, run tests/m6.sql and tests/m65.sql, test legacy dashboard compatibility and migration recovery. Coordinate production database and bot cutover: stop the old runtime first; new bot requires m65 RPCs. Legacy direct-channel admission now respects threads-only restrictions, but old callers cannot access permitted threads or use the new commands. Do not run old and new bots in parallel or roll back without checking policy compatibility. Keep preview/beta, existing encryption keys, and kill switch. Configure CHROMATIC_SUPPORT_URL with an owner-verified Discord invite. Re-grant Send Messages in Threads in existing installations where intended. Check new commands in an unconfigured guild, current role removal, native selectors, no unwanted mentions, missing keys, all three thread policies, different threads, private response memory isolation and reset during inference. Confirm all command defaults and actual channel permissions. Verify /commands and Top.gg guidelines; obtain explicit launch signoff and a secure reviewer BYOK path. Conservative accidental credential detection is not content moderation. Independent semantic moderation and provider eligibility remain release blockers; do not represent provider safeguards alone as full compliance.

### M6.5 production database migration (2026-12-03 ET / 2026-12-04 UTC)

Applied the exact previously verified M6.5 SQL to the existing chromatic Supabase project at owner request. Supabase recorded migration version 20261204001105; the repository filename now matches that version, with SQL unchanged. Prior six versions present, no active reservations at preflight. Post-apply read-only verification confirmed the three new service RPCs, default channel-only access for all existing guilds, correct parent/thread predicates and service-role-only execution (no anon/authenticated access) for the new and replaced RPCs. All functions remain SECURITY INVOKER. Security advisor reported only informational RLS-without-policy findings consistent with service-only access. Isolated PostgreSQL migration tests, Node checks, production web build, dependency audit and Docker build passed in CI run 47232679826. No test fixtures written to production. Existing service switch unchanged; VPS runtime, live Discord tests, and public release remain pending. Do not reapply this migration manually.

### M6.6 provider scope and support contact

Owner verified beta inference is correctly denied outside the allowlist even when stale guild commands remain visible. Launch provider scope is OpenAI and Anthropic Claude only. The retired adapter, model choices and credential creation are removed; a new migration restricts database admission and configuration. Keep historical migration files immutable and retain any historical usage records. The official private contact is support@chromatic.bot. Independent moderation, remaining provider compliance, legal operator details, command cleanup and reviewer access remain release gates. Public mode unchanged.

Production migration 20261204012749_m66_supported_providers applied; recorded version matched to Git filename. Read-only verification confirms both active provider models remain valid, retired model is rejected, all three new constraints validated, anonymous/authenticated model RPC access denied, no retired keys or defaults present. Isolated SQL CI passed (run 47243495689). No public mode or VPS restart performed. On self-hosted upgrades, the migration removes retired encrypted credentials and disables affected default-model servers until reconfigured; historical usage is retained. Production preflight found zero affected rows.

### M6.6 mandatory hosted moderation

Owner supplied a dedicated VPS-only moderation key and approved provider-independent checks. Added a shared text classification module, mandatory safety instructions in quota admission, input/context and output checks, fail-closed handling, metadata-only events with 30-day cleanup, explicit /consent authorization/withdrawal, manual service-only user/guild suspensions, /report and policy disclosures. No automatic bans or administrator bypass. See docs/moderation.md. Existing legacy runtime must be replaced before public activation. Classifier coverage is not equivalent to platform compliance; live tests, contractual/age eligibility, legal review and Top.gg reviewer access remain gates. No public mode enabled.

Production migration 20261204015504_m66_moderation applied and verified. No active reservations at preflight; new tables initially empty; all three tables have RLS, all four new RPCs are security invoker and service-role-only, and a new user without authorization is denied. Exact SQL passed isolated PostgreSQL CI along with application checks in run 47247319671. Repository filename aligned to recorded database version. No production key read, external classification test, VPS restart, real user data modification or public launch performed. Old runtime must be replaced before new controls take effect. Keep beta; do not launch until live verification and remaining release gates are satisfied.

## M6.7 test foundation

See [age assurance operations](age-assurance.md). /verify opens a restricted Kai test age gate; test results cannot unlock adult privileges. /config visibility mode:public|private|private-only and the dashboard control delivery. Default youth instructions are enforced in admission; full teen semantic classification, live permission and parental consent enforcement, automatic adult private routing activation, and legal review remain outstanding. Public runtime is blocked pending these gates. Production migration applied; live tests pending.

Production migration 20261204030039_m67_foundation applied; exact migration passed isolated PostgreSQL tests and application CI (run 47255750513). Production preflight found zero active reservations; postflight verified test table initially empty, RLS and service-role-only access, new reservation RPC and unchanged public defaults. The filename matches the applied migration history. Test age-assurance SDK dependency pinned to 1.0.0 using actual npm CI install metadata. New code remains beta only. No real verification result, live key, secret retrieval, VPS restart or public activation performed. Set KID_TEST_USER_IDS on the dashboard before testing. Full teen classification, live age/parental eligibility and adult private profile activation are still release gates.


### M6.11.2 dashboard visual polish
Dashboard-only: verify personal and server overview, sidebar and Ctrl+K, old hash links, browser back/forward, server switching, usage periods, both themes, mobile layout and square logo. Edit fields in different server sections, confirm conditional save, discard and persistence; verify invalid values in hidden sections are surfaced, enabled/channel and funding conflicts are rejected, and provider credentials, role policies, visibility, memory and deletion remain independent. Verify /verify and legal pages remain functional. No database migration or bot rebuild; beta remains restricted. Do not mark browser acceptance until tested.


### M6.11.2.1 mobile feature overview
On the public homepage, verify at 320, 375, 390, 430, 700, 768 and desktop widths that the three feature illustrations occupy their own grid cells with no oversized empty space, clipped content or horizontal overflow. At 700px and below they stack; above 700px they remain side by side. Check both themes and iPhone Safari, especially after rotation. Other landing page sections, dashboard, verification and legal pages are unchanged. No migration or VPS rebuild required. Structural tests guard independent SVGs and grid breakpoints, not real-device rendering.


### M6.12 readiness
See [readiness audit](m612-readiness.md). The additive migration has been applied after isolated SQL CI; stop the old beta bot during rebuild. Do not run old and new runtimes in parallel. Hosted beta now requires live verified adult and chat permission; unverified and removed sessions are denied, even for general /ask. Mandatory paid safety checks consume durable estimated UTC monthly budget, including the operator probe; no provider billing guarantee. Test live revocation/deletion, both providers and operator controls. Do not activate public mode; final policy review and M6.13 remain pending.

Production migration 20261205183938_m612_readiness applied after CI run 47554895102 passed. Preflight active reservations: zero; postflight preserved one live eligibility row, confirmed unlinked gate denied, $10 monthly estimated cap, empty aggregate ledger, RLS enabled and no anon/authenticated execution of budget RPC; retired m66 admission inaccessible to service role, required m67 nested function retained. Security advisor reports only informational service-only RLS findings. Inference switch unchanged (on). VPS runtime and live acceptance remain pending. No production fixture records or paid requests created. Repository migration filename aligned with database history.


### M6.12 model catalog compatibility
Apply catalog migration before deploying dashboard/bot. Verify personal Haiku 5.5 discovery, enable as optional model, test /ask and provider footer. Verify OpenAI newer text model, legacy allowed model, model search, grouped setup menus, usage and safety. No fallback or privilege changes. Review scheduled provider retirements before launch.

Production migration 20261205193359_m612_model_catalog applied after CI run 47560169669 passed. Postflight confirms new OpenAI and Anthropic IDs accepted, deprecated IDs retained, retired and non-text IDs denied, and no anon/authenticated execution. Migration filename aligned with production history. Live provider inference acceptance and VPS rebuild remain pending.


### Personal default acceptance
Set preferred personal model to OpenAI GPT-4.1 while server default is Haiku. With both approved, omitted model on personal funding uses GPT-4.1; explicit Haiku and Server default use Haiku; guild funding uses server default. Clear preference to restore server default. If personal preference is not approved by a server, request fails without provider inference. Confirm provider footer and usage in each account; safety processing remains separate. Apply migration and rebuild bot before live testing.

Production migration 20261205202120_m612_personal_default applied following successful CI 47564792847. Production postflight confirms the preference column and service-only RPC access; existing users retain server default behavior until setting a preference. VPS and live acceptance pending.


### M6.12.2 provider cards acceptance
Check models for existing personal OpenAI and Claude keys; refresh to confirm lists persist. Save a model in each, toggle one default, then switch to the other and confirm exclusivity and /profile. Change the selected model of the active provider; verify /ask uses it, explicit model overrides it, server funding still uses server default. Check model refresh/replacement and deletion on a spare credential; default deletion clears preference. Server provider discovery remains separate. Rebuild bot for updated /preferences autocomplete. Do not open public mode.

Production migration 20261205203809_m6122_provider_models applied after successful implementation CI 47566423376 and subsequent isolated SQL regression checks. Production postflight preserved all three credentials (two personal), confirmed metadata columns, RLS and service-only RPC access. No existing personal defaults were set and no discovery snapshots were fabricated. Existing keys require Check models; live authenticated acceptance and VPS command update remain pending.


### M6.13 public release engineering
See [public activation and rollback runbook](m613-public-release.md). Implemented but not activated. Keep beta mode and pilot verification; do not set CHROMATIC_PUBLIC_APPROVED=true until M6.14/M6.15. No changes to existing safety or inference admission. Actual global command registration/new guild acceptance requires a controlled deployment after approval. Owner accepted M6.12.2 provider model selection and default switching.
