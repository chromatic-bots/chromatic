# Terms of Service and acceptable use

Last revised: December 5, 2026

Hosted service policy version 2026-12-05-v1. Applies to authorized hosted use upon acceptance; public availability is subject to provider authorization, legal review and explicit release approval. Independent self-hosted instances are not governed by these hosted terms.

## 1. Scope of the service

Chromatic is operated by Brandon Thery as an individual sole proprietor in Sewell, New Jersey, United States. Chromatic is not an LLC or affiliated with Discord, OpenAI, Anthropic or k-ID. For support, privacy, security and correspondence requests, email support@chromatic.bot.

These terms govern the official hosted bot, website and related services, not independent self-hosted instances. Hosted inference is free BYOK: the member or server supplies an authorized API credential and its provider account pays for inference. Installing or signing in does not guarantee inference access. Restricted deployments may limit access; public availability requires explicit release approval.

## 2. Eligibility and account authority

Hosted inference is available only to persons age 18 or older who have reached legal majority where they live, are located in the United States (50 states and District of Columbia), can enter a binding agreement and meet Discord, provider and applicable legal requirements. You must be authorized to act for any organization or server you configure. Do not misstate your location, age or authority. We may use a live k-ID session jurisdiction and a location declaration to restrict access; these are not continuous or foolproof geolocation.

Provider eligibility may be narrower than Discord eligibility. Review the selected provider's age, account, regional and usage requirements before using the Service. Availability of a provider does not establish eligibility for every user or deployment.

Age assurance uses k-ID in a live verification environment and separate restricted development testing. Access may be limited in restricted deployments. Use synthetic details in the test flow only; live verification uses your own accurate information and k-ID's notices. Do not submit another person's information. Test records never grant live privileges. For hosted inference, inference requires live adult verification and AI Chat permission; AI Memory additionally requires live memory permission. Removing verification disables inference until eligible verification is confirmed again. Verified adults may use the private age-restricted Discord command subject to mandatory safety rules. Hosted inference is not offered to minors, even with guardian permission.

Before inference you must explicitly accept the current Terms and Acceptable Use policy, acknowledge the Privacy Notice, authorize mandatory safety processing and selected-provider inference, and confirm age, US location and authority. Acceptance is account-level across servers. A server manager must separately acknowledge shared funding responsibilities. A changed policy version requires fresh acceptance. You may withdraw authorization, stop using the service or delete your account without accepting new terms.

## 3. API credentials and authorization

Supply only credentials that you are authorized to use for this integration and whose account terms permit the intended use. Do not sell, transfer, steal or disclose keys or use another person's account without authorization. Enter credentials only through the authenticated dashboard, never in Discord chat or public issues.

By saving a credential and enabling its permitted use, you authorize Chromatic to submit authorized requests to that provider with the credential, including the applicable prompt, instructions and selected context. You remain responsible for account permissions and for revoking or rotating compromised keys at the provider. Removing a saved key from Chromatic does not revoke it with the provider or recall an already dispatched request.

Keys are not bought, sold or exchanged for compensation by Chromatic. Use only credentials whose governing provider agreement expressly permits the hosted arrangement. No statement here authorizes sharing or transferring a credential contrary to provider terms. Chromatic may suspend or remove a provider or shared funding arrangement if authorization cannot be established. Provider checks may use your key to list available models without generating text.

## 4. Personal and server funding

Personal funding uses the requesting member's authorized provider credential. Server funding uses the credential configured for that server. A server administrator must have authority from the account owner to enable shared server funding and must configure permitted channels, roles, models and limits appropriate to the account.

A request must satisfy applicable server policies and limits regardless of the funding source. Chromatic does not intentionally substitute another payer's credential when a request fails. Review the selected funding source and server defaults before invoking the bot. Account owners should monitor usage and maintain separate provider-side budgets and restrictions where available.

## 5. Provider charges, estimates and failed requests

