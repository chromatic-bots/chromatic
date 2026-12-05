import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
const css=readFileSync('apps/dashboard/app/globals.css','utf8');
const layout=readFileSync('apps/dashboard/app/layout.tsx','utf8');
test('exact site typography and self-hosted variable faces',()=>{
 assert.match(css,/@font-face\{font-family:'Satoshi';[^}]*font-weight:300 900/);
 assert.match(css,/@font-face\{font-family:'Switzer';[^}]*font-weight:100 900/);
 assert.match(css,/html,body\{font-family:'Switzer';font-weight:410/);
 assert.match(css,/h1,h2,h3,h4,h5,h6,[^}]*font-family:'Satoshi';font-weight:660/);
 assert.match(css,/\.brand,\.banner-brand strong,\.marketing-figure-brand\{font-family:'Satoshi';font-weight:720/);
 assert.doesNotMatch(css,/system-ui|BlinkMacSystemFont|Segoe UI|monospace/);
 assert.match(layout,/href="\/fonts\/itf\/satoshi-variable\.woff2"/);
 assert.match(layout,/href="\/fonts\/itf\/switzer-variable\.woff2"/);
});
