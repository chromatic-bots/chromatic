# chromatic

Open-source AI access and administration platform, starting with Discord and free BYOK software features. Slack is the first planned business expansion; Teams, Telegram, Twitch and other integrations are future roadmap items, not available integrations. Direct OpenAI and Anthropic Claude adapters in M6 release preview. Not yet a public production release. [Roadmap](PROJECT.md) · [M6 verification](docs/m6-release.md) · [Security](SECURITY.md).

## Setup 

Use Node 22 and npm. Copy .env.example to .env (bot); copy the dashboard variables to apps/dashboard/.env.local. Use a dedicated Supabase project and Discord application for self-hosted testing. Review and apply migrations in order. Generate three independent 32-byte base64 keys using `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"`: CREDENTIAL_KEY_V1 (shared bot/dashboard), MEMORY_KEY_V1 (bot only) and DASHBOARD_SESSION_KEY (dashboard only). Never commit credentials or change encryption keys without migration/backup.

Create a Discord application/bot, enable Message Content intent only if using custom prefixes and allowed, add the OAuth callback URL (local http://localhost:3000/auth/callback), set client ID/secret, bot token, Supabase URL/secret key and test guild/user IDs. Invite using bot and applications.commands scopes with View Channels, Send Messages and Read Message History; no Administrator. Enable the bot in the dashboard after selecting allowed channels, roles, provider and funding.

```sh
npm install
npm run typecheck
npm test
npm run build
npm run dev -w @chromatic/dashboard
npm run start -w @chromatic/bot
```
Run bot and dashboard in separate terminals. Generate/commit package-lock.json before reproducible CI/Docker release; use npm ci thereafter. For development use preview or an isolated beta; official production uses the operator-approved release configuration. Docker: `docker compose up -d --build` for the bot after lockfile exists. See docs/m6-release.md for staging, provider setup, backup, rollback, and deployment gates.

All inference uses the selected user's or guild's provider key, no silent fallback. Memory optional, five turns / 24 hours; 30-day usage metadata. No subscriptions or funded inference enabled. See draft [privacy](docs/privacy.md) and [terms](docs/terms.md). Provider API charges are separate from chromatic. Licensed AGPL-3.0-only; see LICENSE.

### Website routes

The public website is at `/`; sign in with Discord to access `/dashboard` for personal and server settings. The public Invite to server link opens Discord's installation flow without a dashboard session, using the existing least-privilege bot scopes and permissions. Installation does not bypass server configuration, eligibility, current agreements, moderation, or restricted deployment modes. `/privacy` and `/terms` are public; hosted users accept the current agreements at `/agreement`.

## Repository and development workflow

Canonical source: https://github.com/chromatic-bots/chromatic. Intended official website: https://chromatic.bot. The Discord production OAuth callback is `https://chromatic.bot/auth/callback` when the production dashboard origin is configured accordingly; local development uses a separate Discord application and isolated credentials/database. See [contributing](CONTRIBUTING.md) and [roadmap](PROJECT.md). Main is production; develop on dev via reviewed feature/fix branches and passing CI. Do not share production credentials with preview deployments or enable public inference until the M6 gates pass.

## Discord command experience (M6.5 release candidate)

See [command reference](docs/commands.md) and the public /commands page. Run /help or /setup for onboarding; routine administration uses /config and diagnostics. Apply the M6.5 migration and execute the SQL smoke tests in isolated staging before restarting the bot. Existing installations need Send Messages in Threads for enabled thread access. Do not enable public mode solely because the source is committed. The official support invite is configured through CHROMATIC_SUPPORT_URL.

## Supported providers and contact

OpenAI and Anthropic Claude are the supported direct BYOK providers. Google Gemini is not supported because its [Gemini API Additional Terms of Service](https://ai.google.dev/gemini-api/terms) limit access by age, audience, use case and region in ways that do not fit our current general-purpose Discord deployment. We have chosen to exclude it rather than offer access we cannot adequately verify.

For support, privacy requests, abuse reports or security concerns, contact [support@chromatic.bot](mailto:support@chromatic.bot). Never send API keys or private transcripts.

## Hosted safety checks

Hosted AI requests require explicit `/consent` authorization and mandatory text safety checks using OpenAI, including Claude requests. See [moderation operations](docs/moderation.md) and the privacy notice. Use `/report` or support@chromatic.bot for concerns. Independent operators must configure the moderation credential before inference.

## M6.7 test foundation

See [age assurance operations](docs/age-assurance.md). /verify opens canonical live age assurance (available to eligible accounts in approved public mode); separate development test results cannot unlock live privileges. /config visibility mode:public|private|private-only and the dashboard control delivery. Hosted inference requires verified adults and AI Chat permission; general responses remain age-appropriate and adult requests are private and stateless in age-restricted channels. Under-18 support is deferred pending a separate compliance review. M6.15 public soft-launch cutover is operator-approved; see the live acceptance checklist for deployment status. See [public activation and rollback](docs/m613-public-release.md).


## Release modes (M6.13)
Preview and beta remain restricted; public mode requires explicit approval on the bot and website. Hosted inference requires verified adult eligibility, AI Chat permission, consent, and administrator-configured server access. Public mode is not activated merely by deploying this source. See [public cutover](docs/m615-public-cutover.md) and [release runbook](docs/m613-public-release.md) for activation, acceptance and rollback.


### Website typography
The dashboard build and dev scripts fetch the official Satoshi and Switzer variable WOFF2 fonts from ITF Fontshare for licensed self-hosting. These proprietary freeware fonts are not AGPL assets and are deliberately ignored by Git. See https://www.fontshare.com/licenses/itf-ffl and the official family pages. Build/dev require access to api.fontshare.com and cdn.fontshare.com; unavailable or invalid fonts stop the build rather than substitute another font. Browsers request the fonts from the deployed website, not Fontshare. Titles use Satoshi 660, the wordmark Satoshi 720 and other text Switzer 410. Third-party hosted verification frames may use their own typography.


## Hosted policies and compliance
[Terms](docs/terms.md) · [Privacy](docs/privacy.md) · [Acceptable use](docs/acceptable-use.md) · [Third-party processing](docs/subprocessors.md). Hosted inference requires explicit current agreements at /agreement, live verified adult eligibility, and server policy. Shared funding requires server acknowledgment. See [prelaunch compliance review](docs/m6142-compliance.md); do not enable public approval flags until account-specific authorizations and qualified review are complete.

## Azure dashboard hosting migration

The owner-approved M6.16 migration to Microsoft Azure App Service is in progress; the first Azure deployment passed, and final public acceptance remains pending. See [Azure deployment and acceptance](docs/m616-azure-hosting.md). Vercel is retained temporarily as a rollback host; DNS may already point to Azure. Do not retire it until final acceptance. Use the manual Azure workflow after configuring OIDC; no production server secrets belong in GitHub build inputs.
