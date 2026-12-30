// Follows a learner over many days: one unit a day, the Krimi when it opens, own mistakes twice a week, one day off a week. weeks.js <start level> <days> <share of right answers>
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const fs=require('fs'),http=require('http'),path=require('path');
const [st='B1',N=42,good=.85]=process.argv.slice(2),root=path.join(__dirname,'../../site'),T={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',png:'image/png'};
let bad=0;const fail=(n,x='')=>{bad++;console.log('FAIL',n,JSON.stringify(x).slice(0,300))};
(async()=>{const s=http.createServer((q,r)=>{const f=root+decodeURIComponent(q.url.split(/[?#]/)[0]).replace(/\/$/,'/index.html');fs.existsSync(f)?(r.setHeader('content-type',T[f.split('.').pop()]||''),r.end(f.endsWith('/app.js')?fs.readFileSync(f,'utf8').replace(/\}\s*$/,'window.__x=(f,a)=>eval("("+f+")")(a)}'):fs.readFileSync(f))):(r.statusCode=404,r.end())}).listen(0);
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'}),c=await b.newContext({viewport:{width:360,height:740},hasTouch:true,isMobile:true,reducedMotion:'reduce',serviceWorkers:'block',timezoneId:'Europe/Berlin'}),p=await c.newPage();
p.on('pageerror',e=>fail('script error',e.stack));p.setDefaultTimeout(5000);await p.addInitScript(()=>{window.NOINTRO=1;window.WortApp={say(t,r,i){setTimeout(()=>window.wortSaid(i),1);return true},hush(){},bar(){},buzz(){},copy(){},remind(){}}});
const start=Date.UTC(2027,1,15,17),U='http://127.0.0.1:'+s.address().port+'/';let clicks=0;
// app.js keeps its names to itself, so the server adds a way in for this test
const ev=(f,a)=>p.evaluate(([f,a])=>__x(f,a),[f.toString(),a]);
// One tap on whatever the screen shows. Returns true when the visit is over.
const tap=right=>ev(right=>{const $=s=>document.querySelector(s),vis=e=>e&&e.offsetParent!==null&&!e.disabled,hit=s=>{const e=[...document.querySelectorAll(s)].find(vis);if(e)e.click();return!!e},pick=(sel,key,val)=>{const o=[...document.querySelectorAll(sel)].filter(vis),e=o.find(x=>(x.dataset[key]===String(val))===right)||o[0];e?.click();return!!e};
 if(!$('#over').hidden){$('#over .btn').click();return'over'}
 if(['home','unit','krimi','fehler','grammatik','play','story'].includes(V.name)){return'end'}
 if(V.name==='result'){if(flow&&hit('[data-a=step]'))return'step';return'end'}
 if(hit('[data-a=nxr],[data-a=nx],[data-a=fin],[data-a=step]'))return'next';
 if(V.name==='read'){const l=L();if(l.clue&&$('#clue .opt')&&!S.done[l.id]?.clue){const g=$('#pages');if(g.scrollLeft+g.clientWidth>=g.scrollWidth-2){pick('#clue .opt','j',l.clue.a);return'clue'}}if(l.clue&&S.done[l.id]?.read){go('krimi');return'krimi done'}hit('[data-a=pg][data-d="1"]');return'page'}
 if(V.name==='hear'){hit('[data-a=plp]');setTimeout(()=>hit('.pict,[data-a=hw]'),25);return'hear'}
 if(V.name==='quiz')return pick('.opt','j',L().mcq[V.i].a)&&'quiz';
 if($('[data-a=gr]'))return pick('[data-a=gr]','v',V.g.ok)&&'rule';
 if(V.name==='build'){const n=L().build[V.i].chunks.length;for(let i=0;i<n;i++)$(`#bank [data-i="${right?i:n-1-i}"]`).click();hit('[data-a=chkb]');return'build'}
 if(V.name==='job')return pick('[data-a=jo]','v',V.j.ok)&&'job';
 if(V.name==='dictation'){$('#dt').value=right?dict(L())[V.i].t:'Das weiß ich nicht';hit('[data-a=chkd]');return'dictation'}
 if(V.name==='write'){$('#wt').value='Das ist mein Text zu dieser Geschichte.';if(!hit('[data-a=chkw]'))finish('w');return'write'}
 if(V.name==='speak'){finish('p');return'speak'}if(V.name==='talk'){finish('o');return'talk'}
 if($('[data-a=learn]')){hit(right?'[data-a=learn]':'[data-a=know]');return'new'}
 if($('#ty')){$('#ty').value=right?V.w.de:'weiß nicht';hit('[data-a=chkr]');return'typed'}
 if($('[data-a=rv]')){const w=S.words[V.w.de];return pick('[data-a=rv]','v',(w?.b??1)===1?V.w.en:V.w.de)&&'word'}
 return'?'+V.name},right);
const visit=async n=>{const seen=[];for(let i=0;i<260;i++){await p.waitForTimeout(8);const r=await tap(Math.random()<good);seen.push(r);clicks++;if(r==='hear')await p.waitForTimeout(40);if(r==='page')await p.waitForTimeout(60);if(r==='end')return;if(!r||r[0]==='?'){fail(n+' stuck',seen.slice(-5));return}}fail(n+' never ends',seen.slice(-12))};
let off=0,lastK=0;
for(let d=0;d<N;d++){await p.clock.setFixedTime(start+d*864e5);if(!d){await p.goto(U);await p.waitForSelector('.unit svg');if(st!=='B1')await p.click(`[data-a=start][data-v="${st}"]`)}else{await ev(()=>go('home'));await p.waitForTimeout(30);await p.reload();await p.waitForSelector('.band')}
 if(d%7===6){off++;continue}clicks=0;
 const before=await ev(()=>({due:due().length,id:current(),u:unitOf(current())}));
 await ev(()=>go('home'));await p.click('[data-a=unit]');await visit('day '+d+' '+before.id);
 const after=await ev(([id,u])=>({ok:unitDone(id,u),due:due().length,rest:planText(plan())}),[before.id,before.u]);if(!after.ok)fail('unit not finished',{d,...before});
 if(await ev(()=>{const k=kNext();return!!k&&kOpen(k.id)})){const k=await ev(()=>{const k=kNext();go('read',{id:k.id});return k.id});await p.waitForSelector('#pages');await visit('Krimi '+k);if(!await ev(k=>kDone(k),k))fail('Krimi not done',k)}
 if(d%4===3&&await ev(()=>!!errText())){await ev(()=>{go('fehler')});await p.click('[data-a=err]');await visit('mistakes')}
 const left=await ev(()=>{const w=plan();return w.w.length+w.n.length});if(left){await ev(()=>go('home'));const t=p.locator('[data-a=today]').first();if(await t.count()){await t.click();await visit('words')}}
 const m=await ev(()=>({pts:pts(day()),met:met(day()),s:streak().n,learn:learning().length,done:learned().length,due:due().length,st:INDEX.filter(i=>storyDone(i.id)).length,k:KRIMI.filter(k=>kDone(k.id)).length,rules:TOPICS.filter(t=>gs(t.id).b).length,err:Object.entries(S.text).filter(([k,e])=>k.startsWith('er.')&&e.v&&!e.v.x).length,size:JSON.stringify(S).length}));
 if(!m.met)fail('day goal not met',{d,...m});const want=d+1-off;if(m.s!==want)fail('streak '+m.s+' instead of '+want,{d});
 if(d%7===5||d===N-1)console.log(`day ${d+1}: due that morning ${before.due}, taps ${clicks}, points ${m.pts}, streak ${m.s}, stories ${m.st}, Krimi ${m.k}, learning ${m.learn}, learned ${m.done}, still due ${m.due}, rules met ${m.rules}, open mistakes ${m.err}, storage ${Math.round(m.size/1024)} KB`)}
// Start again from nothing
await ev(()=>go('profil'));await p.click('[data-a=wipe]');await p.click('[data-a=wiped]');await p.waitForSelector('.hello .unit svg');const z=await ev(()=>({t:total(),w:learning().length,d:Object.keys(S.done).length,e:errText(),i:read_('_in',{}),s:streak().n,k:KRIMI.map(k=>kOpen(k.id)).filter(Boolean).length,id:current()}));
if(z.t||z.w||z.d||z.e||Object.keys(z.i).length||z.s||z.k!==1||z.id!=='s01')fail('reset',z);else console.log('reset: everything back to the start, first-time pages come again');await p.reload();await p.waitForSelector('.hello .unit svg');if(await ev(()=>total()))fail('reset does not last');
await b.close();s.close();console.log(bad?bad+' FAILED':'all ok');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.slice(0,500));process.exit(1)});
