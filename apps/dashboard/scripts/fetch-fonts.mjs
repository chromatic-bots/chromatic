// ITF Fontshare permits self-hosting on our own website, not redistribution
// through the public AGPL repository. Download official variable WOFF2 at build time.
import {mkdir,writeFile,rename,rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';

const dir=fileURLToPath(new URL('../public/fonts/itf/',import.meta.url));
const fonts=[{slug:'satoshi',name:'Satoshi',min:300,max:900},{slug:'switzer',name:'Switzer',min:100,max:900}];
async function get(url){
 const response=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(30000)});
 if(!response.ok)throw Error('Fontshare returned HTTP '+response.status);
 return response;
}
async function download(font){
 const css=await (await get('https://api.fontshare.com/v2/css?f[]='+font.slug+'@1&display=swap')).text();
 const faces=[...css.matchAll(/@font-face\s*\{([^}]+)\}/g)].map(m=>m[1]);
 const face=faces.find(f=>{
  const name=f.match(/font-family\s*:\s*['"]?([^;'"]+)['"]?\s*;/i)?.[1]?.trim();
  const weights=f.match(/font-weight\s*:\s*(\d+)\s+(\d+)\s*;/i);
  return name===font.name&&weights&&Number(weights[1])===font.min&&Number(weights[2])===font.max&&/font-style\s*:\s*normal\s*;/i.test(f);
 });
 if(!face)throw Error('Official variable face/range unavailable for '+font.name);
 const urls=[...face.matchAll(/url\(\s*['"]?([^'")\s]+)['"]?\s*\)/g)].map(m=>m[1]);
 const src=urls.find(s=>s.endsWith('.woff2'));
 if(!src)throw Error('Official WOFF2 unavailable for '+font.name);
 const url=new URL(src,'https://cdn.fontshare.com');
 if(url.origin!=='https://cdn.fontshare.com'||url.username||url.password)throw Error('Unexpected font origin');
 const bytes=Buffer.from(await (await get(url)).arrayBuffer());
 if(bytes.length<48||bytes.length>2_000_000||bytes.toString('ascii',0,4)!=='wOF2'||bytes.readUInt32BE(8)!==bytes.length)throw Error('Invalid WOFF2 for '+font.name);
 return {filename:font.slug+'-variable.woff2',bytes,range:font.min+'–'+font.max};
}
try{
 const assets=await Promise.all(fonts.map(download));
 await mkdir(dir,{recursive:true});
 for(const asset of assets){
  const path=join(dir,asset.filename),tmp=path+'.tmp';
  try{await writeFile(tmp,asset.bytes);await rename(tmp,path);}finally{await rm(tmp,{force:true});}
  console.log('Verified official '+asset.filename+' ('+asset.range+', '+asset.bytes.length+' bytes)');
 }
}catch(error){
 console.error('Required ITF variable fonts could not be obtained. Dashboard build cancelled.',error instanceof Error?error.message:'Unknown error');
 process.exitCode=1;
}
