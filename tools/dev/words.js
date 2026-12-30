// Shows every head word of the app on the new-word card, in the quiz and on the pair buttons, and counts words that are split. node dev/words.js [width]
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const {spawn}=require('child_process'),W=+process.argv[2]||360,port=8200+W%97,root=__dirname+'/../../site';
(async()=>{const sv=spawn('python3',['-m','http.server',String(port),'-d',root],{stdio:'ignore'});await new Promise(r=>setTimeout(r,600));
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}),p=await b.newPage({viewport:{width:W,height:740},reducedMotion:'reduce'});await p.addInitScript(()=>{window.NOINTRO=1});p.on('pageerror',e=>console.log('FAIL',e.message));
const D=require(root+'/stories/new.json').map(d=>d[0]),I=require(root+'/stories/index.json').flatMap(i=>{const l=require(root+'/stories/'+i.id+'.json');return[...l.glossary.map(g=>g[0]),...l.words.map(w=>w[0])]}),all=[...new Set([...D,...I])];
await p.goto('http://localhost:'+port+'/#words');await p.waitForSelector('[data-a=more]');await p.evaluate(()=>document.fonts.ready);
const r=await p.evaluate(all=>{const m=document.querySelector('#main'),o={},cut=w=>w.replace(/,.*$/,'');
 const kinds={card:w=>`<div class="nw"><h2 style="flex:1">${w}</h2><button class="ic"></button></div>`,quiz:w=>`<h2 class="q">${cut(w)}</h2>`,pair:w=>`<div class="opts o2"><button class="opt">${cut(w)}</button><button class="opt">x</button></div>`};
 for(const n in kinds){m.innerHTML='<div class="wrap narrow ex">'+all.map(kinds[n]).join('')+'</div>';wortFit(m);const bad=[],sizes={};
  for(const e of m.querySelectorAll('h2,.opt:first-child')){const t=e.firstChild,z=getComputedStyle(e).fontSize;sizes[z]=(sizes[z]||0)+1;
   for(const x of t.data.matchAll(/\p{L}+/gu)){const g=document.createRange();g.setStart(t,x.index);g.setEnd(t,x.index+x[0].length);if(new Set([...g.getClientRects()].map(q=>Math.round(q.top))).size>1){bad.push(t.data);break}}
   if(e.scrollWidth>e.clientWidth+1)bad.push('WIDE '+t.data)}
  o[n]={sizes,split:bad.length,which:bad.slice(0,14)}}
 return o},all);
console.log(W,all.length,'words',JSON.stringify(r));await b.close();sv.kill()})();
