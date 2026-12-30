const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1230,height:1870}});
const only=process.argv[2];
const f=fs.readdirSync(__dirname+'/../site/art').filter(x=>!only||x.startsWith(only));
await p.setContent('<body style="margin:0;display:grid;grid-template-columns:repeat(3,400px);gap:10px">'+f.flatMap(x=>Object.values(JSON.parse(fs.readFileSync(__dirname+'/../site/art/'+x,'utf8')))).join(''));
await p.screenshot({path:'/home/user/sheet.png',fullPage:true});await b.close()})()
