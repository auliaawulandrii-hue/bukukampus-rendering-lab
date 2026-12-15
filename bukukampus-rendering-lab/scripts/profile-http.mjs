import { performance } from 'node:perf_hooks';
import { mkdir, writeFile } from 'node:fs/promises';
const base = process.env.BASE_URL || 'http://localhost:3000';
const paths = ['/baseline-csr','/ssg','/isr','/ssr','/streaming','/cart'];
const results = [];
for (const path of paths) {
  for(let i=1;i<=3;i++) {
    const start=performance.now();
    const res=await fetch(base+path, {headers:{accept:'text/html'}});
    const ttfb=performance.now()-start;
    const html=await res.text();
    const record={path,run:i,status:res.status,ttfb_ms:Math.round(ttfb),total_ms:Math.round(performance.now()-start),cache:res.headers.get('x-nextjs-cache'),contains_book:html.includes('Buku Algoritma dan Pemrograman')};
    if(!res.ok) throw new Error(JSON.stringify(record));
    results.push(record);
  }
}
console.table(results);
const folder='docs/week-13-rendering/baseline-profiling';
await mkdir(folder,{recursive:true});
await writeFile(`${folder}/http-results.json`,JSON.stringify({measuredAt:new Date().toISOString(),base,note:'Node fetch response headers; bukan TTFB Chrome DevTools. Tidak mengukur LCP/INP/CLS.',results},null,2));
