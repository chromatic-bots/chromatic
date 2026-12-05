'use client';
import {useActionState} from 'react';
import {acceptAgreement,withdrawAgreement,acceptServerFunding} from './actions';
import {LEGAL_VERSION,LEGAL_LINKS} from '../../../packages/config/legal';
const initial={ok:false,message:''};
export function AgreementControls({accepted}:{accepted:boolean}){
 const [state,action,pending]=useActionState(acceptAgreement,initial),[withdraw,withdrawAction,withdrawing]=useActionState(withdrawAgreement,initial);
 return <><p>Current version: {LEGAL_VERSION}. {accepted?'Accepted':'Not accepted'}.</p><nav className="policy-tabs">{LEGAL_LINKS.map(l=><a key={l.path} href={l.path}>{l.label}</a>)}</nav>
 <form action={action} className="dashboard-card agreement-form"><h2>Accept current agreements</h2><input type="hidden" name="version" value={LEGAL_VERSION}/><label><input type="checkbox" name="terms" required/> I have read and agree to the Terms of Service and Acceptable Use policy and acknowledge the Privacy Notice.</label><label><input type="checkbox" name="processing" required/> I authorize mandatory OpenAI safety processing (including when using Claude), selected-provider inference and applicable provider charges. Withheld or failed responses may still incur charges.</label><label><input type="checkbox" name="us" required/> I am at least 18, located in the United States, legally able to agree, and authorized to use my credentials. Live verification is separately required.</label><button disabled={pending}>Accept agreements</button><p role="status">{state.message}</p></form>
 <form action={withdrawAction} className="dashboard-card agreement-form"><h2>Withdraw authorization</h2><p>Withdrawal blocks future inference and clears saved memory, not Discord messages, upstream processing or past charges.</p><label><input name="withdraw" type="checkbox" required/> Confirm withdrawal</label><button disabled={withdrawing}>Withdraw</button><p role="status">{withdraw.message}</p></form></>;
}
export function ServerFundingAgreement({guild,accepted}:{guild:string;accepted:boolean}){
 const [state,action,pending]=useActionState(acceptServerFunding,initial);
 return <form action={action} className="agreement-form"><h3>Shared funding acknowledgment</h3><p>{accepted?'Current acknowledgment accepted.':'Required before server-funded requests can run.'}</p><input type="hidden" name="guild" value={guild}/><input type="hidden" name="version" value={LEGAL_VERSION}/><label><input name="responsibility" type="checkbox" required/> I have the provider account owner's authorization, will restrict members, channels, models and spending, and accept responsibility for authorized provider charges and privacy notices.</label><button disabled={pending}>Acknowledge shared funding</button><p role="status">{state.message}</p></form>;
}
