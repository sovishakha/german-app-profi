// The website's own design for screens from 760 px. Never part of the Android app (android/build.sh leaves it out).
// app.js keeps all the logic. This file draws the top bar, the start page, the story page and the series for wide windows,
// and arranges every other page after app.js has written it: on the left what you see or hear, on the right what you do.
{
if(!window.WortApp){
const root=document.documentElement,$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const mq=matchMedia('(min-width:760px) and (min-height:500px)');let X=null,find='';
const wide=()=>mq.matches,cls=()=>root.classList.toggle('web',wide());cls();

/* ---------- the first load ----------
   All texts come in one file. If it is missing, app.js loads them one by one as in the app. */
const all=fetch('all.txt').then(r=>r.ok?r.text():'').then(t=>new Map(t.split('\n').map(l=>{const i=l.indexOf('\t');return[l.slice(0,i),l.slice(i+1)]}))).catch(()=>new Map());
const text=async u=>u.startsWith('stories/')?(await all).get(u):null;
if(wide()){$('#top').innerHTML='<span class="logo"><img src="icon-192.png" alt="" width="34" height="34">Profi</span>';$('#main').innerHTML='<div class="stage load"><p role="status">Geschichten werden geladen …</p></div>'}

/* ---------- drawings as wide scenes ----------
   Every drawing is 400 by 300, but its wall and floor go on far beyond both sides. A stage takes the colour of the wall
   and shows the drawing uncropped, so the floor runs through the whole window. */
const light=c=>{const n=parseInt(c.slice(1).replace(/^(.)(.)(.)$/,'$1$1$2$2$3$3'),16);return(n>>16)*.299+(n>>8&255)*.587+(n&255)*.114};
function wall(s){const all=[...s.matchAll(/d="M-900 -900H1300V(\d+)H-900Z" fill="(#\w+)"/g)].filter(m=>+m[1]>=190),base=s.match(/<rect width="400" height="300" fill="(#\w+)"/)?.[1]||'#ffcb2e';
 const lines=[...s.matchAll(/d="M-900 (\d+)H1300"/g)].map(m=>+m[1]);return{c:all.length?all.at(-1)[2]:base,cut:lines.some(y=>y<222)}}
async function scene(box,stage,id,n){const my=X.seq;try{const s=await X.art(id,n);if(my!==X.seq&&!box.isConnected)return;const w=wall(s);
 box.innerHTML=s.replace('<svg ','<svg preserveAspectRatio="xMidYMax meet" aria-hidden="true" ');box.classList.toggle('cut',w.cut);
 if(stage){stage.style.setProperty('--w',w.c);stage.classList.toggle('dk',light(w.c)<120)}}catch(e){}}
// The largest size at which no word is split
function big(e,max,min=26){if(!e)return;let z=max;const set=()=>e.style.setProperty('--z',z+'px');set();while(z>min&&e.scrollWidth>e.clientWidth+1){z-=2;set()}}
const bigAll=()=>{if(!wide())return;$$('.stage .xl_').forEach(e=>big(e,Math.min(76,Math.max(40,innerWidth*.05))));$$('.pane .q,.pane .nw h2,.pane h1').forEach(e=>big(e,Math.min(68,innerWidth*.042)))};

/* ---------- top bar ---------- */
const NAV=[['home','Geschichten'],['play','Üben'],['grammatik','Grammatik'],['krimi','Büro-Serien'],['words','Wortkasten']],ON={story:'home',topic:'grammatik',fehler:'play',tests:'play'};
const FREE=['home','play','grammatik','krimi','words','profil','story','topic','fehler','tests','about','konto'];
const link=(a,h,rest,inner)=>`<a href="#${h}" data-a="${a}" ${rest}>${inner}</a>`;
function top(deep,s){const V=X.V,t=V.id?X.ST[V.id].title:V.title;root.dataset.view=V.name;
 document.title=({home:'Profi – Deutsch von B1 bis C1',play:'Üben – Profi',words:'Wortkasten – Profi',profil:'Profil – Profi'})[V.name]||(t?t+' – Profi':'Profi');
 if(!wide())return;const free=FREE.includes(V.name),n=X.due().length,num=$('#top [data-pts]')?.textContent||'';
 $('#top').innerHTML=(free?link('home','home','class="logo" aria-label="Profi, Startseite"','<img src="icon-192.png" alt="" width="34" height="34">Profi')+
   `<nav aria-label="Bereiche">${NAV.map(([k,l])=>link(k,k,(ON[V.name]||V.name)===k?'aria-current="page"':'',l+(k==='words'&&n?`<b>${n}</b>`:''))).join('')}</nav>`
  :`<button class="back" data-a="up" aria-label="Zurück">${X.ic.back}</button><span class="t">${X.esc(t||'')}</span>`)+
  `<span class="me_"><button data-a="profil" aria-label="Profil öffnen. Serie: ${s.n} Tage"><span class="fl">${X.ic.flame}</span>${s.n}</button><button data-a="profil" data-pts aria-label="Profil öffnen. ${num}"><span>${num}</span></button>${free?link('profil','profil',`class="ava" aria-label="Profil"${V.name==='profil'?' aria-current="page"':''}`,X.ic.me):''}</span>`}

/* ---------- start page ---------- */
const stage=(inner,c='')=>`<section class="stage ${c}"><div class="scn"></div><div class="on">${inner}</div></section>`;
const steps=(id,u)=>{const ks=X.UNITS[u].s.filter(k=>X.hasEx(id,k)&&(k!=='warm'||X.today_()['w'+u]||X.planText(X.warm(u)))),nx=X.UNITS[u].s.find(k=>!X.stepDone(id,u,k));
 return{ks,nx,begun:ks.some(k=>X.stepDone(id,u,k)),bar:`<div class="steps">${ks.map(k=>`<i class="${X.stepDone(id,u,k)?'d':k===nx?'n':''}"></i>`).join('')}</div>`}};
function home(my){const fresh=!X.total()&&!Object.keys(X.S.done).length,nm=X.nameIs(),id=X.current(),i=X.INDEX.find(q=>q.id===id),n=X.today_().u||0,k=X.kNext(),kk=k||X.KRIMI.at(-1);let h;
 if(!id)h=`<h1 class="xl_">Alle Geschichten gelesen</h1><p class="lead">Ihre Wörter und Regeln kommen weiter zurück, damit sie sitzen bleiben.</p><div class="row"><button class="btn" data-a="play">Üben</button></div>`;
 else{const u=X.unitOf(id),s=steps(id,u);
  h=fresh?`<h1 class="xl_">Von B1 zum Profi</h1><p class="lead">Profi bringt Ihr Deutsch auf C1, für Alltag und Beruf: kurze Geschichten lesen, neue Wörter behalten, selbst sprechen und schreiben.</p>
   <div class="ask_"><p id="lst">Wo stehen Sie heute?</p><div class="seg" role="group" aria-labelledby="lst">${X.LV().filter(v=>v!=='A2+').map(v=>`<button data-a="start" data-v="${v}" aria-pressed="${(X.settings().st||'B1')===v}">${v}</button>`).join('')}</div></div>
   <div class="row"><button class="btn" data-a="unit">Los geht’s</button><p class="fst">Ihre erste Geschichte:<br><b>${X.esc(i.title)}</b></p></div><button class="lnk" data-a="about" data-v="en" lang="en">How Profi works, in English</button>`
  :`<p class="m">${n&&!s.begun?'Für heute geschafft. Als Nächstes:':'Ihre Geschichte heute'}</p><h1 class="xl_">${X.esc(i.title)}</h1><p class="lead">${X.esc(i.blurb)}</p>${s.bar}<p class="m">${X.UNITS[u].n}, Schritt ${s.ks.indexOf(s.nx)+1} von ${s.ks.length}: ${X.nameOf(s.nx)}</p><div class="row"><button class="btn" data-a="unit">${s.begun?'Weiter':n?'Gleich weitermachen':'Los geht’s'}</button></div>`}
 const p=X.pts(X_day()),G=X.goalOf(),pl=X.plan(),nw=pl.w.length+pl.n.length,way=(a,ico,t,d='')=>`<button data-a="${a}">${X.ic[ico]}<span><b>${t}</b>${d?`<span class="d">${d}</span>`:''}</span>${X.ic.next}</button>`;
 X.put(`<div>${stage(h,'hero_')}<div class="wide duo">
  <a class="stage ser" href="#krimi" data-a="krimi"><div class="scn"></div><div class="on"><h2>Büro-Serien</h2><p>${!k?'Alle Folgen gelesen':`${k.s>1?`Staffel ${k.s}, `:''}Folge ${X.kFo(k.id)}${X.kOpen(k.id)?`: ${X.esc(k.title)}`:' '+X.kWhen()}`}</p></div></a>
  <section class="tod">${fresh?'<h2>Oder gleich üben</h2>':`<h2>${nm?`Hallo, ${X.esc(nm)}!`:'Schön, dass Sie da sind!'}</h2><button class="gl" data-a="profil" aria-label="Tagesziel: ${p} von ${G} Punkten. Profil öffnen"><span class="bar"><i style="width:${Math.min(100,p/G*100)}%"></i></span><span>${p>=G?'Tagesziel geschafft':`heute ${p} von ${G} P`}</span></button>`}
   <div class="ways">${nw?way('today','box','Wortschatz für heute'):way('words','box','Wortkasten')}${way('grammatik','gap','Grammatik')}${X.errText()?way('fehler','again','Meine Fehler',X.errText()):way('play','bolt','Spiele')}${X.S.text._about?'':way('about','q','So funktioniert Profi')}</div></section></div>
  <section class="wide lib"><div class="lbar"><h2 id="gs">Geschichten</h2><div id="chp"></div><label class="fnd">${X.ic.lens}<input type="search" id="fnd" placeholder="Titel oder Thema" aria-label="Geschichten durchsuchen" value="${X.esc(find)}"></label></div><div id="gl"></div></section></div>`);
 const el=$('.hero_');if(id)scene($('.scn',el),el,id,i.cover);else scene($('.scn',el),el,X.INDEX[0].id,X.INDEX[0].cover);
 const kr=$('.ser');scene($('.scn',kr),kr,kk.id,1);list(my);bigAll()}
const X_day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let eye=null;
const lower=s=>s.toLowerCase();
function list(){if(!wide()||!$('.lib'))return false;const c=X.settings().fl??X.ST[X.current()]?.level??'all',job=i=>X.ST[i.id].task||X.ST[i.id].talk,q=lower(find.trim());
 const on=X.INDEX.filter(i=>q?lower([i.title,i.theme,i.blurb,i.level].join(' ')).includes(q):c==='all'||(c==='job'?job(i):i.level===c)).sort((a,b)=>a.level.localeCompare(b.level)),mix=q||['all','job'].includes(c);
 $('#chp').innerHTML=X.chips('fl',[...X.LV().map(v=>[v,v]),['job','Beruf'],['all','Alle']],q?'':c);
 $('#gl').innerHTML=on.length?`<div class="shelf">${on.map(i=>{const v=Math.round(X.overall(X.ST[i.id])*100);return link('story',i.id,`class="bk" data-id="${i.id}"`,`<div class="pc" data-id="${i.id}" data-n="${i.cover}" style="--c:${i.color}"></div>${v?`<div class="bar" role="img" aria-label="${v} Prozent"><i style="width:${v}%"></i></div>`:''}<h3>${X.esc(i.title)}</h3><p>${X.esc(i.blurb)}</p><p class="d">${mix?`<span class="lv">${i.level}</span> `:''}${X.esc(i.theme)}</p>`)}).join('')}</div>${!q&&{'B1+':'B1',B2:'B2',C1:'C1'}[c]?`<button class="btn alt" data-a="tests">Stufentest ${c==='B1+'?'B1':c}</button>`:''}`
  :`<p class="none">Keine Geschichte zu „${X.esc(find)}“. <button class="lnk" data-w="clear">Suche löschen</button></p>`;
 eye?.disconnect();eye=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;eye.unobserve(e.target);scene(e.target,null,e.target.dataset.id,+e.target.dataset.n)}),{root:$('#main'),rootMargin:'600px'});$$('.pc').forEach(e=>eye.observe(e));return true}

