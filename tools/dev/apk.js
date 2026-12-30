// Same files as in the APK, with a stand-in for the Android bridge
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs'),{execSync}=require('child_process');
(async()=>{const d='/tmp/apkx';execSync(`rm -rf ${d};mkdir ${d};cd ${d};unzip -q ${process.argv[2]}`);const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const c=await require('./quiet')(b,{viewport:{width:360,height:700},hasTouch:true,isMobile:true});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.route('**/*',r=>{const u=new URL(r.request().url());const f=d+'/assets/site'+(u.pathname==='/'?'/index.html':u.pathname);if(u.host!=='appassets.androidplatform.net'||!fs.existsSync(f)){console.log('404',u.href);return r.fulfill({status:404})}r.fulfill({path:f})});
await p.addInitScript(()=>{window.LOG=[];window.WortApp={say(t,r,i){LOG.push(t);setTimeout(()=>wortSaid(i),60);return true},hush(){},remind(x){window.REM=JSON.parse(x)},bar(x){LOG.push(x)}}});
await p.goto('https://appassets.androidplatform.net/');await p.waitForSelector('.unit svg');await p.click('[data-id=s01]');await p.click('[data-k=read]');await p.waitForSelector('#a0 .hot');await p.click('[data-a=aloud]');await p.waitForTimeout(800);
console.log(await p.evaluate(()=>({spoken:LOG.filter(x=>x[0]!=='#').length,lit:document.querySelectorAll('.say').length,bar:LOG.filter(x=>x[0]==='#').at(-1)})));
await p.click('.w[data-f]');const k=()=>p.evaluate(()=>wortBack());const seq=[];for(let i=0;i<4;i++)seq.push(await k()+' '+await p.evaluate(()=>location.hash));console.log(seq);await b.close()})()
