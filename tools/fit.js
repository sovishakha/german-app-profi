// Checks at several screen sizes that the drawing and the whole text of every scene are visible together. Prints text size and smallest drawing.
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const {spawn}=require('child_process'),path=require('path');
const ids=require('../site/stories/index.json').map(x=>x.id);
(async()=>{const sv=spawn('python3',['-m','http.server','8134','-d',path.join(__dirname,'../site')],{stdio:'ignore'});await new Promise(r=>setTimeout(r,700));
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
await Promise.all([[360,740],[390,760],[412,840],[360,640],[320,568],[740,360],[1200,800],[600,960]].map(async([w,h])=>{
 const p=await b.newPage({reducedMotion:'reduce',viewport:{width:w,height:h},colorScheme:'dark'});await p.addInitScript(()=>{window.NOINTRO=1});p.on('pageerror',e=>console.log('ERR',e.message));const out=[];
 for(const id of ids){await p.goto('http://localhost:8134/#'+id+'-lesen');await p.waitForFunction(()=>document.querySelectorAll('.art svg').length===6);await p.waitForTimeout(200);
  const r=await p.evaluate(()=>({f:document.querySelector('#pages').style.getPropertyValue('--fs'),o:[...document.querySelectorAll('.tx')].map((t,i)=>t.scrollHeight>t.clientHeight+1?i+1:0).filter(Boolean),a:[...document.querySelectorAll('.art')].map(a=>Math.round(a.offsetHeight))}));
  out.push(id+' '+r.f+' '+Math.min(...r.a)+(r.o.length?' SCROLL '+r.o:''));
  if(id==='s05')await p.screenshot({path:`/home/user/shots/f-${w}-${h}.png`});
  if(w===360&&h===740&&['s01','s05'].includes(id))for(const n of [0,1,2]){await p.evaluate(n=>{const g=document.querySelector('#pages');g.scrollTo({left:n*g.clientWidth,behavior:'instant'})},n);await p.waitForTimeout(200);await p.screenshot({path:`/home/user/shots/f-${id}-${n}.png`})}}
 console.log(w+'x'+h+': '+out.join(' | '));await p.close()}));await b.close();sv.kill()})();