/* ---------- one story ---------- */
const backBtn=t=>`<button class="bck" data-a="up">${X.ic.back}${t}</button>`;
function story(){const V=X.V,l=X.ST[V.id],m=X.INDEX.find(x=>x.id===l.id),it=X.items(l),nw=X.newFrom(l.id).length,done=X.S.done[l.id]||{};
 const val=k=>k==='mine'?+(!!done['x.mine']&&!nw):X.share(l.id,it[k]),all=X.UNITS.flatMap(U=>X.ACT.filter(a=>U.s.includes(a[0])&&X.hasEx(l.id,a[0]))),nx=all.find(a=>val(a[0])<1);
 const row=([k,t,s,i,p])=>{const f=val(k),mi=k==='mine';return`<button class="${f===1?'full':f?'part':''}" style="--p:${f*100}%" data-a="${mi?'mine':'act'}" data-k="${k}"><span class="bub">${f===1?X.ic.check:X.ic[i]}</span><span><b>${t}</b><span class="d">${s}</span></span><span class="d">${mi&&nw?nw+' neu':f&&f<1?Math.round(f*it[k].length)+' / '+it[k].length:f===1?'fertig':p}</span></button>`};
 X.put(`<div>${stage(`${backBtn('Alle Geschichten')}<p class="m"><span class="lv">${l.level}</span> ${X.esc(l.theme)}</p><h1 class="xl_">${X.esc(l.title)}</h1><p class="lead">${X.esc(l.blurb)}</p><div class="row">${nx?`<button class="btn" data-a="${nx[0]==='mine'?'mine':'act'}" data-k="${nx[0]}">${nx[0]==='read'?'Geschichte lesen':'Weiter: '+nx[1]}</button>`:'<button class="btn" data-a="act" data-k="read">Noch einmal lesen</button>'}${X.current()===l.id?'':'<button class="btn alt" data-a="plan">Als Tagesgeschichte nehmen</button>'}</div>`,'hero_')}
 <div class="wide units">${X.UNITS.map(U=>`<section><h2>${U.n}</h2><p class="soft">${U.t}</p><div class="acts">${X.ACT.filter(a=>U.s.includes(a[0])&&X.hasEx(l.id,a[0])).map(row).join('')}</div></section>`).join('')}</div>
 ${done.read?`<section class="wide strip"><h2>Szenen</h2><div>${l.paragraphs.map((_,i)=>`<button class="pc" data-w="sc" data-i="${i}" data-id="${l.id}" data-n="${i+1}" style="--c:${m.color}" aria-label="Szene ${i+1} lesen"></button>`).join('')}</div></section>`:''}</div>`);
 const el=$('.hero_');scene($('.scn',el),el,l.id,m.cover);$$('.strip .pc').forEach(e=>scene(e,null,l.id,+e.dataset.n));bigAll()}

