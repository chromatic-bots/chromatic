import type {registrationPlan} from '../../../packages/config/runtime.ts';
type Plan=ReturnType<typeof registrationPlan>;
type Command={contexts?:unknown;integration_types?:unknown;name:string};
export async function registerCommands<T extends Command>(plan:Plan,commands:readonly T[],put:(guild:string|null,body:readonly object[])=>Promise<unknown>){
 const local=commands.map(({contexts,integration_types,...definition})=>definition);
 if(plan.global){
  await put(null,commands.map(command=>({...command,contexts:[0],integration_types:[0]})));
  for(const guild of plan.clearGuilds)await put(guild,[]);
 }else{
  for(const guild of plan.registerGuilds)await put(guild,local);
  await put(null,[]);
  for(const guild of plan.clearGuilds)await put(guild,[]);
 }
}
