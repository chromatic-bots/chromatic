// Update this version and the database migration together on any material change.
export const LEGAL_VERSION='2026-12-05-v1';
export const LEGAL_PATH='/agreement';
export const LEGAL_LINKS=[{path:'/terms',label:'Terms of Service'},{path:'/privacy',label:'Privacy Notice'},{path:'/acceptable-use',label:'Acceptable Use'},{path:'/subprocessors',label:'Third-party processing'}] as const;
export function currentAssent(row:{legal_version?:string|null;us_declared?:boolean|null;policy_version?:string|null}|undefined){return row?.legal_version===LEGAL_VERSION&&row.us_declared===true&&row.policy_version==='2026-12-03-v1';}
export function usJurisdiction(value:unknown):boolean{return typeof value==='string'&&/^US(?:-[A-Z]{2})?$/.test(value)&&(!value.includes('-')||'AL AK AZ AR CA CO CT DE FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY DC'.split(' ').includes(value.slice(3)));}