/* ---------- office series: one season as a shelf of episodes ---------- */
function krimi(){const V=X.V;V.title='Büro-Serien';X.V.title='Büro-Serien';const sn=X.kSeas(),Z=X.SERIES[sn-1],on=X.kOf(sn),nx=X.kIn(sn),lk=nx||on.at(-1);document.title='Büro-Serien – Profi';
 X.put(`<div>${stage(`<div class="seg" role="group" aria-label="Staffel">${X.SERIES.map((x,i)=>`<button data-a="season" data-v="${i+1}" aria-pressed="${i+1===sn}">Staffel ${i+1}</button>`).join('')}</div><h1 class="xl_">${Z.n}</h1><p class="lead">${Z.t}</p>${nx&&X.kOpen(nx.id)?`<div class="row"><button class="btn" data-a="folge" data-id="${nx.id}">Folge ${X.kFo(nx.id)} lesen</button></div>`:nx?`<p class="m">Folge ${X.kFo(nx.id)} öffnet sich ${X.kWhen()}.</p>`:''}`,'hero_')}
 <ol class="wide shelf eps">${on.map((k,i)=>{const o=X.kOpen(k.id),d=X.kDone(k.id);return`<li><button class="bk" data-a="folge" data-id="${k.id}" ${o?'':'disabled'}><div class="pc${o?'':' lk'}" style="--c:${Z.c}" data-id="${k.id}">${o?'':X.ic.lock}</div><h3>${i+1}. ${X.esc(k.title)}</h3>${o?`<p>${X.esc(k.blurb)}</p>`:''}${d?`<span class="ck" role="img" aria-label="gelesen">${X.ic.check}</span>`:''}</button></li>`}).join('')}</ol></div>`);
 const el=$('.hero_');scene($('.scn',el),el,lk.id,1);$$('.eps .pc:not(.lk)').forEach(e=>scene(e,null,e.dataset.id,1));bigAll()}

