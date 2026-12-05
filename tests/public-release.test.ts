import assert from 'node:assert/strict';
import {test} from 'node:test';
import {runtimeMode,modeAllows,prefixAllowed,registrationPlan,dashboardPublic,releaseLabel} from '../packages/config/runtime.ts';
import {registerCommands} from '../apps/bot/src/command-registration.ts';
import {kidLiveTester} from '../apps/dashboard/lib/kid.ts';

test('public mode needs independent approval and restricted modes remain restricted',()=>{
 assert.equal(runtimeMode({}),'preview');
 assert.equal(runtimeMode({CHROMATIC_MODE:'beta'}),'beta');
 for(const flag of [undefined,'false','TRUE','1'])assert.throws(()=>runtimeMode({CHROMATIC_MODE:'public',CHROMATIC_PUBLIC_APPROVED:flag}));
 assert.equal(runtimeMode({CHROMATIC_MODE:'public',CHROMATIC_PUBLIC_APPROVED:'true',CHROMATIC_COMPLIANCE_APPROVED:'true'}),'public');
 assert.throws(()=>runtimeMode({CHROMATIC_MODE:'unknown'}));
 assert.equal(modeAllows('preview','1','2','1','2',['3']),true);
 assert.equal(modeAllows('preview','1','4','1','2',['3']),false);
 assert.equal(modeAllows('beta','3','4','1','2',['3']),true);
 assert.equal(modeAllows('beta','1','2','1','2',['3']),false);
 assert.equal(modeAllows('public','4','5','1','2',['3']),true);
 assert.equal(prefixAllowed('public',undefined),false);
 assert.equal(prefixAllowed('beta',undefined),false);
 assert.equal(prefixAllowed('preview',undefined),true);
 assert.equal(prefixAllowed('public','false'),false);
 assert.throws(()=>prefixAllowed('public','yes'));
});
test('registration switches between guild and global without duplicate known commands',async()=>{
 const commands=[{name:'ask-adult',nsfw:true,contexts:[0]},{name:'setup',default_member_permissions:'32',contexts:[0]}];
 const calls:{guild:string|null;body:readonly object[]}[]=[];
 const put=async(guild:string|null,body:readonly object[])=>{calls.push({guild,body});};
 await registerCommands(registrationPlan('public','1',['1','3']),commands,put);
 assert.deepEqual(calls.map(c=>[c.guild,c.body.length]),[[null,2],['1',0],['3',0]]);
 assert.deepEqual(calls[0].body[0],{name:'ask-adult',nsfw:true,contexts:[0],integration_types:[0]});
 assert.equal((calls[0].body[1] as {default_member_permissions:string}).default_member_permissions,'32');
 calls.length=0;
 await registerCommands(registrationPlan('beta','1',['3','3']),commands,put);
 assert.deepEqual(calls.map(c=>[c.guild,c.body.length]),[['3',2],[null,0],['1',0]]);
 assert.deepEqual(calls[0].body[0],{name:'ask-adult',nsfw:true});
 assert.throws(()=>registrationPlan('beta','1',[]));
 assert.throws(()=>registrationPlan('preview','x',[]));
});
test('public live verification is canonical, explicitly approved, never preview and live credentials only',()=>{
 const env={CHROMATIC_MODE:'public',CHROMATIC_PUBLIC_APPROVED:'true',CHROMATIC_COMPLIANCE_APPROVED:'true',VERCEL_ENV:'production',DASHBOARD_URL:'https://chromatic.bot',KID_LIVE_ENABLED:'true',KID_LIVE_ACCESS:'all',KID_LIVE_API:'https://kai-api.k-id.com/api/v1',NEXT_PUBLIC_KID_LIVE_BASE_URL:'https://kai-api.k-id.com/fapi/v1',KID_LIVE_SECRET_KEY:'kgs_live_fixture',NEXT_PUBLIC_KID_LIVE_PUBLISHABLE_KEY:'kgp_live_fixture'};
 assert.equal(dashboardPublic(env),true);assert.equal(kidLiveTester('123',env),true);assert.equal(releaseLabel(env),'Public release');
 for(const override of [{CHROMATIC_MODE:'beta'},{CHROMATIC_PUBLIC_APPROVED:'false'},{CHROMATIC_COMPLIANCE_APPROVED:'false'},{VERCEL_ENV:'preview'},{DASHBOARD_URL:'https://example.com'},{KID_LIVE_ACCESS:'pilot'},{KID_LIVE_ENABLED:'false'},{KID_LIVE_SECRET_KEY:'kgs_test_fixture'}]){
  const staged={...env,...override};assert.equal(dashboardPublic(staged),false);assert.equal(kidLiveTester('123',staged),false);
 }
 assert.equal(kidLiveTester('123',{...env,CHROMATIC_MODE:'beta',KID_LIVE_ACCESS:'pilot',KID_LIVE_USER_IDS:'123'}),true);
 assert.equal(kidLiveTester('not-an-id',env),false);
});
test('registration fails rather than silently ignoring failed global or selected guild writes',async()=>{
 const fail=async()=>{throw Error('registration failure');};
 await assert.rejects(registerCommands(registrationPlan('public','1',['3']),[{name:'ask'}],fail));
 await assert.rejects(registerCommands(registrationPlan('beta','1',['3']),[{name:'ask'}],fail));
});
