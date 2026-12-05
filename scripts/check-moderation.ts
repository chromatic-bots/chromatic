// Run from the bot container; uses the same estimated budget as runtime.
import {runSemanticEvaluation} from '../packages/moderation/semantic-eval.ts';
import {probeSafety} from '../packages/moderation/probe.ts';
import {safetyDiagnostic} from '../packages/moderation/diagnostics.ts';
import {budgetedSafetyTransport} from '../packages/moderation/budget.ts';
async function main(){
 try{
  const url=process.env.SUPABASE_URL,secret=process.env.SUPABASE_SECRET_KEY;
  if(!url||!/^https:\/\/[a-z0-9]+\.supabase\.co\/?$/.test(url)||!secret?.startsWith('sb_secret_'))throw Error('Database configuration unavailable');
  const transport=budgetedSafetyTransport(async bytes=>{
   const r=await fetch(new URL('/rest/v1/rpc/m612_charge_safety',url),{method:'POST',headers:{apikey:secret,'Content-Type':'application/json'},body:JSON.stringify({p_body_bytes:bytes}),redirect:'error',signal:AbortSignal.timeout(10000)});
   return r.ok&&(await r.json())===true;
  });
  const result=process.argv.includes('--semantic')?await runSemanticEvaluation(process.env.CHROMATIC_MODERATION_API_KEY,transport):await probeSafety(process.env.CHROMATIC_MODERATION_API_KEY,transport);
  console.log(JSON.stringify(result,null,2));if(!result.ok)process.exitCode=1;
 }catch(error){console.error(JSON.stringify({ok:false,diagnostic:safetyDiagnostic(error)}));process.exitCode=1;}
}
void main();
