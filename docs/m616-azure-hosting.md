# M6.16 — Azure Linux App Service migration

Owner approved replacing Vercel Hobby with Azure Linux Node.js 22 App Service (Basic B1 target) and reported creating the Web App on December 7, 2026. Repository preparation does not constitute a live migration. Supabase, Discord bot/VPS, canonical domain, encryption keys, session keys, public approval gates and moderation budget remain unchanged.

## M6.16.2: build and deployment

The Azure-specific standalone Next.js build traces the monorepo root, packages the dashboard server, runtime dependencies, public assets and Next static assets into a ZIP, and tests that exact ZIP in isolation. The regular Vercel build remains unchanged during transition. Fontshare fonts are downloaded at build time, served locally, not committed or uploaded as public CI artifacts. The Azure deployment workflow is manual and restricted to main until production acceptance; ordinary CI also validates the Azure archive. No source .env files or server secrets are included in the ZIP.

## M6.16.3: owner configuration

In App Service, use Node.js 22 Linux, HTTPS Only, Always On (B1 or above). Under Configuration / General settings set Startup Command to:

    HOSTNAME=0.0.0.0 node apps/dashboard/server.js

Keep Azure's injected PORT; do not hardcode it. Under Environment variables, set SCM_DO_BUILD_DURING_DEPLOYMENT=false; deploy the prebuilt archive, not an Oryx source build. Preserve the current Vercel Production dashboard settings (only the required runtime settings, not Vercel system variables or test keys). In particular preserve CREDENTIAL_KEY_V1 and DASHBOARD_SESSION_KEY exactly; keep DASHBOARD_URL=https://chromatic.bot. Keep KID_TEST_ENABLED=false and omit legacy test keys. The current canonical public mode flags must be reviewed before allowing public traffic. Do not copy unrelated bot-only secrets or production credentials to a preview. Keep the new Azure endpoint access restricted to the operator during pre-cutover validation; do not invite users to the azurewebsites.net host.

GitHub repository Settings → Environments: create azure-production, restrict deployments to main, require owner approval if supported. Configure an Azure federated identity for repository chromatic-bots/chromatic, entity type Environment, name azure-production (subject repo:chromatic-bots/chromatic:environment:azure-production), with access scoped to the specific Web App. Follow Microsoft's OIDC instructions: https://learn.microsoft.com/azure/app-service/deploy-github-actions. Store AZURE_CLIENT_ID, AZURE_TENANT_ID, AZURE_SUBSCRIPTION_ID as GitHub environment secrets. Set environment variables AZURE_WEBAPP_NAME to the exact existing app name and NEXT_PUBLIC_KID_LIVE_PUBLISHABLE_KEY to the existing kgp_live_ publishable key (not the kgs_live_ secret). The live public base URL is set in the workflow. Keep all other secrets only in Azure runtime settings. Set the same public values in Azure runtime settings as the build. Do not enable SCM basic authentication or create a duplicate Deployment Center workflow. No GitHub secrets are needed for the regular CI package smoke test.

After CI is green on the selected main revision, run Actions → Azure dashboard deployment → Run workflow → main. Verify successful deployment and App Service log stream; do not print environment values.

## M6.16.4–7: acceptance and cutover

Before moving DNS: verify the Azure startup and signed-out pages/assets via restricted access, including /terms, /privacy, /verify/test (404), and /verify/live redirect. The application intentionally enforces canonical origin for production OAuth and live verification; do not weaken that restriction or use the Azure hostname with the production Discord/k-ID configuration. Test authenticated paths on isolated staging with separate credentials if available; otherwise complete them immediately after canonical domain/TLS cutover with a rollback plan. Configure the custom domain and HTTPS certificate according to Azure validation/DNS instructions; preserve existing email DNS records. Keep Vercel available for rollback until verified. Keep the Discord OAuth redirect https://chromatic.bot/auth/callback.

Before accepting real user traffic, review Azure's actual data processing/hosting agreement and update the privacy/subprocessor notices and operator-approved assent version if required. Do not claim Vercel is retired while it still serves production; publish accurate transition disclosures before cutover. After DNS and TLS switch, verify OAuth sign-in/logout, session continuity, server authorization and settings, credential encryption/readback, provider discovery, current agreement and live age assurance, revocation, both providers via Discord and denial cases. Inspect Azure logs for errors and monitor costs. No database migration or bot restart required for the hosting move itself. If validation fails, restore previous DNS/TLS routing and verify Vercel recovery; do not rotate keys or reset the moderation ledger. Remove old Vercel secrets/project only after owner acceptance and retention/rollback review. Decide whether to enable automatic deployment on green main after acceptance.

Status: implementation prepared; Azure authentication, deployment, policy updates, DNS and live acceptance pending.
