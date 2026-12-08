import type {NextConfig} from 'next';
import {resolve} from 'node:path';
const production=process.env.NODE_ENV==='production';
const config:NextConfig={
 poweredByHeader:false,
 // Keep the existing managed-host build unchanged; Azure packages the monorepo trace.
 ...(process.env.CHROMATIC_AZURE_BUILD==='1'?{output:'standalone' as const,outputFileTracingRoot:resolve(process.cwd(),'../..')}:{}),
 async redirects(){return [{source:'/:path*',has:[{type:'host',value:'www\\.chromatic\\.bot'}],destination:'https://chromatic.bot/:path*',permanent:true}];},
 async headers(){const baseHeaders=[
  {key:'X-Content-Type-Options',value:'nosniff'},
  {key:'X-Frame-Options',value:'DENY'},
  {key:'Referrer-Policy',value:'no-referrer'},
  {key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=()'},
  {key:'Content-Security-Policy',value:"default-src 'self'; base-uri 'self'; frame-ancestors 'none'; object-src 'none'; form-action 'self' https://discord.com; img-src 'self' https://cdn.discordapp.com data:; font-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'"+(production?'':" 'unsafe-eval'")+"; connect-src 'self'"+(production?'':" ws:")+";"},
  ...(production?[{key:'Strict-Transport-Security',value:'max-age=31536000'}]:[])
 ];const verifyHeaders=baseHeaders.map(h=>h.key==='Content-Security-Policy'?{...h,value:h.value.replace("connect-src 'self'","connect-src 'self' https://kai-api.test.k-id.com")}:h);const liveHeaders=baseHeaders.map(h=>h.key==='Content-Security-Policy'?{...h,value:h.value.replace("script-src 'self'","script-src 'self' https://www.google.com/recaptcha/ https://www.gstatic.com/recaptcha/").replace("connect-src 'self'","connect-src 'self' https://kai-api.k-id.com https://www.google.com/recaptcha/")+" frame-src https://kai-api.k-id.com https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/;"}:h);return [{source:'/:path*',headers:baseHeaders},{source:'/verify/test',headers:verifyHeaders},{source:'/verify',headers:liveHeaders}];}
};
export default config;
