'use client';
import {useActionState,useEffect,useRef,useState,useTransition,type FormEvent} from 'react';
import {providerAction,deleteAccount,saveServerSettings,savePersonalPreference,clearGuildMemory,clearGuildInstructions} from './actions';
import {models,providerNames,providers,validModel,modelLabel,type ProviderId} from '../../../packages/providers/catalog';
import {Info,FieldTitle} from './settings-guidance';
import {settingsConflict} from '../lib/settings-validation';
const initial={ok:false,message:''};
export type ProviderMetadata={provider:string;available_models:string[]|null;models_checked_at:string|null;selected_model:string|null};
function ProviderRow({p,metadata,guild,preferred}:{p:ProviderId;metadata?:ProviderMetadata;guild?:string;preferred?:string|null}){
 const [state,action,pending]=useActionState(providerAction,initial);
 const configured=!!metadata;
 const available=(metadata?.available_models??[]).filter(m=>validModel(p,m));
 const selected=metadata?.selected_model??null;
 const isDefault=!guild&&preferred?.split(':')[0]===p;
 const selectable=selected!==null&&available.includes(selected);
 const modelText=selected?modelLabel(selected):'No model selected';
 const unavailable=!!selected&&metadata?.available_models!=null&&!selectable;
 return <details className="provider-card"><summary className="usage-row-heading provider-summary"><span className="provider-summary-name"><strong>{providerNames[p]}</strong>{configured&&<small>{guild?(metadata.models_checked_at?available.length+' models discovered':'Models not checked'):modelText}</small>}</span><span className="provider-summary-status"><span className="key-status"><span className={'status-dot '+(configured?'configured':'')}/>{configured?'Configured':'Not configured'}</span>{isDefault&&<span className="provider-default-badge">Default</span>}</span></summary>
 {configured&&<div className="provider-model-settings">
  {!guild&&<><form action={action} className="stack-form"><input type="hidden" name="provider" value={p}/><input type="hidden" name="mode" value="select-model"/><label className="field">Selected model<select name="selected_model" key={selected??'unset'} defaultValue={selected??''} required disabled={pending||!available.length}><option value="" disabled>Select a model</option>{selected&&!selectable&&<option value={selected} disabled>{modelLabel(selected)} (not confirmed available)</option>}{available.map(m=><option key={m} value={m}>{modelLabel(m)}</option>)}</select></label><button className="secondary" disabled={pending||!available.length}>Save model</button></form>
  <form action={action} className="provider-default-row"><input type="hidden" name="provider" value={p}/><span>Default for personal funding<small>Only one provider can be the default.</small></span><button type="submit" className="secondary provider-default-toggle" name="mode" value={isDefault?'clear-default':'set-default'} role="switch" aria-checked={!!isDefault} aria-label={'Default for personal funding: '+providerNames[p]} disabled={pending||(!isDefault&&!selectable)}><span className="switch-track" aria-hidden="true"/><span>{isDefault?'On':'Off'}</span></button></form>
  {unavailable&&<p className="small-note" role="status">Saved model was not returned by the latest discovery. Choose another model or check the provider account; no automatic model switch occurs.</p>}</>}
  <p className="small-note">{metadata.models_checked_at?'Model availability last checked '+metadata.models_checked_at.slice(0,10)+' UTC.':'Model availability has not been checked. Use Check models.'} Discovery is not a guarantee of live inference access.</p>
  {metadata.models_checked_at&&<details className="provider-availability"><summary>{available.length} available supported models</summary>{available.length?<ul className="provider-models">{available.map(m=><li key={m}>{modelLabel(m)}</li>)}</ul>:<p className="small-note">No supported models returned.</p>}</details>}
 </div>}
 <form action={action} className="stack-form">{guild&&<input type="hidden" name="guild" value={guild}/>}<input type="hidden" name="provider" value={p}/><input type="hidden" name="mode" value="save"/>
 <label className="field">API key<input name="key" type="password" required autoComplete="off" maxLength={500} placeholder={configured?'Enter replacement key':'Enter API key'}/></label>{p==='anthropic'&&<label className="field">Workspace ID (if required)<input name="workspace" maxLength={128} placeholder="wrkspc_…"/></label>}<button disabled={pending}>{configured?'Verify & replace':'Verify & save'}</button></form>
 {configured&&<form action={action} onSubmit={e=>{const submitter=(e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement|null;if(submitter?.value==='delete'&&!window.confirm('Delete this provider credential?'+(isDefault?' Your personal default will be cleared and server defaults will apply.':'')))e.preventDefault();}}>{guild&&<input type="hidden" name="guild" value={guild}/>}<input type="hidden" name="provider" value={p}/><button className="secondary" name="mode" value="discover" disabled={pending}>Check models</button><button className="danger" name="mode" value="delete" disabled={pending}>Delete</button></form>}
 {isDefault&&!configured&&<form action={action}><input type="hidden" name="provider" value={p}/><p className="small-note">The saved default has no configured credential.</p><button className="secondary" name="mode" value="clear-default" disabled={pending}>Clear default</button></form>}
 {state.message&&<p role={state.ok?'status':'alert'}>{state.message}</p>}</details>;
}
export default function ProviderControls({credentials,guild,preferred}:{credentials:ProviderMetadata[];guild?:string;preferred?:string|null}){return <div className="providers-list">{providers.map(p=><ProviderRow key={p} p={p} metadata={credentials.find(k=>k.provider===p)} guild={guild} preferred={preferred}/>)}</div>;}
export function ModelControls({provider,model,allowed}:{provider:string;model:string|null;allowed:string[]}){
 return <><div className="field full"><FieldTitle id="default-model" label="Default model" text="Default for server-funded requests, personal requests without a saved model preference, or explicit Server default selections."/><select id="default-model" key={provider+':'+(model??'gpt-4o-mini')} form="server-settings" name="model" defaultValue={validModel(provider,model)?provider+':'+model:'openai:gpt-4o-mini'}>{providers.map(p=><optgroup key={p} label={providerNames[p]}>{models[p].map(m=><option key={m} value={p+':'+m}>{modelLabel(m)}</option>)}</optgroup>)}</select></div><div className="full"><div className="setting-section-heading"><h3 className="subheading">Optional member model choices</h3><Info label="Optional member model choices" text="Additional supported models members can select in /ask. The selected payer must have a compatible provider credential; provider access is still checked when used."/></div><p className="small-note">Members may select these via /ask. Their selected funding source must have a matching key. Deprecated models remain available until provider retirement; restricted models require approved provider access. Expensive reasoning models may exceed the current response or time limit.</p><div className="channel-list">{providers.flatMap(p=>models[p].map(m=><label className="channel-option" key={p+':'+m}><input key={String(allowed.includes(p+':'+m))} form="server-settings" type="checkbox" name="allowed_model" value={p+':'+m} defaultChecked={allowed.includes(p+':'+m)}/>{modelLabel(m)}</label>))}</div></div></>;
}
export function AccountDeletion(){const [state,action,pending]=useActionState(deleteAccount,initial);const [open,setOpen]=useState(false);return <><button type="button" className="danger" onClick={()=>setOpen(!open)}>Delete my account data</button>{open&&<form action={action} className="stack-form"><p>Deletes your personal API keys, preferences and conversation history. Recent usage metadata is retained for up to 30 days for quota integrity. Discord messages and provider copies are not deleted.</p><label className="field">Type DELETE<input name="confirm" required pattern="DELETE" autoComplete="off"/></label><button className="danger" disabled={pending}>Confirm deletion</button>{state.message&&<p role="alert">{state.message}</p>}</form>}</>;}
export function ClearGuildMemory({guild}:{guild:string}){const [state,action,pending]=useActionState(clearGuildMemory,initial);return <form action={action} onSubmit={e=>{if(!window.confirm('Clear saved conversation history for every member in this server? System instructions and memory preferences will stay unchanged.'))e.preventDefault();}}><input type="hidden" name="guild" value={guild}/><button className="danger" disabled={pending}>{pending?'Clearing…':'Clear all server conversation memory'}</button>{state.message&&<p role={state.ok?'status':'alert'}>{state.message}</p>}</form>;}
export function ClearGuildInstructions({guild,hasInstructions}:{guild:string;hasInstructions:boolean}){
 const [state,action,pending]=useActionState(clearGuildInstructions,initial);
 return <form action={action} onSubmit={e=>{if(!window.confirm('Clear the saved system instructions for this server? Other settings and conversation memory will stay unchanged. Unsaved edits to the instructions will be discarded.'))e.preventDefault();}}><input type="hidden" name="guild" value={guild}/><button type="submit" className="secondary" disabled={pending||!hasInstructions}>{pending?'Clearing…':'Clear system instructions'}</button>{state.message&&<p role={state.ok?'status':'alert'}>{state.message}</p>}</form>;
}
// React 19 function-action forms reset uncontrolled fields, including controls
// associated through a form attribute. Settings are persistent, not disposable.
function useSettingsSubmit(save:(previous:typeof initial,data:FormData)=>Promise<typeof initial>,validate?:(data:FormData)=>string|null,onSaved?:(data:FormData)=>void){
 const [state,setState]=useState(initial);
 const [pending,startTransition]=useTransition();
 const busy=useRef(false);
 function submit(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(busy.current)return;
  const data=new FormData(event.currentTarget);
  const problem=validate?.(data);if(problem){setState({ok:false,message:problem});return;}
  busy.current=true;
  setState(initial);
  startTransition(async()=>{
   try{const result=await save(initial,data);if(result.ok)onSaved?.(data);setState(result);}
   catch{setState({ok:false,message:'Unable to confirm the save. Retry or refresh to check saved values.'});}
   finally{busy.current=false;}
  });
 }
 return {state,pending,submit};
}
export function PersonalPreference({value}:{value?:string|null}){
 const {state,pending,submit}=useSettingsSubmit(savePersonalPreference);
 return <form method="post" className="stack-form" onSubmit={submit}><input type="hidden" name="action" value="settings"/><div className="field"><FieldTitle id="preferred-funding" label="Preferred funding" text="Your preferred payer across participating servers, used when a request has no explicit funding choice. Server restrictions still apply."/><select id="preferred-funding" key={value??'personal'} name="funding" defaultValue={value??'personal'}><option value="personal">Personal</option><option value="guild">Server</option></select></div><button type="submit" disabled={pending}>{pending?'Saving…':'Save preference'}</button>{state.message&&<p role={state.ok?'status':'alert'}>{state.message}</p>}</form>;
}
export function SettingsForm({guild,savedVersion}:{guild:string;savedVersion:string}){
 const formRef=useRef<HTMLFormElement>(null);
 const baseline=useRef<string|null>(null);
 const dirtyRef=useRef(false);
 const [dirty,setDirty]=useState(false);
 const signature=(data:FormData)=>JSON.stringify(Array.from(data.entries()));
 const read=()=>{if(!formRef.current)return;const current=signature(new FormData(formRef.current));if(baseline.current===null)baseline.current=current;const changed=baseline.current!==current;dirtyRef.current=changed;setDirty(changed);};
 const {state,pending,submit}=useSettingsSubmit(saveServerSettings,data=>settingsConflict(data.get('enabled')==='on',data.getAll('channel').map(String),data.get('allowed_funding'),data.get('funding')),data=>{baseline.current=signature(data);read();});
 useEffect(()=>{
  read();
  let frame=0;
  const changed=(event:Event)=>{const target=event.target as HTMLInputElement|null;if(target?.form!==formRef.current)return;read();cancelAnimationFrame(frame);frame=requestAnimationFrame(read);};
  const unload=(event:BeforeUnloadEvent)=>{if(dirtyRef.current){event.preventDefault();event.returnValue='';}};
  const invalid=(event:Event)=>{const target=event.target as HTMLInputElement|null;if(target?.form!==formRef.current)return;const view=target.closest<HTMLElement>('[data-section]');if(view?.hidden){window.location.hash=view.dataset.section??'overview';requestAnimationFrame(()=>requestAnimationFrame(()=>target.focus()));}};
  document.addEventListener('input',changed);document.addEventListener('change',changed);document.addEventListener('invalid',invalid,true);window.addEventListener('beforeunload',unload);
  return ()=>{cancelAnimationFrame(frame);document.removeEventListener('input',changed);document.removeEventListener('change',changed);document.removeEventListener('invalid',invalid,true);window.removeEventListener('beforeunload',unload);};
 },[]);
 useEffect(()=>{if(!dirtyRef.current){baseline.current=null;read();}},[savedVersion]);
 function discard(){if(!window.confirm('Discard all unsaved server settings?'))return;dirtyRef.current=false;window.location.reload();}
 return <><form ref={formRef} id="server-settings" method="post" onSubmit={submit}><input type="hidden" name="guild" value={guild}/><input type="hidden" name="action" value="settings"/></form>
 {state.message&&(!state.ok||!dirty)&&<p className="save-notice" role={state.ok?'status':'alert'}>{state.message}</p>}
 {(dirty||pending)&&<div className="save-bar"><span>You have unsaved server settings. Changes across sections save together.</span><div className="save-actions"><button type="button" className="secondary" disabled={pending} onClick={discard}>Discard</button><button form="server-settings" type="submit" disabled={pending}>{pending?'Saving…':'Save changes'}</button></div></div>}</>;
}
