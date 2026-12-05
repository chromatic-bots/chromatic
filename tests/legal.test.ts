import assert from 'node:assert/strict';
import {test} from 'node:test';
import {currentAssent,LEGAL_VERSION,usJurisdiction} from '../packages/config/legal.ts';
import {runtimeMode} from '../packages/config/runtime.ts';
import {sessionEligibility} from '../packages/moderation/age.ts';
test('current version and explicit US declaration are required',()=>{assert.equal(currentAssent({legal_version:LEGAL_VERSION,us_declared:true,policy_version:'2026-12-03-v1'}),true);for(const row of [undefined,{policy_version:'2026-12-03-v1'},{legal_version:'old',us_declared:true,policy_version:'2026-12-03-v1'},{legal_version:LEGAL_VERSION,us_declared:false,policy_version:'2026-12-03-v1'}])assert.equal(currentAssent(row),false);});
test('jurisdiction is derived from session signal and unknown or non-US denies public eligibility',()=>{for(const region of ['US','US-NJ','US-DC','US-AK','US-HI'])assert.equal(usJurisdiction(region),true);for(const region of [undefined,null,'US-XX','CA','GB','US-PR','US-NJ-extra','us'])assert.equal(usJurisdiction(region),false);assert.equal(sessionEligibility({jurisdiction:'US-NJ'},'live').usJurisdiction,true);assert.equal(sessionEligibility({jurisdiction:'CA'},'live').usJurisdiction,false);assert.throws(()=>runtimeMode({CHROMATIC_MODE:'public',CHROMATIC_PUBLIC_APPROVED:'true'}));});
