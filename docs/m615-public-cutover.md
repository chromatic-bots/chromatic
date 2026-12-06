# M6.15 — public soft-launch cutover (December 6, 2026)

Owner approved the implementation plan and compliance sign-off on December 6. This is operator authorization, not an independently verified legal opinion or provider permission. The operator remains responsible for documented account-specific provider/platform authorization and legal/hosting requirements in [M6.14.2](m6142-compliance.md). Do not represent external approvals as independently verified.

## Deployment and verification

- Production Vercel: `CHROMATIC_MODE=public`, `CHROMATIC_PUBLIC_APPROVED=true`, `CHROMATIC_COMPLIANCE_APPROVED=true`, `KID_LIVE_ACCESS=all`, `KID_LIVE_ENABLED=true`. Keep canonical origin and existing live credentials. Preview retains restricted mode, public approval false and pilot access; never copy production credentials to preview. Both approvals remain required; no code bypass.
- Database: raise the estimated moderation allowance to 100000000 microdollars without resetting the ledger. No schema migration or credential changes. Provider alerts and actual invoices are independent of this estimate.
- VPS: stop the old bot before switching; preserve existing beta/test IDs and all secrets. Set `CHROMATIC_MODE=public`, `CHROMATIC_PUBLIC_APPROVED=true`, `CHROMATIC_COMPLIANCE_APPROVED=true`, `CHROMATIC_PREFIX_ENABLED=false`. Preserve the operator kill switch; do not start a second bot. Pull main, rebuild, run the mandatory moderation probe, inspect health and command registration. Only enable public installation when the runtime is healthy and the probe passes.
- Discord Portal: enable Public Bot and Guild Install with bot/applications.commands scopes and minimal existing permissions; disable User Install. No Administrator or privileged Message Content intent needed for slash commands.
- Public availability is not inferred from the website alone: confirm /status or /about reports public in a new guild outside the old beta allowlist, global commands appear and /setup works. Inference remains disabled by default in every new guild; require explicit administrator setup, permitted channel/role, authorized funding/model, current agreement and live US adult eligibility with AI Chat permission. Test both providers, denied cases, private age-restricted delivery, memory opt-out and withdrawal using authorized adult accounts.
- Record actual results, not assumed success. No paid features, channel history collection, or marketing changes. Monitor spend, errors and resource pressure during stabilization. Retain backup/recovery and provider alert gaps as operator tasks, not completed checks.

## VPS steps

From the existing repository directory:

    git pull --ff-only origin main
    sudo docker compose stop bot
    nano .env

Edit only the release variables listed above, preserve all keys and existing rollback IDs, then:

    sudo docker compose up -d --build
    sudo docker compose ps
    sudo docker compose logs --tail=100 bot

Use the existing budgeted moderation probe in [moderation operations](moderation.md). Do not post secrets or raw private prompts in support channels.

## Rollback

If a critical issue occurs, immediately stop the bot or use the database inference switch per [release runbook](m613-public-release.md). Disable public installation if necessary. Restore beta/pilot and approval flags on Vercel Production and VPS; redeploy/rebuild, keeping beta IDs and existing data. Verify restricted commands and restore inference only after review. Do not reset the moderation ledger. The website and bot may temporarily report different release states during cutover; full activation is accepted only after new-guild smoke tests.