Provider API usage may incur charges, even while the Chromatic hosted service is free. Charges, taxes, credits, pricing tiers, subscriptions, invoices and refunds associated with your API account are governed by your agreement with the provider. A consumer AI subscription does not necessarily include API access or credits. Chromatic does not collect those provider charges or issue provider refunds.

Usage counters, estimates, quotas and dashboards are operational controls, not invoices or guaranteed monetary spending caps. Providers may count input, output, cached, reasoning or other billable units differently. Estimates can be delayed or incomplete. Provider billing records determine actual charges under the applicable provider agreement.

A request may be accepted and processed upstream even if Discord delivery fails, the Service times out, the response is interrupted or the user no longer receives the result. Failed, partial, cancelled or repeated requests may therefore incur provider charges. Disabling access or deleting a credential cannot undo charges for requests already submitted. Review unexpected charges with your provider and report suspected Chromatic defects privately.

Chromatic's moderation budget is an operator-funded estimated allowance, separate from your provider bill, and not a guarantee of continuous access or a limit on your own charges. No subscription fees apply at launch; any future paid service requires separate disclosures and acceptance.

## 6. Third-party services and availability

Discord, AI providers and hosting dependencies operate under separate terms and privacy practices. You must comply with the applicable agreements, usage restrictions and policies for the services you use. Links below are provided for reference; they do not replace your own account agreement.

Models, prices, supported regions, API access, availability, rate limits and safety policies can change independently of Chromatic. The Service may remove or restrict a provider or model for technical, legal, safety or commercial reasons. Do not rely on continuous availability of any particular model.

## 7. Prompts, generated output and responsibility

Submit only content you have permission to share with Discord, Chromatic and the selected provider. Do not expose secrets, private messages, personal data or confidential third-party material without an appropriate basis and authorization. You retain any rights you already hold in your inputs; rights in generated content depend on applicable law and provider terms. Chromatic needs permission to process and transmit inputs and results to perform the requested service, not an ownership transfer.

AI output may be incorrect, incomplete, biased, harmful or similar to another person's content. Check facts, citations, code and rights before use or publication. Do not treat generated output as a substitute for qualified professional advice or use the Service as the sole basis for safety-critical or consequential decisions. You are responsible for how you use and distribute output.

## 8. Privacy, memory and administrative controls

Read the companion Privacy Notice for the data processed, optional encrypted conversation memory, retention, deletion and external sharing. Prompts and selected context leave Chromatic for the selected provider. Discord replies are visible according to channel permissions. Turning off Chromatic memory does not prevent Discord or a provider from retaining data under its own policies.

Server administrators must inform members about the bot's operation and applicable server policies, respect member privacy, restrict access appropriately and obtain necessary permissions. Conversation-memory clearing and persistent system instructions are separate controls. Members may manage personal credentials and memory independently of administrator settings.

## 9. Acceptable use

Do not use the Service to violate law, third-party rights or applicable provider or Discord rules. Prohibited conduct includes credential theft, unauthorized access, fraud, phishing, malware distribution, harassment, exploitation, illegal sexual content, threats, spam, impersonation and privacy violations.

Do not bypass quotas, role/channel restrictions, safety measures or access controls; disrupt the Service; automate abusive traffic; or attempt to access another user's or server's data. Responsible vulnerability research should follow the repository security policy and must not expose real user data or disrupt production. Open-source inspection and lawful independent use remain permitted under the software license.

Mandatory hosted safety checks use OpenAI to classify AI prompts, server instructions, selected conversation context and generated text, including requests funded through Anthropic. Users must explicitly authorize this processing before inference and may withdraw authorization with /consent accept:false. Server managers cannot disable the checks. Automated checks can make mistakes; contact support@chromatic.bot to report errors or appeal restrictions. Inference is unavailable if safety checks fail. A response withheld after inference may still incur provider charges.

Ordinary /ask, including private replies and mentions, uses mixed-age publication safeguards. A private adult command requires verified adulthood, an age-restricted Discord channel and live permissions; it does not override universal safety or provider rules. Automated safety, age and delivery checks can make errors. We may withhold an answer, interrupt service, restrict access or investigate reports. Contact support to appeal; no automated classifier guarantees safe or accurate content.

