// Two devices, one shared store: points made on both must add up, and nothing may be lost.
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const http=require('http'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'../site');
const T={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml'};
const srv=http.createServer((q,r)=>fs.readFile(path.join(root,q.url==='/'?'index.html':q.url),(e,b)=>{r.writeHead(e?404:200,{'content-type':T[q.url.split('.').pop()]||'text/html'});r.end(b)})).listen(8124);
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});let store=null;const subs=[];
const dev=async()=>{const c=await require('./dev/quiet')(b,{reducedMotion:'reduce',serviceWorkers:'block',viewport:{width:390,height:844}}),p=await c.newPage();p.on('pageerror',e=>console.log('FAIL',e.message));
await p.exposeFunction('_set',async v=>{store=v;for(const s of subs)await s.evaluate(v=>window._cb?.(v),v)});await p.exposeFunction('_get',()=>store);
await p.addInitScript(()=>{const snap=v=>({exists:!!v,data:()=>v,metadata:{fromCache:false}});window.claude={use:async n=>n==='user'?{id:async()=>'u1'}:{doc:()=>({set:v=>_set(v),onSnapshot:async cb=>{window._cb=v=>cb(snap(v));cb(snap(await _get()))}})}}});
subs.push(p);await p.goto('http://localhost:8124/#stories');await p.waitForSelector('.unit svg');return p};
const A=await dev(),B=await dev();const P=async p=>(await p.textContent('#top button:last-child'));
for(const [p,id] of [[A,'s01'],[B,'s21']]){await p.evaluate(i=>{location.hash=i+'-lesen'},id);await p.waitForSelector('.pages');for(let i=0;i<7;i++){await p.keyboard.press('ArrowRight');await p.waitForTimeout(650)}}
await A.waitForTimeout(2500);const a=await P(A),c=await P(B);console.log(a==='20 P'&&c==='20 P'?'ok  ':'FAIL','both devices show',a,c);await A.evaluate(()=>{location.hash='profil'});await A.waitForSelector('.who');await A.click('[data-a=wipe]');await A.click('[data-a=wiped]');await A.waitForTimeout(700);console.log(await P(A)==='0 P'&&await P(B)==='0 P'?'ok  ':'FAIL','reset reaches both devices',await P(A),await P(B));
// an old copy written back by a device that was offline must not win
const old={v:1,done:{},words:{},days:{'2026-12-01':{z:500}},best:{},text:{}};store=old;for(const s of subs)await s.evaluate(v=>window._cb(v),old);await A.waitForTimeout(400);console.log(await P(A)==='0 P'?'ok  ':'FAIL','an old copy does not bring progress back');
await b.close();srv.close()})()