/* ---------- every other page ---------- */
const ANS='.opts,.picts,.line,textarea,input,#sp_,.jbar,#fb,.fb,.pts',SIDE='.steps,.why,.time,p.row';
const div=(c,kids=[])=>{const e=document.createElement('div');e.className=c;e.append(...kids);return e};
// An exercise: the task stands on the stage, the answer is given beside it.
function split(ex){const V=X.V,n=V.name,k=[...ex.children];ex.dataset.w=1;ex.removeAttribute('style');let st;
 if(n==='intro_'||ex.classList.contains('intro'))st=k.filter(e=>e.matches('.av,h1'));
 else if(n==='result')st=k.filter(e=>e.matches('.big,h2,.rec,.soft'));
 else if(n==='unit')st=k.filter(e=>e.matches('.big,h1,.kw,h1+p'));
 else if(n==='tend')st=k.slice(0,1);
 else if(n==='blitz')st=[]; // sprint() puts each word there
 else{const c=k.filter(e=>!e.matches(SIDE)),a=c.findIndex(e=>e.matches(ANS));st=a<0?c.slice(0,1):c.slice(0,a)}
 const on=div('on',st),pane=div('stage pane',[on]),sp=div('split '+(ex.classList.contains('intro')?'v-intro':'v-'+n));ex.replaceWith(sp);sp.append(pane,ex);
 pane.style.setProperty('--w',X.colour());if(light(X.colour())<120)pane.classList.add('dk');
 const l=V.id&&X.ST[V.id],i=V.i,cover=()=>X.scene(l);
 if(l&&!ex.classList.contains('intro')){const no=n==='build'?l.build[i].pi+1:n==='dictation'?i*2+2:n==='speak'?(i<3?i*2+1:0):['quiz','gaps','write','talk'].includes(n)?cover():0;
  if(no){const s=div('scn');pane.append(s);scene(s,pane,V.id,no)}}
 bigAll()}
