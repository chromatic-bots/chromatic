import type {Metadata} from 'next';
import {me,db} from '../../lib/server';
import Theme from '../theme';
import {Brand} from '../shell';
import {AgreementControls} from '../agreement-controls';
import {currentAssent} from '../../../../packages/config/legal';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Agreements | chromatic',robots:{index:false,follow:false}};
export default async function Agreement(){
 const u=await me().catch(()=>null);
 const rows=u?await db<{policy_version:string;legal_version:string|null;us_declared:boolean}[]>('moderation_consents',{user_id:'eq.'+u.id,select:'policy_version,legal_version,us_declared'}):[];
 return <main className="policy-main"><div className="marketing-header-inner"><Brand/><Theme/></div><h1>Hosted service agreements</h1><p>Review the policies before using AI. Account deletion and verification removal remain available without acceptance.</p>{u?<AgreementControls accepted={currentAssent(rows[0])}/>:<p><a href="/auth/login">Sign in with Discord</a>, then return to this page.</p>}<p><a href="/dashboard">Return to dashboard</a></p></main>;
}
