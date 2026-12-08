// Shared hosted policies; update assent version and migration together for material agreement changes.
// Hosting inventory revisions have independent document dates; do not silently change assent.
export type PolicySection={id:string;title:string;paragraphs:string[]};
export type PolicyDocument={title:string;description:string;sections:PolicySection[];links:{label:string;href:string}[]};
export type PolicyKind='terms'|'privacy'|'acceptable-use'|'subprocessors';
export function policyUpdated(kind:PolicyKind):string{return kind==='privacy'||kind==='subprocessors'?'December 7, 2026':'December 5, 2026';}
export const policyNotice="Hosted service policy version 2026-12-05-v1. Applies to authorized hosted use upon acceptance; public availability is subject to provider authorization, legal review and explicit release approval. Independent self-hosted instances are not governed by these hosted terms.";
export const policies:Record<PolicyKind,PolicyDocument>={
  "terms": {
    "title": "Terms of Service and acceptable use",
    "description": "Official hosted service agreement, user eligibility, bring-your-own-key charges, safety and acceptable use.",
    "sections": [
      {
        "id": "scope",
        "title": "1. Scope of the service",
        "paragraphs": [
          "Chromatic is operated by Brandon Thery as an individual sole proprietor in Sewell, New Jersey, United States. Chromatic is not an LLC or affiliated with Discord, OpenAI, Anthropic or k-ID. For support, privacy, security and correspondence requests, email support@chromatic.bot.",
          "These terms govern the official hosted bot, website and related services, not independent self-hosted instances. Hosted inference is free BYOK: the member or server supplies an authorized API credential and its provider account pays for inference. Installing or signing in does not guarantee inference access. Restricted deployments may limit access; public availability requires explicit release approval."
        ]
      },
      {
        "id": "eligibility",
        "title": "2. Eligibility and account authority",
        "paragraphs": [
          "Hosted inference is available only to persons age 18 or older who have reached legal majority where they live, are located in the United States (50 states and District of Columbia), can enter a binding agreement and meet Discord, provider and applicable legal requirements. You must be authorized to act for any organization or server you configure. Do not misstate your location, age or authority. We may use a live k-ID session jurisdiction and a location declaration to restrict access; these are not continuous or foolproof geolocation.",
          "Provider eligibility may be narrower than Discord eligibility. Review the selected provider's age, account, regional and usage requirements before using the Service. Availability of a provider does not establish eligibility for every user or deployment.",
          "Age assurance uses k-ID in a live verification environment and separate restricted development testing. Access may be limited in restricted deployments. Use synthetic details in the test flow only; live verification uses your own accurate information and k-ID's notices. Do not submit another person's information. Test records never grant live privileges. For hosted inference, inference requires live adult verification and AI Chat permission; AI Memory additionally requires live memory permission. Removing verification disables inference until eligible verification is confirmed again. Verified adults may use the private age-restricted Discord command subject to mandatory safety rules. Hosted inference is not offered to minors, even with guardian permission.",
          "Before inference you must explicitly accept the current Terms and Acceptable Use policy, acknowledge the Privacy Notice, authorize mandatory safety processing and selected-provider inference, and confirm age, US location and authority. Acceptance is account-level across servers. A server manager must separately acknowledge shared funding responsibilities. A changed policy version requires fresh acceptance. You may withdraw authorization, stop using the service or delete your account without accepting new terms."
        ]
      },
      {
        "id": "credentials",
        "title": "3. API credentials and authorization",
        "paragraphs": [
          "Supply only credentials that you are authorized to use for this integration and whose account terms permit the intended use. Do not sell, transfer, steal or disclose keys or use another person's account without authorization. Enter credentials only through the authenticated dashboard, never in Discord chat or public issues.",
          "By saving a credential and enabling its permitted use, you authorize Chromatic to submit authorized requests to that provider with the credential, including the applicable prompt, instructions and selected context. You remain responsible for account permissions and for revoking or rotating compromised keys at the provider. Removing a saved key from Chromatic does not revoke it with the provider or recall an already dispatched request.",
          "Keys are not bought, sold or exchanged for compensation by Chromatic. Use only credentials whose governing provider agreement expressly permits the hosted arrangement. No statement here authorizes sharing or transferring a credential contrary to provider terms. Chromatic may suspend or remove a provider or shared funding arrangement if authorization cannot be established. Provider checks may use your key to list available models without generating text."
        ]
      },
      {
        "id": "funding",
        "title": "4. Personal and server funding",
        "paragraphs": [
          "Personal funding uses the requesting member's authorized provider credential. Server funding uses the credential configured for that server. A server administrator must have authority from the account owner to enable shared server funding and must configure permitted channels, roles, models and limits appropriate to the account.",
          "A request must satisfy applicable server policies and limits regardless of the funding source. Chromatic does not intentionally substitute another payer's credential when a request fails. Review the selected funding source and server defaults before invoking the bot. Account owners should monitor usage and maintain separate provider-side budgets and restrictions where available."
        ]
      },
      {
        "id": "charges",
        "title": "5. Provider charges, estimates and failed requests",
        "paragraphs": [
          "Provider API usage may incur charges, even while the Chromatic hosted service is free. Charges, taxes, credits, pricing tiers, subscriptions, invoices and refunds associated with your API account are governed by your agreement with the provider. A consumer AI subscription does not necessarily include API access or credits. Chromatic does not collect those provider charges or issue provider refunds.",
          "Usage counters, estimates, quotas and dashboards are operational controls, not invoices or guaranteed monetary spending caps. Providers may count input, output, cached, reasoning or other billable units differently. Estimates can be delayed or incomplete. Provider billing records determine actual charges under the applicable provider agreement.",
          "A request may be accepted and processed upstream even if Discord delivery fails, the Service times out, the response is interrupted or the user no longer receives the result. Failed, partial, cancelled or repeated requests may therefore incur provider charges. Disabling access or deleting a credential cannot undo charges for requests already submitted. Review unexpected charges with your provider and report suspected Chromatic defects privately.",
          "Chromatic's moderation budget is an operator-funded estimated allowance, separate from your provider bill, and not a guarantee of continuous access or a limit on your own charges. No subscription fees apply at launch; any future paid service requires separate disclosures and acceptance."
        ]
      },
      {
        "id": "third-parties",
        "title": "6. Third-party services and availability",
        "paragraphs": [
          "Discord, AI providers and hosting dependencies operate under separate terms and privacy practices. You must comply with the applicable agreements, usage restrictions and policies for the services you use. Links below are provided for reference; they do not replace your own account agreement.",
          "Models, prices, supported regions, API access, availability, rate limits and safety policies can change independently of Chromatic. The Service may remove or restrict a provider or model for technical, legal, safety or commercial reasons. Do not rely on continuous availability of any particular model."
        ]
      },
      {
        "id": "content",
        "title": "7. Prompts, generated output and responsibility",
        "paragraphs": [
          "Submit only content you have permission to share with Discord, Chromatic and the selected provider. Do not expose secrets, private messages, personal data or confidential third-party material without an appropriate basis and authorization. You retain any rights you already hold in your inputs; rights in generated content depend on applicable law and provider terms. Chromatic needs permission to process and transmit inputs and results to perform the requested service, not an ownership transfer.",
          "AI output may be incorrect, incomplete, biased, harmful or similar to another person's content. Check facts, citations, code and rights before use or publication. Do not treat generated output as a substitute for qualified professional advice or use the Service as the sole basis for safety-critical or consequential decisions. You are responsible for how you use and distribute output."
        ]
      },
      {
        "id": "privacy",
        "title": "8. Privacy, memory and administrative controls",
        "paragraphs": [
          "Read the companion Privacy Notice for the data processed, optional encrypted conversation memory, retention, deletion and external sharing. Prompts and selected context leave Chromatic for the selected provider. Discord replies are visible according to channel permissions. Turning off Chromatic memory does not prevent Discord or a provider from retaining data under its own policies.",
          "Server administrators must inform members about the bot's operation and applicable server policies, respect member privacy, restrict access appropriately and obtain necessary permissions. Conversation-memory clearing and persistent system instructions are separate controls. Members may manage personal credentials and memory independently of administrator settings."
        ]
      },
      {
        "id": "acceptable-use",
        "title": "9. Acceptable use",
        "paragraphs": [
          "Do not use the Service to violate law, third-party rights or applicable provider or Discord rules. Prohibited conduct includes credential theft, unauthorized access, fraud, phishing, malware distribution, harassment, exploitation, illegal sexual content, threats, spam, impersonation and privacy violations.",
          "Do not bypass quotas, role/channel restrictions, safety measures or access controls; disrupt the Service; automate abusive traffic; or attempt to access another user's or server's data. Responsible vulnerability research should follow the repository security policy and must not expose real user data or disrupt production. Open-source inspection and lawful independent use remain permitted under the software license.",
          "Mandatory hosted safety checks use OpenAI to classify AI prompts, server instructions, selected conversation context and generated text, including requests funded through Anthropic. Users must explicitly authorize this processing before inference and may withdraw authorization with /consent accept:false. Server managers cannot disable the checks. Automated checks can make mistakes; contact support@chromatic.bot to report errors or appeal restrictions. Inference is unavailable if safety checks fail. A response withheld after inference may still incur provider charges.",
          "Ordinary /ask, including private replies and mentions, uses mixed-age publication safeguards. A private adult command requires verified adulthood, an age-restricted Discord channel and live permissions; it does not override universal safety or provider rules. Automated safety, age and delivery checks can make errors. We may withhold an answer, interrupt service, restrict access or investigate reports. Contact support to appeal; no automated classifier guarantees safe or accurate content."
        ]
      },
      {
        "id": "availability",
        "title": "10. Service changes and enforcement",
        "paragraphs": [
          "The hosted service is provided on an as-available basis. Maintenance, outages, rate limits, provider errors, capacity limits and emergency controls may interrupt access. Chromatic may limit, suspend or terminate hosted access when reasonably necessary to protect users, comply with law or provider requirements, address abuse or secure infrastructure.",
          "Where practicable and legally required, notice and a way to raise a concern will be provided. You may stop using the Service, remove the bot if authorized, delete saved credentials and use the available personal account and memory deletion controls. Some operational records and backups may remain temporarily as described in the Privacy Notice; external copies and prior provider charges are unaffected.",
          "Security incidents, software defects, network failures, unexpected provider usage, data loss, accidental disclosure, moderation errors and outages are possible despite safeguards. We will take reasonable steps to investigate, mitigate and provide notices required by law. Immediately revoke a suspected compromised key with the provider and contact us. Do not rely on Chromatic as your sole backup or emergency service."
        ]
      },
      {
        "id": "liability",
        "title": "11. Disclaimers and limitations",
        "paragraphs": [
          "To the extent permitted by applicable law, the hosted Service is provided without implied warranties of merchantability, fitness for a particular purpose or non-infringement. Chromatic does not guarantee uninterrupted service, error-free processing, exact usage estimates or accurate AI output.",
          "To the extent permitted by law, Chromatic will not be responsible for indirect or consequential losses arising from use or unavailability of the Service, including lost profits or lost data. This does not exclude liability or remedies that cannot lawfully be excluded, including mandatory consumer protections. Nothing in these terms removes rights or remedies available under applicable law or determines responsibility for a specific incident in advance."
        ]
      },
      {
        "id": "license",
        "title": "12. Open-source software and self-hosting",
        "paragraphs": [
          "The software is licensed under AGPL-3.0-only. These hosted-service terms concern access to the official hosted instance and do not restrict rights granted by the license, including lawful copying, modification, redistribution and self-hosting under its conditions. The license text governs the software and is available in the public repository.",
          "Independent operators are responsible for their own infrastructure, credentials, provider agreements, privacy notices and compliance. The official hosted service does not guarantee support, availability or security for third-party deployments. Third-party assets, including licensed fonts and SDKs, remain subject to their own licenses; the AGPL does not grant rights in those assets."
        ]
      },
      {
        "id": "changes",
        "title": "13. Policy changes, contact and review",
        "paragraphs": [
          "These terms are versioned. We will identify material changes and require renewed affirmative acceptance before further inference where appropriate. You can decline or withdraw and retain access to deletion and privacy controls. New terms do not retroactively authorize previous processing or future paid services.",
          "Contact support@chromatic.bot privately for support, privacy requests, security incidents, appeals or written correspondence. Do not send API keys or publish private prompts or personal details. New Jersey law applies to the extent permitted, without displacing non-waivable laws or rights of your jurisdiction. No mandatory arbitration, exclusive venue or fixed liability cap is imposed. Nothing in this agreement waives remedies that cannot lawfully be waived."
        ]
      }
    ],
    "links": [
      {
        "label": "Discord Terms of Service",
        "href": "https://discord.com/terms"
      },
      {
        "label": "Discord Community Guidelines",
        "href": "https://discord.com/guidelines"
      },
      {
        "label": "OpenAI API agreement",
        "href": "https://openai.com/policies/services-agreement/"
      },
      {
        "label": "Anthropic legal center",
        "href": "https://www.anthropic.com/legal"
      },
      {
        "label": "Chromatic source and license",
        "href": "https://github.com/chromatic-bots/chromatic/blob/main/LICENSE"
      },
      {
        "label": "Security reporting instructions",
        "href": "https://github.com/chromatic-bots/chromatic/blob/main/SECURITY.md"
      },
      {
        "label": "OpenAI API data controls",
        "href": "https://developers.openai.com/api/docs/guides/your-data"
      },
      {
        "label": "OpenAI Usage Policies",
        "href": "https://openai.com/policies/usage-policies/"
      },
      {
        "label": "Anthropic Commercial Terms",
        "href": "https://www.anthropic.com/legal/commercial-terms"
      },
      {
        "label": "Anthropic privacy center",
        "href": "https://privacy.claude.com/"
      },
      {
        "label": "k-ID Kai Terms",
        "href": "https://k-id.com/kai/terms-of-service"
      },
      {
        "label": "k-ID Kai Privacy Policy",
        "href": "https://k-id.com/kai/privacy-policy"
      }
    ]
  },
  "privacy": {
    "title": "Privacy Notice",
    "description": "What the official hosted service collects, processes, shares, retains and deletes.",
    "sections": [
      {
        "id": "identity",
        "title": "1. Identity and authorization",
        "paragraphs": [
          "Chromatic is operated by Brandon Thery as an individual sole proprietor in Sewell, New Jersey, United States. Chromatic is not an LLC or affiliated with Discord, OpenAI, Anthropic or k-ID. For support, privacy, security and correspondence requests, email support@chromatic.bot.",
          "Chromatic is a Discord AI assistant using credentials supplied by users or server administrators. When you sign in, it uses Discord account identity, profile and guild membership/permissions to authenticate and authorize dashboard actions. Sessions use encrypted cookies and expiring server-side session records. Discord OAuth uses identify and guilds scopes; we retrieve your user ID, username, display name, avatar, server membership, server names/icons and administrator permissions, and obtain permitted channel and role information from Discord. An encrypted HTTP-only session cookie contains an access token and session metadata; server records contain a hashed session ID, account ID and expiry (up to one hour). A short-lived OAuth state cookie protects sign-in. Theme preferences may be stored locally. Discord avatar assets and k-ID SDK requests may contact third parties directly.",
          "Signed-in eligible accounts may use live k-ID age assurance; development testing is separate. Chromatic exchanges a one-time claim on its server and stores account-associated session or challenge references, coarse permission and adult-proof booleans, and last checked timestamp. We do not store the supplied date of birth, identity documents, facial images or guardian email. k-ID processes its own inputs under its policies. Test records are removed from Chromatic upon account deletion; this does not erase external test provider records. Live verification requires operator enablement; access may be restricted in non-public deployments. The bot rechecks linked live session permissions before inference and delivery; no identity details are sent to Discord.",
          "The verification service may process jurisdiction, IP or device information, age inputs, identity or facial proof and guardian details under its own notices. Chromatic receives live session results, including age and permission signals and jurisdiction; it uses the US jurisdiction signal for public inference and does not persist the raw jurisdiction, date of birth, ID or face image in its database. US location, age and capacity are also self-declared at acceptance. The service is intended for adults; under-18 users cannot use hosted inference. Contact us if a child has provided information so we can investigate and remove it as appropriate."
        ]
      },
      {
        "id": "credentials",
        "title": "2. API credentials",
        "paragraphs": [
          "Provider credentials are encrypted at rest and used to submit authorized requests to the selected provider; they are not returned to the browser after storage. Remove stored keys in the dashboard and revoke compromised keys directly with the provider. Deleting a stored key cannot recall an already dispatched request.",
          "Keys (including any optional Anthropic workspace identifier) are transmitted to the dashboard over HTTPS, encrypted using AES-256-GCM with scope-bound authentication, and stored in Supabase. Authorized server-side code decrypts them in memory to verify model access or send the selected inference request. The selected provider receives its own key as an authentication credential. The browser does not receive decrypted saved keys, and key values are not deliberately logged or sent to the moderation provider. Model availability lists, verification times, selected models and provider identifiers are retained as settings. The operator and hosting infrastructure control the application and encryption secrets; encryption at rest is not end-to-end encryption and cannot eliminate compromise, misuse or unauthorized access risks. Never send a key in a Discord prompt. Rotate a suspected exposed key directly with the provider."
        ]
      },
      {
        "id": "provider-sharing",
        "title": "3. Prompts and third-party processing",
        "paragraphs": [
          "Prompts, system instructions and selected context are sent to the chosen AI provider. By default Chromatic does not retain prompt or response content as conversation history. Discord replies are visible to people with channel access. Providers and Discord have separate privacy, retention and data-use rules; disabling Chromatic memory does not disable external processing. Explicit slash prompts, configured-prefix messages and mentions are processed for inference; the bot receives Discord gateway events needed to operate, but does not continuously ingest or store channel transcripts or fetch unrelated history for AI context. An optional memory scope contains only prior invoked exchanges. Public replies and the original invocation may be visible to channel members; ordinary private replies and adult-command replies are ephemeral where supported. Discord may still retain them.",
          "Provider account type can affect data use. Review the selected provider's privacy rules, retention and account settings before sending data. Do not submit confidential or third-party personal information without appropriate authorization.",
          "Mandatory text safety classification sends explicitly invoked AI prompts, server instructions, selected conversation context and generated responses to OpenAI even when Anthropic is the selected inference provider. The operator's separate moderation credential is used; Discord user IDs, server IDs and BYOK credentials are not included in moderation requests. Do not include personal or confidential information in prompts. Review /consent before using inference; withdrawing authorization blocks future inference and clears saved conversation history, but does not recall external processing or charges. A separate publication review checks candidate ordinary answers without the original context; shortened output is checked again. The service does not intentionally include account or server identifiers in safety text, but any information users include in prompts or instructions may be transmitted. OpenAI's store:false setting on generation and contextual classification is not a zero-retention guarantee. OpenAI and Anthropic have published standard API retention practices with exceptions for safety, legal obligations and approved account-specific controls; the account owner's terms/settings govern inference. We do not train our own AI models on these prompts or sell Discord API data.",
          "Chromatic records blocked or unavailable safety checks using request identifiers, stage, action, category labels and timestamps, not raw prompts, responses or classifier scores. These records are subject to a 30-day cleanup window. Current assent and processing authorization include account ID, version, acceptance timestamp and US declaration; they remain until withdrawal or account deletion. A server-level funding acknowledgment includes its version and timestamp and remains with the server configuration until replaced or removed. We do not retain a historical ledger of withdrawn agreements. Operator suspension records retain the affected account or server identifier until lifted or expired, to prevent abuse; contact support@chromatic.bot for review."
        ]
      },
      {
        "id": "memory",
        "title": "4. Optional conversation memory",
        "paragraphs": [
          "Where a server enables memory and a member opts in, up to five recent exchanges per server/channel/member/funding/provider scope are encrypted and expire after 24 hours. Physical cleanup runs while the bot is online; backups may retain data longer. Members can opt out or clear their conversation memory through available dashboard and Discord controls. Server administrators can clear server memory but cannot browse member transcripts through the dashboard. Clearing conversation memory does not erase separately saved system instructions. Memory additionally requires live k-ID AI Memory permission, is limited to displayed eligible public exchanges, and is not used or saved for private or adult-command replies. Persistent system instructions, channel/role/model settings, limits, preferences and provider metadata remain until changed or deleted."
        ]
      },
      {
        "id": "metadata",
        "title": "5. Operational records",
        "paragraphs": [
          "Operational metadata includes Discord identifiers, model, provider, token counts, funding, request outcome and latency. It is retained for approximately 30 days, subject to bounded cleanup and backup schedules, to enforce quotas and support usage reporting. Usage records are not provider invoices and may be incomplete when a request fails.",
          "We retain request IDs, guild, channel, user and role identifiers, payer, provider/model, reservation/settlement status, token estimates, timestamps and latency for admission, accounting and abuse prevention. The monthly moderation ledger contains aggregate estimated spend and call counts, with approximately twelve prior months retained; it does not contain account IDs or prompts. The bot's rotating operational logs include request IDs, safety outcomes/categories, policy/profile versions, error codes and timings, not deliberately raw prompts or keys. Hosts may collect network, IP, device, access, security or diagnostic logs according to their services. Email support records may contain information you choose to provide and are retained as reasonably necessary for resolution, security and legal obligations. Do not send keys or sensitive transcripts.",
          "Microsoft Azure App Service is our designated website and dashboard host as of the December 7, 2026 hosting migration. Vercel was the previous website host and may temporarily remain available during migration, DNS propagation or rollback; it may retain historical operational records under its applicable terms. We will retire the old deployment after verification. The migration does not change the inference providers, Discord bot host or primary database.",
          "The Azure App Service application runs in a US region and handles HTTPS requests, Discord OAuth callbacks, dashboard sessions, account and server settings, transient submitted provider credentials, model discovery and age-assurance requests. The web application uses server-side configuration secrets to access the database and authorized external services; it does not intentionally log credentials, private prompts or verification documents. Microsoft may process network addresses, request metadata, service-generated diagnostics and support data to operate, secure and troubleshoot the hosting service, subject to applicable terms and configuration. Hosting infrastructure may retain logs or recovery copies beyond an application deletion; region selection does not guarantee that all support or diagnostic processing stays in that region."
        ]
      },
      {
        "id": "deletion",
        "title": "6. Account and data deletion",
        "paragraphs": [
          "Account deletion removes personal credentials, preferences, stored memory and sessions; recent operational records remain temporarily for quota integrity. Live age assurance uses k-ID, including its web bot check, and Chromatic stores only a session or challenge reference, coarse adult-proof and permission flags, and check time. k-ID handles verification details under its own notices. Removing live verification or deleting the Chromatic account requests deletion of the linked live k-ID session; unresolved challenges or provider failures may require support to complete deletion. Test and live records are separate; test session detachment does not delete the external test session. Hosted inference requires confirmed live adult eligibility and AI Chat permission; removing verification disables inference without retaining a verification tombstone. Adults may use the age-restricted private command when eligible. Deletion from Chromatic does not delete Discord messages, provider records or copies retained by others. Backups, bounded cleanup, incident evidence and legally required records may persist beyond deletion; backup retention and recovery must be verified before public rollout. Server credentials and settings belong to the server configuration, not a deleting individual account. Server uninstall removes shared credentials and saved memory; residual configuration and usage metadata may remain."
        ]
      },
      {
        "id": "contact",
        "title": "7. Contact and policy status",
        "paragraphs": [
          "Contact support@chromatic.bot privately for access, correction, deletion, portability, questions, complaints, appeals or security concerns. We may verify your identity before acting; we will respond within applicable legal deadlines and explain any lawful limitation. You can delete personal data in the dashboard, remove verification in /verify, delete keys, turn memory off, and withdraw processing authorization at /agreement or via /consent accept:false. To revoke Discord authorization use Discord's authorized-app controls. For third-party copies contact the relevant provider. Do not send keys or publish private transcripts.",
          "We use data to authenticate, verify eligibility, operate authorized inference, enforce safety and quotas, secure the service and address support and legal requirements. No advertising sale, targeted advertising or sale of Discord API data is part of this service. We may disclose information when required by law or reasonably necessary to address security, abuse, legal claims or incidents, and to authorized service providers. We will give legally required incident notices, including to Discord where applicable. We cannot guarantee that data will never be compromised. For material changes, we will update the notice and require renewed acceptance where appropriate. See /subprocessors for recipients and /terms for the hosted agreement."
        ]
      }
    ],
    "links": [
      {
        "label": "Discord Terms of Service",
        "href": "https://discord.com/terms"
      },
      {
        "label": "Discord Community Guidelines",
        "href": "https://discord.com/guidelines"
      },
      {
        "label": "OpenAI API agreement",
        "href": "https://openai.com/policies/services-agreement/"
      },
      {
        "label": "Anthropic legal center",
        "href": "https://www.anthropic.com/legal"
      },
      {
        "label": "Security reporting instructions",
        "href": "https://github.com/chromatic-bots/chromatic/blob/main/SECURITY.md"
      },
      {
        "label": "OpenAI API data controls",
        "href": "https://developers.openai.com/api/docs/guides/your-data"
      },
      {
        "label": "OpenAI Usage Policies",
        "href": "https://openai.com/policies/usage-policies/"
      },
      {
        "label": "Anthropic Commercial Terms",
        "href": "https://www.anthropic.com/legal/commercial-terms"
      },
      {
        "label": "Anthropic privacy center",
        "href": "https://privacy.claude.com/"
      },
      {
        "label": "k-ID Kai Terms",
        "href": "https://k-id.com/kai/terms-of-service"
      },
      {
        "label": "k-ID Kai Privacy Policy",
        "href": "https://k-id.com/kai/privacy-policy"
      },
      {
        "label": "Microsoft Privacy Statement",
        "href": "https://www.microsoft.com/en-us/privacy/privacystatement"
      },
      {
        "label": "Microsoft Products and Services Data Protection Addendum (DPA)",
        "href": "https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA"
      },
      {
        "label": "Vercel legal (former host)",
        "href": "https://vercel.com/legal"
      }
    ]
  },
  "acceptable-use": {
    "title": "Acceptable Use and Safety Policy",
    "description": "Rules for using the hosted Chromatic AI service.",
    "sections": [
      {
        "id": "scope",
        "title": "1. Scope",
        "paragraphs": [
          "This policy is part of the hosted Terms. You must be eligible, use authorized credentials and obey applicable Discord, provider and legal requirements. No one may override the mandatory safety controls, even with a personal key."
        ]
      },
      {
        "id": "prohibited",
        "title": "2. Prohibited conduct",
        "paragraphs": [
          "Do not facilitate exploitation, sexual abuse or sexualization of minors, graphic sexual content, terrorism, threats, actionable violence, self-harm encouragement or instructions, targeted abuse or hate, fraud, malware, credential theft, privacy violations or unlawful conduct. Do not solicit or disclose private third-party data without authorization, bypass age assurance, evade moderation or rate limits, or impersonate others. Do not use generated output as the sole basis for consequential decisions or emergencies."
        ]
      },
      {
        "id": "audience",
        "title": "3. Audience and memory",
        "paragraphs": [
          "General commands must remain suitable for mixed-age channels even if the requester is verified adult or requests a private reply. Factual non-graphic health and educational discussions may be allowed; explicit detail unsuitable for the audience may be withheld. Adult-only discussion is subject to live verification, age-restricted channel, private/stateless delivery, and universal safeguards. No erotic roleplay or sexual/romantic AI companionship. Do not use instructions or memory to evade safeguards."
        ]
      },
      {
        "id": "funding",
        "title": "4. Account and server responsibility",
        "paragraphs": [
          "Use only authorized provider credentials, not stolen or improperly shared keys. Server managers must restrict channels, roles, models and spending, communicate appropriate notices and acknowledge account-owner authorization. No automated abusive use, resale of Discord API data, or unauthorized training on Discord messages."
        ]
      },
      {
        "id": "enforcement",
        "title": "5. Enforcement, reports and appeals",
        "paragraphs": [
          "Safety checks may make mistakes. We can withhold requests or responses, restrict accounts and servers, or suspend service to protect users and meet obligations. Use /report or email support@chromatic.bot privately with a request reference and a concise description. Do not forward illegal content or disclose credentials. We will review reports as reasonably practicable and comply with applicable reporting duties. No automated guarantee of safe outputs."
        ]
      }
    ],
    "links": [
      {
        "label": "Discord Terms of Service",
        "href": "https://discord.com/terms"
      },
      {
        "label": "Discord Community Guidelines",
        "href": "https://discord.com/guidelines"
      },
      {
        "label": "Anthropic legal center",
        "href": "https://www.anthropic.com/legal"
      },
      {
        "label": "Security reporting instructions",
        "href": "https://github.com/chromatic-bots/chromatic/blob/main/SECURITY.md"
      },
      {
        "label": "OpenAI Usage Policies",
        "href": "https://openai.com/policies/usage-policies/"
      },
      {
        "label": "Anthropic Commercial Terms",
        "href": "https://www.anthropic.com/legal/commercial-terms"
      },
      {
        "label": "Anthropic privacy center",
        "href": "https://privacy.claude.com/"
      }
    ]
  },
  "subprocessors": {
    "title": "Third-party processing and service providers",
    "description": "Recipients of hosted data and their roles.",
    "sections": [
      {
        "id": "scope",
        "title": "1. Who processes data",
        "paragraphs": [
          "The operator is Brandon Thery, sole proprietor in Sewell, New Jersey. This inventory lists the current hosted architecture. Some recipients act under their own terms rather than solely as our processors; BYOK providers may have a separate relationship with the credential owner. Listing a recipient is not a representation that its contract has been independently approved for every use."
        ]
      },
      {
        "id": "discord",
        "title": "2. Discord",
        "paragraphs": [
          "Identity, OAuth, guild/channel/role information, explicit prompts and replies, interaction and delivery metadata; Discord operates the platform and its own retention and permissions."
        ]
      },
      {
        "id": "openai",
        "title": "3. OpenAI",
        "paragraphs": [
          "Mandatory safety processing for all AI requests includes explicit prompts, instructions, selected context and generated output, using the operator's separate key. OpenAI-funded inference sends the selected OpenAI key to OpenAI and the relevant input/context. Model discovery sends the provider credential to list models. API content retention depends on account and endpoint controls; standard abuse monitoring may retain content for up to 30 days, with exceptions."
        ]
      },
      {
        "id": "anthropic",
        "title": "4. Anthropic",
        "paragraphs": [
          "Claude-funded inference sends the Anthropic key, optional workspace identifier, prompt, instructions and selected context to Anthropic. Model discovery uses the credential. Anthropic's published standard API retention is generally up to 30 days with exceptions. Safety checks still use OpenAI."
        ]
      },
      {
        "id": "kid",
        "title": "5. k-ID / Kidentify Pte. Ltd.",
        "paragraphs": [
          "Live age assurance, permissions, session/challenge claims, jurisdiction signals and verification removal. k-ID may process sensitive verification inputs and device/network information directly under its notices. Chromatic stores only coarse status and references, not submitted identity documents, dates of birth or face images."
        ]
      },
      {
        "id": "hosting",
        "title": "6. Infrastructure",
        "paragraphs": [
          "Microsoft Azure App Service is our designated website and dashboard host as of the December 7, 2026 hosting migration. Vercel was the previous website host and may temporarily remain available during migration, DNS propagation or rollback; it may retain historical operational records under its applicable terms. We will retire the old deployment after verification. The migration does not change the inference providers, Discord bot host or primary database.",
          "The Azure App Service application runs in a US region and handles HTTPS requests, Discord OAuth callbacks, dashboard sessions, account and server settings, transient submitted provider credentials, model discovery and age-assurance requests. The web application uses server-side configuration secrets to access the database and authorized external services; it does not intentionally log credentials, private prompts or verification documents. Microsoft may process network addresses, request metadata, service-generated diagnostics and support data to operate, secure and troubleshoot the hosting service, subject to applicable terms and configuration. Hosting infrastructure may retain logs or recovery copies beyond an application deletion; region selection does not guarantee that all support or diagnostic processing stays in that region.",
          "Supabase stores account and server settings, encrypted credentials and memory, hashed session records, eligibility references, assent and operational metadata. DigitalOcean hosts the bot runtime, which handles Discord requests, decrypts authorized credentials in memory and submits provider requests. Infrastructure vendors may have their own logs, backups, security and legal processing. GitHub hosts public source and CI; do not submit personal data or production keys to issues or source control. Fonts are downloaded from Fontshare at build time and served locally; visitors do not need to contact Fontshare for first-party fonts."
        ]
      },
      {
        "id": "contact",
        "title": "7. Questions and changes",
        "paragraphs": [
          "Contact support@chromatic.bot for information, rights requests and changes to the list. Data may be processed in other countries by these service providers even though hosted inference is limited to the US. We will review applicable contracts and required protections before expanding service."
        ]
      }
    ],
    "links": [
      {
        "label": "OpenAI API data controls",
        "href": "https://developers.openai.com/api/docs/guides/your-data"
      },
      {
        "label": "OpenAI Usage Policies",
        "href": "https://openai.com/policies/usage-policies/"
      },
      {
        "label": "Anthropic Commercial Terms",
        "href": "https://www.anthropic.com/legal/commercial-terms"
      },
      {
        "label": "Anthropic privacy center",
        "href": "https://privacy.claude.com/"
      },
      {
        "label": "k-ID Kai Terms",
        "href": "https://k-id.com/kai/terms-of-service"
      },
      {
        "label": "k-ID Kai Privacy Policy",
        "href": "https://k-id.com/kai/privacy-policy"
      },
      {
        "label": "Discord privacy policy",
        "href": "https://discord.com/privacy"
      },
      {
        "label": "Microsoft Privacy Statement",
        "href": "https://www.microsoft.com/en-us/privacy/privacystatement"
      },
      {
        "label": "Microsoft Products and Services Data Protection Addendum (DPA)",
        "href": "https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA"
      },
      {
        "label": "Vercel legal (former host)",
        "href": "https://vercel.com/legal"
      },
      {
        "label": "Supabase legal",
        "href": "https://supabase.com/legal"
      },
      {
        "label": "DigitalOcean legal",
        "href": "https://www.digitalocean.com/legal"
      },
      {
        "label": "Fontshare",
        "href": "https://www.fontshare.com/"
      }
    ]
  }
};
export function policyMarkdown(kind:PolicyKind):string{
 const p=policies[kind];
 return '# '+p.title+'\n\nLast revised: '+policyUpdated(kind)+'\n\n'+policyNotice+'\n\n'+p.sections.map(s=>'## '+s.title+'\n\n'+s.paragraphs.join('\n\n')).join('\n\n')+'\n\n## Related policies and references\n\n'+p.links.map(l=>'- ['+l.label+']('+l.href+')').join('\n')+'\n\n'+Object.keys(policies).filter(k=>k!==kind).map(k=>'['+policies[k as PolicyKind].title+']('+k+'.md)').join(' · ')+'\n';
}
