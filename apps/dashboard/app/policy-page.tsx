import {Brand} from './shell';
import Theme from './theme';
import {policies,policyUpdated,policyNotice,type PolicyKind} from '../lib/policies';
import {dashboardPath,sourceUrl} from '../lib/routes';

export default function PolicyPage({kind}:{kind:PolicyKind}){
 const policy=policies[kind];
 const kinds=Object.keys(policies) as PolicyKind[];
 return <div className="policy-screen">
  <header className="marketing-header"><div className="marketing-header-inner"><Brand/><nav className="marketing-nav" aria-label="Main navigation"><a href="/">Home</a><a href={dashboardPath}>Dashboard</a><Theme/></nav></div></header>
  <main className="policy-main">
   <div className="policy-heading"><span className="marketing-kicker">Hosted policies</span><h1>{policy.title}</h1><p>Last revised: {policyUpdated(kind)}</p></div>
   <aside className="policy-notice" aria-label="Policy status">{policyNotice}</aside>
   <nav className="policy-tabs" aria-label="Policies">{kinds.map(k=><a key={k} href={'/'+k} aria-current={kind===k?'page':undefined}>{policies[k].title}</a>)}<a href="/agreement">Review agreements</a></nav>
   <nav className="policy-contents" aria-label="On this page"><h2>Contents</h2><ul>{policy.sections.map(s=><li key={s.id}><a href={'#'+s.id}>{s.title}</a></li>)}</ul></nav>
   <article className="policy-article" aria-label={policy.title}>{policy.sections.map(s=><section id={s.id} key={s.id} aria-labelledby={s.id+'-heading'}><h2 id={s.id+'-heading'}>{s.title}</h2>{s.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</section>)}<section aria-labelledby="references-heading"><h2 id="references-heading">Related policies and references</h2><ul>{policy.links.map(l=><li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul><p>Review and manage your acceptance at <a href="/agreement">Agreements</a>.</p></section></article>
  </main>
  <footer className="marketing-footer"><div className="marketing-footer-inner"><Brand/><nav aria-label="Footer navigation"><a href="/">Home</a><a href={dashboardPath}>Dashboard</a><a href="/terms">Terms</a><a href="/privacy">Privacy</a><a href={sourceUrl}>GitHub</a><a href="mailto:support@chromatic.bot">Contact</a></nav></div></footer>
 </div>;
}