## 10. Service changes and enforcement

The hosted service is provided on an as-available basis. Maintenance, outages, rate limits, provider errors, capacity limits and emergency controls may interrupt access. Chromatic may limit, suspend or terminate hosted access when reasonably necessary to protect users, comply with law or provider requirements, address abuse or secure infrastructure.

Where practicable and legally required, notice and a way to raise a concern will be provided. You may stop using the Service, remove the bot if authorized, delete saved credentials and use the available personal account and memory deletion controls. Some operational records and backups may remain temporarily as described in the Privacy Notice; external copies and prior provider charges are unaffected.

Security incidents, software defects, network failures, unexpected provider usage, data loss, accidental disclosure, moderation errors and outages are possible despite safeguards. We will take reasonable steps to investigate, mitigate and provide notices required by law. Immediately revoke a suspected compromised key with the provider and contact us. Do not rely on Chromatic as your sole backup or emergency service.

## 11. Disclaimers and limitations

To the extent permitted by applicable law, the hosted Service is provided without implied warranties of merchantability, fitness for a particular purpose or non-infringement. Chromatic does not guarantee uninterrupted service, error-free processing, exact usage estimates or accurate AI output.

To the extent permitted by law, Chromatic will not be responsible for indirect or consequential losses arising from use or unavailability of the Service, including lost profits or lost data. This does not exclude liability or remedies that cannot lawfully be excluded, including mandatory consumer protections. Nothing in these terms removes rights or remedies available under applicable law or determines responsibility for a specific incident in advance.

## 12. Open-source software and self-hosting

The software is licensed under AGPL-3.0-only. These hosted-service terms concern access to the official hosted instance and do not restrict rights granted by the license, including lawful copying, modification, redistribution and self-hosting under its conditions. The license text governs the software and is available in the public repository.

Independent operators are responsible for their own infrastructure, credentials, provider agreements, privacy notices and compliance. The official hosted service does not guarantee support, availability or security for third-party deployments. Third-party assets, including licensed fonts and SDKs, remain subject to their own licenses; the AGPL does not grant rights in those assets.

## 13. Policy changes, contact and review

These terms are versioned. We will identify material changes and require renewed affirmative acceptance before further inference where appropriate. You can decline or withdraw and retain access to deletion and privacy controls. New terms do not retroactively authorize previous processing or future paid services.

Contact support@chromatic.bot privately for support, privacy requests, security incidents, appeals or written correspondence. Do not send API keys or publish private prompts or personal details. New Jersey law applies to the extent permitted, without displacing non-waivable laws or rights of your jurisdiction. No mandatory arbitration, exclusive venue or fixed liability cap is imposed. Nothing in this agreement waives remedies that cannot lawfully be waived.

## Related policies and references

- [Discord Terms of Service](https://discord.com/terms)
- [Discord Community Guidelines](https://discord.com/guidelines)
- [OpenAI API agreement](https://openai.com/policies/services-agreement/)
- [Anthropic legal center](https://www.anthropic.com/legal)
- [Chromatic source and license](https://github.com/chromatic-bots/chromatic/blob/main/LICENSE)
- [Security reporting instructions](https://github.com/chromatic-bots/chromatic/blob/main/SECURITY.md)
- [OpenAI API data controls](https://developers.openai.com/api/docs/guides/your-data)
- [OpenAI Usage Policies](https://openai.com/policies/usage-policies/)
- [Anthropic Commercial Terms](https://www.anthropic.com/legal/commercial-terms)
- [Anthropic privacy center](https://privacy.claude.com/)
- [k-ID Kai Terms](https://k-id.com/kai/terms-of-service)
- [k-ID Kai Privacy Policy](https://k-id.com/kai/privacy-policy)

[Privacy Notice](privacy.md) · [Acceptable Use and Safety Policy](acceptable-use.md) · [Third-party processing and service providers](subprocessors.md)
