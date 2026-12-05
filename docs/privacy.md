# Privacy Notice

Last revised: December 5, 2026

Hosted service policy version 2026-12-05-v1. Applies to authorized beta use upon acceptance; public availability is subject to provider authorization, legal review and explicit launch approval. Independent self-hosted instances are not governed by these hosted terms.

## 1. Identity and authorization

Chromatic is operated by Brandon Thery as an individual sole proprietor in Sewell, New Jersey, United States. Chromatic is not an LLC or affiliated with Discord, OpenAI, Anthropic or k-ID. For support, privacy, security and correspondence requests, email support@chromatic.bot.

Chromatic is a Discord AI assistant using credentials supplied by users or server administrators. When you sign in, it uses Discord account identity, profile and guild membership/permissions to authenticate and authorize dashboard actions. Sessions use encrypted cookies and expiring server-side session records. Discord OAuth uses identify and guilds scopes; we retrieve your user ID, username, display name, avatar, server membership, server names/icons and administrator permissions, and obtain permitted channel and role information from Discord. An encrypted HTTP-only session cookie contains an access token and session metadata; server records contain a hashed session ID, account ID and expiry (up to one hour). A short-lived OAuth state cookie protects sign-in. Theme preferences may be stored locally. Discord avatar assets and k-ID SDK requests may contact third parties directly.

Signed-in eligible accounts may use live k-ID age assurance; development testing is separate. Chromatic exchanges a one-time claim on its server and stores account-associated session or challenge references, coarse permission and adult-proof booleans, and last checked timestamp. We do not store the supplied date of birth, identity documents, facial images or guardian email. k-ID processes its own inputs under its policies. Test records are removed from Chromatic upon account deletion; this does not erase external test provider records. Live verification requires operator enablement; access may be restricted during beta. The bot rechecks linked live session permissions before inference and delivery; no identity details are sent to Discord.

The verification service may process jurisdiction, IP or device information, age inputs, identity or facial proof and guardian details under its own notices. Chromatic receives live session results, including age and permission signals and jurisdiction; it uses the US jurisdiction signal for public inference and does not persist the raw jurisdiction, date of birth, ID or face image in its database. US location, age and capacity are also self-declared at acceptance. The service is intended for adults; under-18 users cannot use hosted inference. Contact us if a child has provided information so we can investigate and remove it as appropriate.

## 2. API credentials

Provider credentials are encrypted at rest and used to submit authorized requests to the selected provider; they are not returned to the browser after storage. Remove stored keys in the dashboard and revoke compromised keys directly with the provider. Deleting a stored key cannot recall an already dispatched request.

Keys (including any optional Anthropic workspace identifier) are transmitted to the dashboard over HTTPS, encrypted using AES-256-GCM with scope-bound authentication, and stored in Supabase. Authorized server-side code decrypts them in memory to verify model access or send the selected inference request. The selected provider receives its own key as an authentication credential. The browser does not receive decrypted saved keys, and key values are not deliberately logged or sent to the moderation provider. Model availability lists, verification times, selected models and provider identifiers are retained as settings. The operator and hosting infrastructure control the application and encryption secrets; encryption at rest is not end-to-end encryption and cannot eliminate compromise, misuse or unauthorized access risks. Never send a key in a Discord prompt. Rotate a suspected exposed key directly with the provider.

## 3. Prompts and third-party processing

Prompts, system instructions and selected context are sent to the chosen AI provider. By default Chromatic does not retain prompt or response content as conversation history. Discord replies are visible to people with channel access. Providers and Discord have separate privacy, retention and data-use rules; disabling Chromatic memory does not disable external processing. Explicit slash prompts, configured-prefix messages and mentions are processed for inference; the bot receives Discord gateway events needed to operate, but does not continuously ingest or store channel transcripts or fetch unrelated history for AI context. An optional memory scope contains only prior invoked exchanges. Public replies and the original invocation may be visible to channel members; ordinary private replies and adult-command replies are ephemeral where supported. Discord may still retain them.

Provider account type can affect data use. Review the selected provider's privacy rules, retention and account settings before sending data. Do not submit confidential or third-party personal information without appropriate authorization.

Mandatory text safety classification sends explicitly invoked AI prompts, server instructions, selected conversation context and generated responses to OpenAI even when Anthropic is the selected inference provider. The operator's separate moderation credential is used; Discord user IDs, server IDs and BYOK credentials are not included in moderation requests. Do not include personal or confidential information in prompts. Review /consent before using inference; withdrawing authorization blocks future inference and clears saved conversation history, but does not recall external processing or charges. A separate publication review checks candidate ordinary answers without the original context; shortened output is checked again. The service does not intentionally include account or server identifiers in safety text, but any information users include in prompts or instructions may be transmitted. OpenAI's store:false setting on generation and contextual classification is not a zero-retention guarantee. OpenAI and Anthropic have published standard API retention practices with exceptions for safety, legal obligations and approved account-specific controls; the account owner's terms/settings govern inference. We do not train our own AI models on these prompts or sell Discord API data.

