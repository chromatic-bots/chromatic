export type RuntimeMode='preview'|'beta'|'public';
export function parseMode(value:string|undefined):RuntimeMode{if(value===undefined||value==='preview')return 'preview';if(value==='beta'||value==='public')return value;throw new Error('Invalid runtime mode');}
export function modeAllows(mode:RuntimeMode,guild:string,user:string,testGuild:string,tester:string,betaGuilds:string[]):boolean{return mode==='public'||(mode==='beta'?betaGuilds.includes(guild):guild===testGuild&&user===tester);}

// Public release approval is intentionally separate from mode.
export function publicApproved(env:NodeJS.ProcessEnv=process.env):boolean{
 return env.CHROMATIC_MODE==='public'&&env.CHROMATIC_PUBLIC_APPROVED==='true'&&env.CHROMATIC_COMPLIANCE_APPROVED==='true';
}
export function runtimeMode(env:NodeJS.ProcessEnv=process.env):RuntimeMode{
 const mode=parseMode(env.CHROMATIC_MODE);
 if(mode==='public'&&!publicApproved(env))throw Error('Public release requires explicit operator and compliance approval');
 return mode;
}
export function prefixAllowed(mode:RuntimeMode,value:string|undefined):boolean{
 if(value!==undefined&&value!=='true'&&value!=='false'&&value!=='')throw Error('Invalid prefix setting');
 return value==='true'||(mode==='preview'&&value!=='false');
}
export function registrationPlan(mode:RuntimeMode,testGuild:string,betaGuilds:string[]){
 const valid=(id:string)=>/^\d{1,20}$/.test(id);
 const known=[...new Set([testGuild,...betaGuilds].filter(valid))];
 if(mode==='preview'&&!valid(testGuild)||mode==='beta'&&(!betaGuilds.length||betaGuilds.some(id=>!valid(id))))throw Error('Invalid restricted registration configuration');
 const selected=mode==='preview'?[testGuild]:mode==='beta'?[...new Set(betaGuilds)]:[];
 return mode==='public'?{global:true,registerGuilds:[],clearGuilds:known}:{global:false,registerGuilds:selected,clearGuilds:known.filter(id=>!selected.includes(id))};
}
export function dashboardPublic(env:NodeJS.ProcessEnv=process.env):boolean{
 return publicApproved(env)&&env.VERCEL_ENV!=='preview'&&env.VERCEL_ENV!=='development'&&env.DASHBOARD_URL==='https://chromatic.bot'&&env.KID_LIVE_ENABLED==='true'&&env.KID_LIVE_ACCESS==='all'&&env.KID_LIVE_API==='https://kai-api.k-id.com/api/v1'&&env.NEXT_PUBLIC_KID_LIVE_BASE_URL==='https://kai-api.k-id.com/fapi/v1'&&!!env.KID_LIVE_SECRET_KEY?.startsWith('kgs_live_')&&!!env.NEXT_PUBLIC_KID_LIVE_PUBLISHABLE_KEY?.startsWith('kgp_live_');
}
export function releaseLabel(env:NodeJS.ProcessEnv=process.env):string{
 return dashboardPublic(env)?'Public release':env.CHROMATIC_MODE==='beta'?'Beta release':'Release preview';
}
