# Third-party processing and service providers

Last revised: December 5, 2026

Hosted service policy version 2026-12-05-v1. Applies to authorized hosted use upon acceptance; public availability is subject to provider authorization, legal review and explicit release approval. Independent self-hosted instances are not governed by these hosted terms.

## 1. Who processes data

The operator is Brandon Thery, sole proprietor in Sewell, New Jersey. This inventory lists the current hosted architecture. Some recipients act under their own terms rather than solely as our processors; BYOK providers may have a separate relationship with the credential owner. Listing a recipient is not a representation that its contract has been independently approved for every use.

## 2. Discord

Identity, OAuth, guild/channel/role information, explicit prompts and replies, interaction and delivery metadata; Discord operates the platform and its own retention and permissions.

## 3. OpenAI

Mandatory safety processing for all AI requests includes explicit prompts, instructions, selected context and generated output, using the operator's separate key. OpenAI-funded inference sends the selected OpenAI key to OpenAI and the relevant input/context. Model discovery sends the provider credential to list models. API content retention depends on account and endpoint controls; standard abuse monitoring may retain content for up to 30 days, with exceptions.

## 4. Anthropic

Claude-funded inference sends the Anthropic key, optional workspace identifier, prompt, instructions and selected context to Anthropic. Model discovery uses the credential. Anthropic's published standard API retention is generally up to 30 days with exceptions. Safety checks still use OpenAI.

## 5. k-ID / Kidentify Pte. Ltd.

Live age assurance, permissions, session/challenge claims, jurisdiction signals and verification removal. k-ID may process sensitive verification inputs and device/network information directly under its notices. Chromatic stores only coarse status and references, not submitted identity documents, dates of birth or face images.

## 6. Infrastructure

Vercel hosts the website, OAuth callbacks and server actions, including transient submitted credentials and verification requests. Supabase stores account and server settings, encrypted credentials and memory, hashed session records, eligibility references, assent and operational metadata. DigitalOcean hosts the bot runtime, which handles Discord requests, decrypts authorized credentials in memory and submits provider requests. Infrastructure vendors may have their own logs, backups, security and legal processing. GitHub hosts public source and CI; do not submit personal data or production keys to issues or source control. Fonts are downloaded from Fontshare at build time and served locally; visitors do not need to contact Fontshare for first-party fonts.

## 7. Questions and changes

Contact support@chromatic.bot for information, rights requests and changes to the list. Data may be processed in other countries by these service providers even though hosted inference is limited to the US. We will review applicable contracts and required protections before expanding service.

## Related policies and references

- [OpenAI API data controls](https://developers.openai.com/api/docs/guides/your-data)
- [OpenAI Usage Policies](https://openai.com/policies/usage-policies/)
- [Anthropic Commercial Terms](https://www.anthropic.com/legal/commercial-terms)
- [Anthropic privacy center](https://privacy.claude.com/)
- [k-ID Kai Terms](https://k-id.com/kai/terms-of-service)
- [k-ID Kai Privacy Policy](https://k-id.com/kai/privacy-policy)
- [Discord privacy policy](https://discord.com/privacy)
- [Vercel legal](https://vercel.com/legal)
- [Supabase legal](https://supabase.com/legal)
- [DigitalOcean legal](https://www.digitalocean.com/legal)
- [Fontshare](https://www.fontshare.com/)

[Terms of Service and acceptable use](terms.md) · [Privacy Notice](privacy.md) · [Acceptable Use and Safety Policy](acceptable-use.md)
