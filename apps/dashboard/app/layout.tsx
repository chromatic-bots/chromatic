import './globals.css';
import type {ReactNode} from 'react';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'chromatic',description:'Open-source Discord AI. Bring your own key.'};
const themeScript="try{document.documentElement.dataset.theme=localStorage.getItem('chromatic-theme')==='light'?'light':'dark'}catch{}";
export default function Layout({children}:{children:ReactNode}){return <html lang="en" suppressHydrationWarning><head><link rel="preload" href="/fonts/itf/satoshi-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/itf/switzer-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><script dangerouslySetInnerHTML={{__html:themeScript}}/></head><body>{children}</body></html>;}