Chromatic records blocked or unavailable safety checks using request identifiers, stage, action, category labels and timestamps, not raw prompts, responses or classifier scores. These records are subject to a 30-day cleanup window. Current assent and processing authorization include account ID, version, acceptance timestamp and US declaration; they remain until withdrawal or account deletion. A server-level funding acknowledgment includes its version and timestamp and remains with the server configuration until replaced or removed. We do not retain a historical ledger of withdrawn agreements. Operator suspension records retain the affected account or server identifier until lifted or expired, to prevent abuse; contact support@chromatic.bot for review.

## 4. Optional conversation memory

Where a server enables memory and a member opts in, up to five recent exchanges per server/channel/member/funding/provider scope are encrypted and expire after 24 hours. Physical cleanup runs while the bot is online; backups may retain data longer. Members can opt out or clear their conversation memory through available dashboard and Discord controls. Server administrators can clear server memory but cannot browse member transcripts through the dashboard. Clearing conversation memory does not erase separately saved system instructions. Memory additionally requires live k-ID AI Memory permission, is limited to displayed eligible public exchanges, and is not used or saved for private or adult-command replies. Persistent system instructions, channel/role/model settings, limits, preferences and provider metadata remain until changed or deleted.

## 5. Operational records

Operational metadata includes Discord identifiers, model, provider, token counts, funding, request outcome and latency. It is retained for approximately 30 days, subject to bounded cleanup and backup schedules, to enforce quotas and support usage reporting. Usage records are not provider invoices and may be incomplete when a request fails.

We retain request IDs, guild, channel, user and role identifiers, payer, provider/model, reservation/settlement status, token estimates, timestamps and latency for admission, accounting and abuse prevention. The monthly moderation ledger contains aggregate estimated spend and call counts, with approximately twelve prior months retained; it does not contain account IDs or prompts. The bot's rotating operational logs include request IDs, safety outcomes/categories, policy/profile versions, error codes and timings, not deliberately raw prompts or keys. Hosts may collect network, IP, device, access, security or diagnostic logs according to their services. Email support records may contain information you choose to provide and are retained as reasonably necessary for resolution, security and legal obligations. Do not send keys or sensitive transcripts.

## 6. Account and data deletion

Account deletion removes personal credentials, preferences, stored memory and sessions; recent operational records remain temporarily for quota integrity. Live age assurance uses k-ID, including its web bot check, and Chromatic stores only a session or challenge reference, coarse adult-proof and permission flags, and check time. k-ID handles verification details under its own notices. Removing live verification or deleting the Chromatic account requests deletion of the linked live k-ID session; unresolved challenges or provider failures may require support to complete deletion. Test and live records are separate; test session detachment does not delete the external test session. Hosted inference requires confirmed live adult eligibility and AI Chat permission; removing verification disables inference without retaining a verification tombstone. Adults may use the age-restricted private command when eligible. Deletion from Chromatic does not delete Discord messages, provider records or copies retained by others. Backups, bounded cleanup, incident evidence and legally required records may persist beyond deletion; backup retention and recovery must be verified before public rollout. Server credentials and settings belong to the server configuration, not a deleting individual account. Server uninstall removes shared credentials and saved memory; residual configuration and usage metadata may remain.

## 7. Contact and policy status

Contact support@chromatic.bot privately for access, correction, deletion, portability, questions, complaints, appeals or security concerns. We may verify your identity before acting; we will respond within applicable legal deadlines and explain any lawful limitation. You can delete personal data in the dashboard, remove verification in /verify, delete keys, turn memory off, and withdraw processing authorization at /agreement or via /consent accept:false. To revoke Discord authorization use Discord's authorized-app controls. For third-party copies contact the relevant provider. Do not send keys or publish private transcripts.

We use data to authenticate, verify eligibility, operate authorized inference, enforce safety and quotas, secure the service and address support and legal requirements. No advertising sale, targeted advertising or sale of Discord API data is part of this service. We may disclose information when required by law or reasonably necessary to address security, abuse, legal claims or incidents, and to authorized service providers. We will give legally required incident notices, including to Discord where applicable. We cannot guarantee that data will never be compromised. For material changes, we will update the notice and require renewed acceptance where appropriate. See /subprocessors for recipients and /terms for the hosted agreement.

## Related policies and references

- [Discord Terms of Service](https://discord.com/terms)
- [Discord Community Guidelines](https://discord.com/guidelines)
- [OpenAI API agreement](https://openai.com/policies/services-agreement/)
- [Anthropic legal center](https://www.anthropic.com/legal)
- [Security reporting instructions](https://github.com/chromatic-bots/chromatic/blob/main/SECURITY.md)
- [OpenAI API data controls](https://developers.openai.com/api/docs/guides/your-data)
- [OpenAI Usage Policies](https://openai.com/policies/usage-policies/)
- [Anthropic Commercial Terms](https://www.anthropic.com/legal/commercial-terms)
- [Anthropic privacy center](https://privacy.claude.com/)
- [k-ID Kai Terms](https://k-id.com/kai/terms-of-service)
- [k-ID Kai Privacy Policy](https://k-id.com/kai/privacy-policy)

[Terms of Service and acceptable use](terms.md) · [Acceptable Use and Safety Policy](acceptable-use.md) · [Third-party processing and service providers](subprocessors.md)
