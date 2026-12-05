// Reviewed 2026-12-05 against provider model and lifecycle documentation.
export const models={"openai":["gpt-6.2-astra","gpt-6.2-sol","gpt-6-astra","gpt-6.1-sol","gpt-6.1-terra","gpt-6-luna","gpt-6-sol","gpt-5.6-sol","gpt-5.6-terra","gpt-5.6-luna","gpt-5.5","gpt-5.5-pro","gpt-5.4","gpt-5.4-pro","gpt-5.4-mini","gpt-5.4-nano","gpt-5.2","gpt-5.2-pro","gpt-5.1","gpt-5","gpt-5-mini","gpt-5-nano","gpt-5-pro","gpt-4.1","gpt-4.1-mini","gpt-4o","gpt-4o-mini","o3","o3-pro"],"anthropic":["claude-haiku-5-5","claude-sonnet-5-5","claude-opus-5-5","claude-fable-5-2","claude-mythos-5-2","claude-fable-5-1","claude-mythos-5-1","claude-fable-5","claude-mythos-5","claude-opus-5","claude-opus-4-8","claude-opus-4-7","claude-opus-4-6","claude-opus-4-5-20251101","claude-sonnet-5","claude-sonnet-4-6","claude-haiku-4-5-20251001"]} as const;
export const announcedShutdown:Readonly<Record<string,string>>={"gpt-5":"2026-12-11","gpt-5-mini":"2026-12-11","gpt-5-nano":"2026-12-11","gpt-5-pro":"2026-12-11","o3":"2026-12-11","o3-pro":"2026-12-11","gpt-4.1":"2027-01-14","gpt-4.1-mini":"2027-01-14","gpt-4o":"2027-01-14","gpt-4o-mini":"2027-01-14","gpt-5.1":"2027-04-01","gpt-5.4-nano":"2027-04-01","claude-opus-4-5-20251101":"2027-01-22"};
export function modelLabel(model:string):string{return announcedShutdown[model]?model+' (deprecated)':model.startsWith('claude-mythos-')?model+' (restricted access)':model;}
export function responsesOnly(model:string):boolean{return ['gpt-5.5-pro','gpt-5.4-pro','gpt-5.2-pro','gpt-5-pro','o3-pro'].includes(model);}
export type ProviderId=keyof typeof models;
export const providerNames:Record<ProviderId,string>={openai:'OpenAI',anthropic:'Anthropic Claude'};
export const providers=Object.keys(models) as ProviderId[];
export function isProvider(p:unknown):p is ProviderId{return typeof p==='string'&&Object.hasOwn(models,p);}
export function validModel(p:unknown,m:unknown):boolean{return isProvider(p)&&typeof m==='string'&&(models[p] as readonly string[]).includes(m);}
export type ProviderCredential={apiKey:string;workspaceId?:string};
export function validateCredential(p:ProviderId,c:ProviderCredential):ProviderCredential{
 if(!isProvider(p))throw new Error('Unsupported provider');
 if(typeof c.apiKey!=='string'||! /^[\x21-\x7e]{10,500}$/.test(c.apiKey))throw new Error('Invalid API key');
 if(p==='openai'&&!c.apiKey.startsWith('sk-'))throw new Error('Invalid OpenAI key');
 if(c.workspaceId&&(p!=='anthropic'||!/^wrkspc_[A-Za-z0-9_-]{1,120}$/.test(c.workspaceId)))throw new Error('Invalid workspace ID');
 return {apiKey:c.apiKey,...(c.workspaceId?{workspaceId:c.workspaceId}:{})};
}
