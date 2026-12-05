import {ModerationUnavailable} from './diagnostics.ts';
// Only the paid context endpoint consumes the aggregate estimated allowance.
// Every dispatch, including retries at the caller and diagnostic probes, must reserve first.
export function budgetedSafetyTransport(reserve:(bytes:number)=>Promise<boolean>,transport:typeof fetch=fetch):typeof fetch{
 return async(input,init)=>{
  if(input==='https://api.openai.com/v1/moderations')return transport(input,init);
  if(input!=='https://api.openai.com/v1/chat/completions'||typeof init?.body!=='string')throw new ModerationUnavailable('context','invalid_input');
  const bytes=Buffer.byteLength(init.body,'utf8');
  if(bytes<1||bytes>100000)throw new ModerationUnavailable('context','invalid_input');
  let allowed=false;
  try{allowed=await reserve(bytes);}catch{throw new ModerationUnavailable('context','budget_unavailable');}
  if(allowed!==true)throw new ModerationUnavailable('context','budget_exhausted');
  return transport(input,init);
 };
}
// Bounded process-local admission guard before paid/remote eligibility checks.
export function attemptLimiter(globalLimit=120,userLimit=12,windowMs=60000){
 let entries:{user:string;at:number}[]=[];
 return (user:string,now=Date.now())=>{
  entries=entries.filter(e=>e.at>now-windowMs);
  if(entries.length>=globalLimit||entries.filter(e=>e.user===user).length>=userLimit)return false;
  entries.push({user,at:now});return true;
 };
}