// Word sprint: every new word goes up on the stage
function sprint(){const q=$('#qq'),on=$('.v-blitz .on');if(!q||!on)return;const n=$$(':scope>h2,:scope>p',q);if(!n.length)return;on.replaceChildren(...n);bigAll()}
function group(w,from,name){const g=document.createElement('section');g.className=name;let e=from;do{const nx=e.nextElementSibling;g.append(e);e=nx}while(e&&!e.matches('h2.lh'));return g}
function profil(w){w.dataset.w=1;const head=[...w.children],blocks=[];for(let h;h=$(':scope>h2.lh',w);)blocks.push(group(w,h,'blk'));
 const [who,...rest]=[...w.children],lvl=rest.find(e=>e.matches('section:not(.goal)')),goal=$('.goal',w),nums=$('.nums',w),tips=rest.filter(e=>![lvl,goal,nums].includes(e));
 const p=div('stage pro',[div('on',[div('',[who,lvl]),goal])]),set=blocks.pop();set.classList.add('sets');w.classList.remove('narrow');w.classList.add('wide');
 const page=div('');w.replaceWith(page);w.append(nums,div('cols',[div('blks',blocks),div('',[...tips,set])]));page.append(p,w);p.style.setProperty('--w',X.colour())}
function words(w){w.dataset.w=1;const ul=$('.wl',w),rest=[...w.children].filter(e=>e!==ul);const h=document.createElement('h1');h.textContent='Wortkasten';w.classList.remove('narrow');w.classList.add('wide','box_');
 const right=div('');w.append(div('sd',[h,...rest]),right);if(ul.children.length){right.append(ul);return}
 ul.remove();
 const id=X.current()||X.INDEX[0].id,i=X.INDEX.find(x=>x.id===id),b=document.createElement('a');b.href='#'+id+'-lesen';b.className='stage emp';b.innerHTML=`<div class="scn"></div><div class="on"><h2>${X.esc(i.title)}</h2><p>Lesen und Wörter sammeln</p></div>`;right.append(b);scene($('.scn',b),b,id,i.cover)}
let busy=0;
function arrange(){if(busy||!X||!wide())return;busy=1;try{const m=$('#main'),w=m.firstElementChild,n=X.V.name;
 if(w?.matches('.wrap.ex')&&!w.dataset.w)split(w);
 if(n==='blitz')sprint();
 if(n==='profil'&&w?.matches('.wrap')&&!w.dataset.w)profil(w);
 if(n==='words'&&w?.matches('.wrap')&&!w.dataset.w)words(w);
 if(['topic','fehler','tests','about','konto'].includes(n)&&w?.matches('.wrap')&&!w.dataset.w){w.dataset.w=1;w.insertAdjacentHTML('afterbegin',backBtn('Zurück'))}
 const d=$('.pn .dots');if(d&&!d.dataset.w){d.dataset.w=1;$$('i',d).forEach((e,i)=>{e.dataset.w='dot';e.dataset.i=i})}
}finally{busy=0}}
new MutationObserver(arrange).observe($('#main'),{childList:true,subtree:true});

