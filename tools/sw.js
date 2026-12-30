// Writes site/sw.js with the list of files to keep offline.
const fs=require('fs'),path=require('path'),crypto=require('crypto');const root=path.join(__dirname,'../site');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(f=>f.isDirectory()?walk(d+'/'+f.name):[d+'/'+f.name]);
const files=walk(root).filter(f=>!f.endsWith('sw.js')).sort(),h=crypto.createHash('sha1');files.forEach(f=>h.update(fs.readFileSync(f)));
fs.writeFileSync(root+'/sw.js',`const C='wortschatz-${h.digest('hex').slice(0,8)}',F=${JSON.stringify(['./',...files.map(f=>path.relative(root,f))])};
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
`);
