import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync,readdirSync} from 'node:fs';
import {models,validModel,modelLabel,responsesOnly} from '../packages/providers/catalog.ts';
import {inferDirect,discoverModels} from '../packages/providers/direct.ts';
import {catalogSuggestions,modelChoices,modelChoiceGroups,extraCommands} from '../apps/bot/src/commands/catalog.ts';
test('reviewed model catalog and database validation contain identical entries',()=>{
 const file=readdirSync('supabase/migrations').find(p=>p.endsWith('_m612_model_catalog.sql'))!;
 const sql=readFileSync('supabase/migrations/'+file,'utf8');
 const entries=Object.entries(models).flatMap(([p,ms])=>ms.map(m=>p+':'+m));
 assert.equal(entries.length,46);assert.equal(new Set(entries).size,entries.length);
 const actual=[...sql.matchAll(/\('(?:openai|anthropic)','[^']+'\)/g)].map(x=>x[0].slice(2,-2).replace("','",':'));
 assert.deepEqual(actual,entries);
 for(const [p,ms] of Object.entries(models))for(const m of ms){assert.ok(validModel(p,m));assert.ok(sql.includes("'"+p+':'+m+"'"));}
 assert.equal(validModel('anthropic','claude-sonnet-4-5-20250929'),false);
 assert.match(modelLabel('gpt-4.1'),/deprecated/);assert.match(modelLabel('claude-mythos-5-2'),/restricted/);
});
test('Discord models remain discoverable beyond the 25-choice limit',()=>{
 assert.equal(modelChoices.length,46);assert.deepEqual(modelChoiceGroups.flat(),modelChoices);
 assert.ok(modelChoiceGroups.every(g=>g.length<=25));assert.ok(modelChoiceGroups.length<=4);
 assert.equal(catalogSuggestions('haiku-5-5')[0].value,'anthropic:claude-haiku-5-5');
 assert.equal(catalogSuggestions('').length,25);assert.doesNotThrow(extraCommands);
});
test('Haiku 5.5 and Responses-only models dispatch to exact provider with bounded tokens',async()=>{
 const orig=globalThis.fetch;const seen:string[]=[];
 globalThis.fetch=async(input,init)=>{const url=String(input);seen.push(url);assert.equal(init?.redirect,'error');
 const b=JSON.parse(String(init?.body));assert.equal(b.model,url.includes('anthropic')?'claude-haiku-5-5':b.model);
 if(url.includes('anthropic')){assert.equal(b.max_tokens,100);return Response.json({content:[{type:'text',text:'Tokyo'}],usage:{input_tokens:5,output_tokens:2}});}
 assert.equal(url,'https://api.openai.com/v1/responses');assert.ok(responsesOnly(b.model));assert.equal(b.max_output_tokens,100);assert.equal(b.store,false);assert.equal(b.background,undefined);
 return Response.json({status:'completed',output:[{type:'reasoning'},{type:'message',role:'assistant',content:[{type:'output_text',text:'Tokyo'}]}],usage:{input_tokens:5,output_tokens:2}});
 };
 try{
  assert.equal((await inferDirect('anthropic',{apiKey:'fake-test-key'},'claude-haiku-5-5','hi','safe',100)).answer,'Tokyo');
  for(const m of models.openai.filter(responsesOnly))assert.equal((await inferDirect('openai',{apiKey:'sk-fake-test-key'},m,'hi','safe',100)).answer,'Tokyo');
  assert.equal(seen.length,6);
 }finally{globalThis.fetch=orig;}
});
test('key discovery includes Haiku 5.5 but not non-text or retired models',async()=>{
 const orig=globalThis.fetch;globalThis.fetch=async()=>Response.json({data:[{id:'claude-haiku-5-5'},{id:'claude-sonnet-4-5-20250929'},{id:'unknown'}]});
 try{assert.deepEqual(await discoverModels('anthropic',{apiKey:'fake-test-key'}),['claude-haiku-5-5']);}finally{globalThis.fetch=orig;}
});
