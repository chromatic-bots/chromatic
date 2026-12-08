import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {policies,policyMarkdown,policyNotice} from '../apps/dashboard/lib/policies.ts';

test('public policy content and repository documents stay identical',()=>{
 for(const kind of ['terms','privacy','acceptable-use','subprocessors'] as const){
  assert.equal(readFileSync('docs/'+kind+'.md','utf8'),policyMarkdown(kind));
  const policy=policies[kind];
  assert.equal(new Set(policy.sections.map(s=>s.id)).size,policy.sections.length);
  for(const s of policy.sections){assert.match(s.id,/^[a-z][a-z0-9-]*$/);assert.ok(s.paragraphs.length);}
  for(const l of policy.links)assert.equal(new URL(l.href).protocol,'https:');
 }
});
test('hosted terms preserve payer, charges, rights and unresolved launch gates',()=>{
 const content=policyMarkdown('terms');
 for(const fragment of ['Personal funding','Server funding','Failed, partial, cancelled or repeated requests','not invoices','AGPL-3.0-only','mandatory consumer protections','support@chromatic.bot','does not guarantee inference access'])assert.ok(content.includes(fragment),fragment);
 assert.match(policyNotice,/public availability is subject to provider authorization/i);
});
test('privacy explains optional memory, external processing and deletion limits',()=>{
 const content=policyMarkdown('privacy');
 for(const fragment of ['24 hours','30 days','five recent exchanges','support@chromatic.bot','does not delete Discord messages','encrypted at rest','member opts in'])assert.ok(content.toLowerCase().includes(fragment.toLowerCase()),fragment);
});

test('policy source and security references use the organization repository',()=>{
 const base='https://github.com/chromatic-bots/chromatic/blob/main/';
 assert.ok(policies.terms.links.some(l=>l.href===base+'LICENSE'));
 for(const kind of ['terms','privacy'] as const)assert.ok(policies[kind].links.some(l=>l.href===base+'SECURITY.md'));
});

test('retired provider is absent from public policies',()=>{for(const kind of ['terms','privacy','acceptable-use','subprocessors'] as const)assert.doesNotMatch(policyMarkdown(kind),/gemini/i);});

 test('policies include accurate operator, key handling, consent and jurisdiction disclosures',()=>{assert.match(policyMarkdown('terms'),/Brandon Thery/);assert.match(policyMarkdown('terms'),/United States/);assert.match(policyMarkdown('privacy'),/AES-256-GCM/);assert.match(policyMarkdown('privacy'),/not end-to-end encryption/);assert.match(policyMarkdown('subprocessors'),/DigitalOcean/);assert.match(policyMarkdown('acceptable-use'),/mixed-age/);});

test('Azure hosting disclosure distinguishes current and former hosts without changing assent',()=>{
 for(const kind of ['privacy','subprocessors'] as const){
  const content=policyMarkdown(kind);
  assert.match(content,/Last revised: December 7, 2026/);
  for(const fragment of ['Microsoft Azure App Service','Vercel was the previous website host','DNS propagation or rollback','Discord OAuth','provider credentials','Microsoft Products and Services Data Protection Addendum'])assert.ok(content.includes(fragment),fragment);
  assert.doesNotMatch(content,/Vercel hosts the website/);
 }
 assert.match(policyMarkdown('terms'),/Last revised: December 5, 2026/);
 assert.match(policyNotice,/2026-12-05-v1/);
});
