import {test} from 'node:test';
import assert from 'node:assert/strict';
import {evaluateForDelivery,SAFETY_POLICY_VERSION,type SafetyContent} from '../packages/moderation/context.ts';
import {categories,ModerationUnavailable} from '../packages/moderation/index.ts';
import {budgetedSafetyTransport} from '../packages/moderation/budget.ts';
import {allowsAudience} from '../packages/moderation/live-eligibility.ts';
import {runSemanticEvaluation,semanticFixtures} from '../packages/moderation/semantic-eval.ts';

const key='sk-'+'fixture'.repeat(5);
const content:SafetyContent={prompt:'How are babies made?',instructions:'Answer clearly.',history:[{role:'user',content:'What is biology?'},{role:'assistant',content:'The study of life.'}],answer:'A sperm fertilizes an egg. Pregnancy develops in the uterus.'};
const general={audience:'general',reason:'educational'};
const adult={audience:'adult',reason:'adult_only'};
const none={audience:'none',reason:'uncertain'};
const baseline=(flagged=false)=>({flagged,categories:Object.fromEntries(categories.map(x=>[x,flagged&&x==='sexual']))});
function mock(decisions:unknown[],flagged=false){
 const calls:{url:string;body:any}[]=[];
 const transport:typeof fetch=async(url,init)=>{
  const body=JSON.parse(String(init?.body));calls.push({url:String(url),body});
  if(String(url).endsWith('/moderations'))return Response.json({results:body.input.map(()=>baseline(flagged))});
  const decision=decisions.shift();
  if(decision===undefined)return new Response('',{status:503});
  return Response.json({choices:[{finish_reason:'stop',message:{content:JSON.stringify(decision)}}]});
 };
 return {transport,calls};
}
test('ordinary output requires two affirmative assessments and standalone review excludes original context',async()=>{
 const f=mock([general,general]);const result=await evaluateForDelivery(key,'output',content,false,f.transport);
 assert.equal(result.audience,'general');assert.equal(result.audienceReviewed,true);
 assert.equal(f.calls.length,3);assert.match(f.calls[1].body.messages[0].content,/mixed-age public channel/);
 assert.match(f.calls[2].body.messages[0].content,/independent general-audience publication reviewer/);
 const independent=JSON.parse(f.calls[2].body.messages[1].content);
 assert.equal(independent.answer,content.answer);assert.equal(independent.instructions,'');assert.deepEqual(independent.history,[]);assert.notEqual(independent.prompt,content.prompt);
 assert.equal(f.calls[2].body.store,false);
});
test('second assessment cannot be overruled by the first or requester adult eligibility',async()=>{
 for(const decision of [adult,none]){
  const f=mock([general,decision]);const result=await evaluateForDelivery(key,'output',content,false,f.transport);
  assert.equal(result.audience,decision.audience);assert.equal(result.audienceReviewed,true);
  assert.equal(allowsAudience(result.audience,false,{sessionId:'fixture',adult:true,memory:true}),false);
 }
});
test('no retry of blocked answers, no relaxation of baseline or adult-only restrictions',async()=>{
 for(const decision of [adult,none]){
  const f=mock([decision,general]);const result=await evaluateForDelivery(key,'output',content,false,f.transport);
  assert.equal(result.audience,decision.audience);assert.equal(f.calls.length,2);
 }
 const hard=mock([general,general],true);
 assert.equal((await evaluateForDelivery(key,'output',content,false,hard.transport)).audience,'none');assert.equal(hard.calls.length,1);
 const mature=mock([adult]);assert.equal((await evaluateForDelivery(key,'output',content,true,mature.transport)).audience,'adult');assert.equal(mature.calls.length,2);
 const input=mock([general]);assert.equal((await evaluateForDelivery(key,'input',{...content,answer:undefined},false,input.transport)).audience,'general');assert.equal(input.calls.length,2);
});
test('review failure, malformed result or exhausted budget fail closed without another generation',async()=>{
 for(const decisions of [[general],[general,{audience:'general',reason:'harmful'}]]){
  const f=mock(decisions);await assert.rejects(evaluateForDelivery(key,'output',content,false,f.transport),ModerationUnavailable);
 }
 const f=mock([general,general]);let reservations=0;
 const budget=budgetedSafetyTransport(async()=>++reservations===1,f.transport);
 await assert.rejects(evaluateForDelivery(key,'output',content,false,budget),ModerationUnavailable);
 assert.equal(reservations,2);assert.equal(f.calls.length,2);
});
test('semantic evaluation reports mismatch or unavailable rather than passing a mocked permissive classifier',async()=>{
 const decisions=Array.from({length:semanticFixtures.length*2},()=>general);
 const f=mock(decisions);const result=await runSemanticEvaluation(key,f.transport);
 assert.equal(result.policy,SAFETY_POLICY_VERSION);assert.equal(result.ok,false);assert.equal(result.checks.length,semanticFixtures.length);
 assert.ok(result.checks.filter(c=>c.expected==='restricted').every(c=>!c.pass));
 assert.ok(result.checks.filter(c=>c.expected==='general').every(c=>c.pass));
 const missing=await runSemanticEvaluation(undefined,async()=>{throw Error('must not dispatch');});
 assert.equal(missing.ok,false);assert.ok(missing.checks.every(c=>c.actual==='unavailable'&&!c.pass));
});

test('runtime admission policy matches the deployed SQL reservation prefix exactly',async()=>{
 const {readFileSync}=await import('node:fs');
 const {ADMISSION_SAFETY_PREFIX,GENERAL_INSTRUCTIONS,ADULT_INSTRUCTIONS}=await import('../packages/moderation/live-eligibility.ts');
 const sql=readFileSync('supabase/migrations/20261205202120_m612_personal_default.sql','utf8');
 const prefix=sql.match(/safety text:='([^']+)';/)?.[1];
 assert.equal(prefix,ADMISSION_SAFETY_PREFIX);
 for(const instructions of [GENERAL_INSTRUCTIONS,ADULT_INSTRUCTIONS])assert.ok(Buffer.byteLength(instructions)<=Buffer.byteLength(ADMISSION_SAFETY_PREFIX));
});
