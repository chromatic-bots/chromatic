import assert from 'node:assert/strict';
import {test} from 'node:test';
import {budgetedSafetyTransport,attemptLimiter} from '../packages/moderation/budget.ts';
import {safetyDiagnostic} from '../packages/moderation/diagnostics.ts';
import {accessFor} from '../packages/moderation/live-eligibility.ts';
import {sessionEligibility} from '../packages/moderation/age.ts';
import {seal,open} from '../packages/encryption/index.ts';
test('paid safety transport reserves before dispatch, fails closed and does not debit free baseline',async()=>{
 let reserved=0,dispatched=0;const transport:typeof fetch=async()=>{dispatched++;return new Response('ok');};
 const wrapped=budgetedSafetyTransport(async bytes=>{reserved+=bytes;return reserved<10;},transport);
 await wrapped('https://api.openai.com/v1/moderations');assert.equal(reserved,0);
 await wrapped('https://api.openai.com/v1/chat/completions',{body:'abc'});assert.equal(reserved,3);
 await assert.rejects(wrapped('https://api.openai.com/v1/chat/completions',{body:'1234567'}),e=>safetyDiagnostic(e).failure==='budget_exhausted');
 assert.equal(dispatched,2);
 await assert.rejects(budgetedSafetyTransport(async()=>{throw Error('private');},transport)('https://api.openai.com/v1/chat/completions',{body:'x'}),e=>safetyDiagnostic(e).failure==='budget_unavailable');
 assert.equal(dispatched,2);
});
test('preflight attempt limiter bounds global and per-user load, then expires',()=>{
 const allow=attemptLimiter(3,2,1000);
 assert.equal(allow('a',1),true);assert.equal(allow('a',2),true);assert.equal(allow('a',3),false);assert.equal(allow('b',3),true);assert.equal(allow('c',4),false);assert.equal(allow('a',1003),true);
});
test('hosted age gate denies unlinked, minor, revoked and deleted sessions',()=>{
 const row={state:'ready',session_id:'fixture',challenge_id:null};
 const permissions=[{name:'ai-chat',enabled:true,managedBy:'GUARDIAN'}];
 const minor=sessionEligibility({status:'ACTIVE',permissions},'live');
 assert.equal(minor.chat,true);
 assert.throws(()=>accessFor(row,minor,false,true));
 assert.throws(()=>accessFor(null,null,false,true));
 assert.throws(()=>accessFor({...row,state:'deleting'},null,false,true));
 const adult=sessionEligibility({status:'ACTIVE',ageStatus:'LEGAL_ADULT',ageCategory:'adult',ageVerification:{platformName:'k-id',verifiedAge:21},permissions},'live');
 assert.equal(accessFor(row,adult,false,true).adult,true);
 assert.throws(()=>accessFor(row,{...adult,chat:false},false,true));
});
test('encrypted credentials cannot be opened across user, guild or provider scope',()=>{
 const key=Buffer.alloc(32,7),envelope=seal('synthetic fixture',key,'user:123');
 assert.equal(open(envelope,key,'user:123'),'synthetic fixture');
 for(const scope of ['guild:123','user:456','user:123:anthropic:v1'])assert.throws(()=>open(envelope,key,scope));
 assert.throws(()=>open(envelope,Buffer.alloc(32,8),'user:123'));
});
