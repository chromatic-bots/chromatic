import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {catalogSuggestions} from '../apps/bot/src/commands/catalog.ts';

test('personal model autocomplete filters available credential models before Discord truncation',()=>{
 const allowed=new Set(['openai:gpt-4.1','anthropic:claude-haiku-5-5']);
 assert.deepEqual(new Set(catalogSuggestions('',allowed).map(x=>x.value)),allowed);
 assert.deepEqual(catalogSuggestions('haiku',allowed).map(x=>x.value),['anthropic:claude-haiku-5-5']);
 assert.deepEqual(catalogSuggestions('',new Set()),[]);
});
test('provider cards expose persisted selections and exclusive default without serializing credential data',()=>{
 const page=readFileSync('apps/dashboard/app/dashboard/page.tsx','utf8');
 const controls=readFileSync('apps/dashboard/app/provider-controls.tsx','utf8');
 assert.match(page,/select:'provider,available_models,models_checked_at,selected_model'/);
 assert.match(controls,/role="switch" aria-checked=\{!!isDefault\}/);
 assert.match(controls,/metadata\?\.selected_model/);
 assert.doesNotMatch(controls,/function PersonalModelPreference/);
});
