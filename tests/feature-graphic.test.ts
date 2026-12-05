import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';

const graphic=readFileSync(new URL('../apps/dashboard/app/feature-graphic.tsx',import.meta.url),'utf8');
const css=readFileSync(new URL('../apps/dashboard/app/globals.css',import.meta.url),'utf8');

test('feature overview uses three independent intrinsic-ratio SVGs in an HTML grid',()=>{
 assert.match(graphic,/<div className="marketing-graphic" role="group"/);
 const tags=graphic.match(/<\/?svg\b[^>]*>/g)??[];
 assert.equal(tags.length,6);
 for(let i=0;i<6;i+=2){
  assert.match(tags[i],/^<svg\b/);
  assert.match(tags[i],/width="330" height="300" viewBox="0 0 330 300"/);
  assert.match(tags[i],/role="img" aria-label="[^"]+"/);
  assert.doesNotMatch(tags[i],/\s[xy]=|width="[^"]*%"/);
  assert.equal(tags[i+1],'</svg>');
 }
 assert.match(css,/\.marketing-graphic\{display:grid;grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
 assert.match(css,/\.marketing-graphic>svg\{display:block;width:100%;height:auto;/);
 assert.match(css,/@media\(max-width:700px\)\{[\s\S]*?\.marketing-graphic\{grid-template-columns:minmax\(0,1fr\)\}/);
 assert.doesNotMatch(css,/\.marketing-panel(?:-[\w-]+)?\s*\{|aspect-ratio:330\s*\/\s*900/);
});