/* ---------- the word panel opens beside the word instead of at the bottom ---------- */
const sh=$('#sheet');
function place(){if(sh.hidden||!wide()){sh.style.cssText='';return}const a=$('.w.on')||$('.hot.on');if(!a)return;const r=a.getBoundingClientRect(),W=sh.offsetWidth,g=14,B=$('.pn')?.getBoundingClientRect().top||innerHeight,T=$('#top').offsetHeight+8;
 sh.style.maxHeight=B-T-8+'px';const H=sh.offsetHeight,under=B-r.bottom-g>=H,over=r.top-g-T>=H;let x=r.left+r.width/2-W/2,y;
 if(under)y=r.bottom+g;else if(over)y=r.top-g-H;else{y=Math.max(T,Math.min(B-H-8,r.top+r.height/2-H/2));const c=a.closest('.de'),l=c?c.getBoundingClientRect().left+4:r.left; // a tall panel covers the drawing, never the sentence
  x=l-g-W>=12?l-g-W:r.right+g}
 sh.style.left=Math.max(12,Math.min(innerWidth-W-12,x))+'px';sh.style.top=y+'px'}
new MutationObserver(place).observe(sh,{attributes:true,attributeFilter:['hidden'],childList:true});

/* ---------- mouse and keyboard ---------- */
// Links work like links: a new tab with Ctrl, Cmd or Shift, otherwise the page changes without loading
document.addEventListener('click',e=>{const a=e.target.closest('a[data-a]');if(a){if(e.ctrlKey||e.metaKey||e.shiftKey)e.stopPropagation();else e.preventDefault()}
 const w=e.target.closest('[data-w]'),k=w?.dataset.w;if(k==='dot')X.turn(+w.dataset.i-(X.V.pos||0));
 if(k==='clear'){find='';$('#fnd').value='';list();$('#fnd').focus()}
 if(k==='sc'){X.go('read',{id:X.V.id});const p=$('#pages');p?.scrollTo({left:w.dataset.i*p.clientWidth,behavior:'instant'})}},true);
document.addEventListener('input',e=>{if(e.target.id==='fnd'){find=e.target.value;list()}});
// 1 to 9 choose an answer, Enter goes on, Ctrl+Enter checks a text, the space bar reads a scene aloud
document.addEventListener('keydown',e=>{if(!wide()||!X||e.altKey||e.repeat)return;const t=e.target,typing=/INPUT|TEXTAREA|SELECT/.test(t.tagName),ex=$('.split .ex');
 if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&t.tagName==='TEXTAREA'){$('.btn:not(.alt):not(:disabled)',ex||document)?.click();return}
 if(typing||e.ctrlKey||e.metaKey||!$('#over').hidden)return;const idle=!t.closest('button,a,summary')||t.disabled;
 if(/^[1-9]$/.test(e.key)&&ex&&X.V.name!=='pairs'){const o=$$('.opt:not([hidden]),.pict',ex)[e.key-1];if(o&&!o.disabled){e.preventDefault();o.click()}}
 else if(e.key==='Enter'&&idle&&ex){const b=$('.btn:not(.alt):not(:disabled)',ex);if(b){e.preventDefault();b.click()}}
 else if(e.key===' '&&idle&&X.V.name==='read'&&!t.closest('.hot')){const b=$('#al');if(b&&b.offsetParent&&getComputedStyle(b).visibility==='visible'){e.preventDefault();b.click()}}});

let was=wide(),rt=0;
addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(!X)return;const now=wide();cls();if(now!==was){was=now;const n=X.V.name;X.closeSheet();if(FREE.includes(n)||n==='read')X.render()}else{bigAll();place()}},120)});
document.fonts?.ready.then(bigAll);
window.ProfiWeb={init:x=>{X=x},top,list,text,max:()=>wide()?Math.round(Math.min(26,Math.max(20,innerWidth/60))):0,view:n=>wide()?{home,story,krimi}[n]:null};
}}
