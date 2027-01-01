{
// The website's own desktop design (web.js). The Android app doesn't contain it, so there WEB is undefined and nothing changes.
const WEB=window.ProfiWeb;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const strip=s=>s.replace(/\{\{|\}\}/g,'');
const norm=s=>String(s).toLowerCase().replace(/[^a-zäöüß]/g,'');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const trim=w=>w.replace(/^[^\p{L}0-9]+|[^\p{L}0-9]+$/gu,'');
const DAY=864e5, day=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const back=n=>{const d=new Date();d.setHours(12);d.setDate(d.getDate()-n);return d};

/* ---------- icons ---------- */
const I=(d)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ic={
 lock:I('<path d="M5 11H19V21H5ZM8 11V7Q8 3 12 3Q16 3 16 7V11"/>'),lens:I('<path d="M10 3Q17 3 17 10Q17 17 10 17Q3 17 3 10Q3 3 10 3ZM15 15L21 21"/>'),back:I('<path d="M15 4L7 12L15 20"/>'),next:I('<path d="M9 4L17 12L9 20"/>'),
 book:I('<path d="M12 6Q8 3 3 4V19Q8 18 12 21Q16 18 21 19V4Q16 3 12 6ZM12 6V21"/>'),
 bolt:I('<path d="M13 2L5 14H11L10 22L19 9H13Z"/>'),
 box:I('<path d="M3 9H21V20H3ZM5 9L7 4H17L19 9M9 13H15"/>'),
 flame:I('<path d="M12 2Q13 7 17 10Q20 14 18 18Q16 22 12 22Q7 22 5.500 18Q4 13 8 9Q8 12 10 13Q10 7 12 2Z"/>'),
 bag:I('<path d="M4 8H20V19H4ZM9 8V5H15V8M4 13H20"/>'),
 say:I('<path d="M4 9H8L13 5V19L8 15H4ZM16.500 9Q18.500 12 16.500 15M19 6.500Q23 12 19 17.500"/>'),
 check:I('<path d="M4 13L10 19L20 6"/>'),q:I('<path d="M8 9Q8 5 12 5Q16 5 16 8.500Q16 11 12 13V15M12 19V19.200"/>'),
 gap:I('<path d="M3 8H9M15 8H21M10 11H14M3 16H21"/>'),bricks:I('<path d="M3 5H13V11H3ZM15 5H21V11H15ZM3 13H9V19H3ZM11 13H21V19H11Z"/>'),
 snd:I('<path d="M4 9H8L13 5V19L8 15H4ZM16.500 9Q18.500 12 16.500 15M19 6.500Q23 12 19 17.500"/>'),mute:I('<path d="M4 9H8L13 5V19L8 15H4ZM17 9.500L22 14.500M22 9.500L17 14.500"/>'),vib:I('<path d="M8 4H16V20H8ZM4 8V16M20 8V16M1 10V14M23 10V14"/>'),still:I('<path d="M8 4H16V20H8ZM4 20L20 4"/>'),
 talk:I('<path d="M3 5H21V16H12L7 21V16H3ZM8 10.5H8.010M12 10.500H12.010M16 10.500H16.010"/>'),mic:I('<path d="M12 3Q15 3 15 6V11Q15 14 12 14Q9 14 9 11V6Q9 3 12 3ZM5 11Q5 18 12 18Q19 18 19 11M12 18V22"/>'),
 me:I('<path d="M12 3Q16 3 16 7.500Q16 12 12 12Q8 12 8 7.500Q8 3 12 3ZM4 21Q4 15 12 15Q20 15 20 21Z"/>'),play:I('<path d="M7 4L20 12L7 20Z"/>'),pause:I('<path d="M8 5V19M16 5V19"/>'),
 again:I('<path d="M5 12Q5 5 12 5Q17 5 19 9M19 4V9H14M19 12Q19 19 12 19Q7 19 5 15M5 20V15H10"/>'),
 pen:I('<path d="M4 20L5 15L16 4L20 8L9 19Z"/>'),stop:I('<path d="M7 7H17V17H7Z"/>'),x:I('<path d="M6 6L18 18M18 6L6 18"/>'),lang:I('<path d="M3 5H13M8 3V5M11 5Q10 11 4 14M5 8Q7 12 12 13M12 21L16.500 10L21 21M13.500 17.500H19.500"/>')};

/* ---------- saved progress ---------- */
const KEY='wortschatz_app_v1';
const fresh=()=>({v:1,done:{},words:{},days:{},best:{},text:{},sk:{},hit:{}});
let S=fresh(), dev='d';
try{dev=localStorage.getItem(KEY+'_dev')||Math.random().toString(36).slice(2,8);localStorage.setItem(KEY+'_dev',dev);
 S=merge(fresh(),JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
// Two devices can both add progress: keep the larger value everywhere, and the newer version of a word or text.
function merge(a,b){
 // Starting over sets a new `e`. The newer start wins whole, so an old copy elsewhere can't bring the progress back.
 const ea=a.e||0,eb=b.e||0;if(ea>eb)return a;if(eb>ea)a={...fresh(),e:eb};
 const o=JSON.parse(JSON.stringify(a));
 for(const k of['done','days','sk','hit'])for(const i in b[k]||{}){o[k][i]=o[k][i]||{};for(const j in b[k][i])o[k][i][j]=Math.max(o[k][i][j]||0,b[k][i][j])}
 for(const i in b.best||{})o.best[i]=Math.max(o.best[i]||0,b.best[i]);
 for(const k of['words','text'])for(const i in b[k]||{})if(!o[k][i]||b[k][i].t>o[k][i].t)o[k][i]=b[k][i];
 return o}
let cloud=null,timer=0,busy=false;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}clearTimeout(timer);timer=setTimeout(push,1500);clearTimeout(rt);rt=setTimeout(remind,900)}
async function push(){if(SY.on)return soon();if(!cloud)return;if(busy){timer=setTimeout(push,1500);return}busy=true;try{await cloud.set(JSON.parse(JSON.stringify(S)))}catch(e){}busy=false}
// Takes in what another device has stored and shows it, unless the learner is in the middle of something.
function adopt(o){const before=JSON.stringify(S);S=merge(S,o);if(INDEX.length&&ST[INDEX.at(-1).id])repair();if(JSON.stringify(S)===before)return;
 try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(!INDEX.length||!ST[INDEX.at(-1).id])return;if(['home','words','play','profil'].includes(V.name)&&!V.nm&&$('#main').scrollTop<40&&!$('details[open]'))render();else top_()}
// With an account: read, merge, write back if anything is new. Runs at the start, a few seconds after something was learned, and when the app comes back to the front.
const same=(a,b)=>{const f=x=>x&&typeof x==='object'&&!Array.isArray(x)?Object.fromEntries(Object.keys(x).sort().map(k=>[k,f(x[k])])):Array.isArray(x)?x.map(f):x;return JSON.stringify(f(a))===JSON.stringify(f(b))};
let sy={st:'',at:+localStorage.getItem(KEY+'_at')||0},late_=0,run=null,open=false;
function soon(ms=2500){open=true;clearTimeout(late_);late_=setTimeout(syncNow,ms)}
function syncNow(){clearTimeout(late_);if(!SY.on||!SY.me()?.rt)return Promise.resolve();
 return run=run||(async()=>{const who=SY.me().uid;open=false;try{for(let i=0;;i++){const r=await SY.load();if(SY.me()?.uid!==who)return;if(r)adopt(r.s);if(r&&same(r.s,S))break;
   const s=JSON.stringify(S);if(s.length>880000)throw{code:'big'};try{await SY.store(s,r?.at);break}catch(e){if(e.code!=='old'||i>3)throw e}}
  sy={st:'',at:Date.now()};try{localStorage.setItem(KEY+'_at',sy.at)}catch(e){}}catch(e){sy.st=e.code||'no';open=true;if(sy.st==='net')late_=setTimeout(syncNow,6e4)}
 })().finally(()=>{run=null;const e=$('#sy');if(e)e.outerHTML=syLine();if(open&&!sy.st)soon()})}
addEventListener('online',()=>syncNow());document.addEventListener('visibilitychange',()=>{if(document.hidden?open:open||Date.now()-sy.at>2e4)syncNow()});
// Signing in. A device that never had an account adds its progress to the account. One that belonged to somebody else puts that progress aside until they come back.
function joined(uid,r){const own=localStorage.getItem(KEY+'_own');if(own&&own!==uid){localStorage.setItem(KEY+'_'+own,JSON.stringify(S));let o=null;try{o=JSON.parse(localStorage.getItem(KEY+'_'+uid))}catch(e){}S=o||fresh();localStorage.removeItem(KEY+'_'+uid)}
 else if(!own&&r){S={...S};if(r.s.e)S.e=r.s.e;else delete S.e}
 localStorage.setItem(KEY+'_own',uid);try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}shown=null}
(async()=>{try{
 if(!window.claude?.use)return;
 const [db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;
 const id=await user.id();if(!id)return;
 const doc=db.doc('data/users/'+id+'/progress');
 doc.onSnapshot(s=>{if(s.exists&&s.metadata?.fromCache){S=merge(S,s.data());return}if(s.metadata?.fromCache)return;
  const first=!cloud;cloud=doc;if(s.exists)adopt(s.data());
  if(first&&JSON.stringify(S)!==JSON.stringify(s.exists?s.data():null))save()},()=>{});
}catch(e){}})();

/* ---------- points, levels, streak ---------- */
const goals=()=>read_('_goal',{h:[]}).h,goalOf=(d=day())=>goals().filter(x=>x[0]<=d).at(-1)?.[1]||20,met=d=>pts(d)>=goalOf(d);
const LEVELS=[[0,'Erste Worte'],[80,'Satz für Satz'],[250,'Im Fluss'],[550,'Zwischen den Zeilen'],[1000,'Eigene Stimme'],[1800,'Feiner Ton'],[3200,'Sprachgefühl'],[5500,'Wortgewandt'],[9000,'Meisterhaft'],[14000,'Profi']];
const pts=d=>Object.values(S.days[d]||{}).reduce((a,b)=>a+b,0);
const total=()=>Object.keys(S.days).reduce((a,d)=>a+pts(d),0);
const level=(x=total())=>{let i=0;while(LEVELS[i+1]&&x>=LEVELS[i+1][0])i++;return i};
// One missed day a week is forgiven, so a single gap doesn't end the streak.
function streak(off=0){const D=i=>day(back(i-off));let n=0,rest=-9,rests=[],i=met(D(0))?0:1;
 for(;;i++){if(met(D(i)))n++;else if(n&&i-rest>=7&&met(D(i+1))){rest=i;rests.push(D(i))}
  else if(!n&&i===1&&met(D(2))){rest=1;rests.push(D(1))}else break}
 return{n,rests}}
let tt=0;
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),1500)}
// `src` is where the points come from: they fly from there to the number in the bar.
let shown=null,src=null,combo=0;
const cols=()=>[colour(),'#fff','#e5312b','#8fd3f4','#ffd84d'],later=(f,ms)=>FX.calm()?f():setTimeout(f,ms);
const ptsAt=()=>$('#top [data-pts]');
function award(n,quiet){if(!n)return;const old=total(),l=level(),p=pts(day()),d=day(),from=FX.mid(src),goal=p<goalOf()&&p+n>=goalOf();src=null;
 (S.days[d]=S.days[d]||{})[dev]=(S.days[d][dev]||0)+n;save();
 if(FX.calm()){top_();if(!quiet&&!goal)toast('+'+n+(n===1?' Punkt':' Punkte'))}
 else{shown??=old;top_();FX.fly('+'+n,from,ptsAt,()=>{const to=total(),a=shown??to;FX.count(a,to,350,v=>{shown=v===to?null:v;const e=ptsAt();if(e)e.firstChild.textContent=v+' P'});FX.pop(ptsAt()?.firstChild,1.35)})}
 if(level()>l)return later(levelUp,1000);
 if(goal)later(()=>{toast('Tagesziel geschafft!');const f=$('#top .fl');FX.pop(f,1.8);FX.both('win');FX.burst(...FX.mid(f),26,cols(),.9)},800)}
// Every answer gives a sign at once: sound, vibration and movement. Several right ones in a row climb the scale.
function feel(ok,el){src=el;if(!ok){combo=0;FX.both('bad');FX.shake(el);return}
 combo++;FX.play('good',combo);FX.buzz('good');FX.pop(el);FX.burst(...FX.mid(el),12+Math.min(combo,6)*2,cols(),.8);$('.steps .n')?.classList.add('hit');if([3,5,10,15,20].includes(combo))FX.pill(combo+' in Folge!')}
// Full points the first time an item is solved, one point for repeating it.
function solve(id,item,n){const d=S.done[id]=S.done[id]||{};const f=!d[item];d[item]=1;award(f?n:1)}
function levelUp(){const o=$('#over');o.innerHTML=`<p>Neue Stufe</p><p class="big">${level()+1}</p><h2>${LEVELS[level()][1]}</h2><p>${total()} Punkte gesammelt</p><button class="btn" data-a="close">Weiter</button>`;o.hidden=false;o.querySelector('button').focus();FX.both('level');FX.pop(o.querySelector('.big'),1.5);for(const[i,x]of[.5,.2,.8].entries())later(()=>FX.burst(innerWidth*x,innerHeight*.35,34,cols(),1.5),i*260)}

/* ---------- skills: what was trained, counted per day ---------- */
const SKILL={h:'Hören',read:'Lesen',q:'Lesen',mine:'Wortschatz',g:'Grammatik',b:'Grammatik',j:'Schreiben',d:'Hören',p:'Sprechen',o:'Sprechen',w:'Schreiben'};
const WEEK={'Hören':18,'Lesen':20,'Sprechen':8,'Schreiben':4,'Wortschatz':50,'Grammatik':30}; // two stories a week
function train(s,n=1){const d=day(),k=dev+'.'+s;(S.sk[d]=S.sk[d]||{})[k]=(S.sk[d][k]||0)+n;save()}
// Right and wrong answers per kind of exercise
function score(k,ok){const h=S.hit[k]=S.hit[k]||{};for(const x of ok?['n','ok']:['n'])h[dev+'.'+x]=(h[dev+'.'+x]||0)+1;if(combo+1>(S.best.c||0)&&ok)S.best.c=combo+1;save()}
const tallied=(k,x)=>Object.entries(S.hit[k]||{}).reduce((a,[i,v])=>a+(i.endsWith('.'+x)?v:0),0);
const trained=(s,n=7)=>{let x=0;for(let i=0;i<n;i++)for(const[k,v]of Object.entries(S.sk[day(back(i))]||{}))if(k.endsWith('.'+s))x+=v;return x};

/* ---------- speech ---------- */
const synth=window.speechSynthesis;let voice=null;
// Browser voices, the natural ones first. The choice stays on this device, because every device has other voices.
const VK='wortschatz_app_v1_voice',webVoices=()=>{const v=synth.getVoices().filter(v=>/^de/i.test(v.lang)),d=v.filter(x=>/de.DE/i.test(x.lang)),g=x=>+/natural|neural|enhanced|premium|google/i.test(x.name);return(d.length?d:v).sort((a,b)=>g(b)-g(a)).slice(0,8)};
const findVoice=()=>{try{const v=webVoices(),w=localStorage.getItem(VK);voice=v.find(x=>x.voiceURI===w)||v[0]||null}catch(e){}};
const voices=()=>{try{return APP?JSON.parse(APP.voices?.()||'[]'):synth?(findVoice(),webVoices().map(v=>({n:v.voiceURI,on:v.voiceURI===voice?.voiceURI}))):[]}catch(e){return[]}};
window.wortVoices=()=>{if(V.name==='profil'&&!V.nm){const y=$('#main').scrollTop;render();$('#main').scrollTop=y}};
if(synth){findVoice();try{synth.addEventListener('voiceschanged',findVoice)}catch(e){}}
const APP=window.WortApp;let sid=0,sdone=null,sat=null,au=null,cps=14;window.wortSaid=i=>{if(i===sid&&sdone){const f=sdone;sdone=null;f()}};window.wortAt=(i,c)=>{if(i===sid)sat?.(c)};
function say(t,rate=.92,end,at){
 if(APP){sdone=end||null;sat=at||null;if(!APP.say(t,rate,++sid)){sdone=null;toast('Keine deutsche Stimme auf diesem Gerät');return false}return true}
 if(!synth){toast('Vorlesen geht auf diesem Gerät nicht');return false}
 findVoice();if(!voice&&synth.getVoices().length){toast('Keine deutsche Stimme auf diesem Gerät');return false}
 synth.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';if(voice)u.voice=voice;u.rate=rate;if(end)u.onend=u.onerror=end;if(at)u.onboundary=e=>at(e.charIndex);synth.speak(u);return true}
function hush(){const a=au;au=null;if(a){clearInterval(a.k);a.off?.()}sdone=sat=null;try{APP?APP.hush():synth.cancel()}catch(e){}}
// Reads several sentences one after the other and reports how far it is. The voice tells us little about time,
// so the position is estimated from its measured speed and corrected at every word (where reported) and sentence.
function playAll(parts,j,cb){hush();const me=au={off:cb.off},len=parts.map(x=>x.length),all=len.reduce((a,b)=>a+b,0),rate=.92*speed();let top=0;
 const tick=()=>{if(au!==me||j>=len.length)return;const pos=Math.min(len[j]*.98,me.c+(Date.now()-me.t)/1000*cps*rate);top=Math.max(top,(len.slice(0,j).reduce((a,b)=>a+b,0)+pos)/all);cb.tick?.(top,(1-top)*all/cps/rate)};
 const nx=()=>{if(au!==me)return;if(j>=len.length){hush();cb.end?.();return}
  cb.part?.(j);me.c=0;const t0=me.t=Date.now();tick();
  if(!say(parts[j],rate,()=>{if(au!==me)return;const s=(Date.now()-t0)/1000;if(s>1)cps=Math.max(7,Math.min(26,(cps+len[j]/s/rate)/2));j++;nx()},c=>{if(c>0){me.c=c;me.t=Date.now()}}))hush()};
 me.k=setInterval(tick,100);nx()}
// The player of every listening exercise: play and pause, a line with the time left, 1x, 1.25x or 1.5x
const secs=n=>Math.max(1,Math.round(n))+' s';
function player(parts){const k=parts.join(' ');if(V.au?.k!==k)V.au={k,p:parts,j:0,f:0};const a=V.au,n=k.length/cps/.92/speed();
 return`<div class="pl"><button class="play" id="plb" data-a="plp" data-t="${esc(k)}" aria-label="Anhören">${ic.play}</button><div><div class="bar"><i id="pli" style="width:${a.f*100}%"></i></div><p class="d" id="plt">${a.f?'Pause':'etwa '+secs(n)}</p></div><button class="ctb sp" data-a="plr" id="plr">${spd()}</button></div>`}
const spd=()=>String(speed()).replace('.',',')+'×',plIcon=on=>{const b=$('#plb');if(b){b.innerHTML=on?ic.pause:ic.play;b.setAttribute('aria-label',on?'Pause':'Anhören')}},plSay=(f,t)=>{const i=$('#pli');if(i){i.style.width=f*100+'%';$('#plt').textContent=t}};
function playIt(){const a=V.au;V.heard=1;playAll(a.p,a.j,{part:j=>{a.j=j;a.on=1;if(V.au===a)plIcon(1)},tick:(f,s)=>{a.f=f;if(V.au===a)plSay(f,'noch '+secs(s))},off:()=>{a.on=0;if(V.au===a){plIcon(0);plSay(a.f,'Pause')}},end:()=>{a.j=0;a.f=0;if(V.au===a)plSay(1,'Noch einmal hören?')}})}
const sents=t=>t.split(/(?<=[\p{L}“]{3}[.!?])\s+/u);
const spoken=hw=>hw.replace(/,.*$| \/.*$/,'').replace(/ ?\(.*?\)/g,'').replace(/ ?… ?/g,' … ');

/* ---------- stories ---------- */
let INDEX=[],KRIMI=[],DECK=[],TOPICS=[],VERBS={},SENSES={};const ST={},ART={};
const text=async u=>{const w=await WEB?.text(u);if(w)return w;const r=await fetch(u);if(!r.ok)throw Error(u);return r.text()};
async function art(id,n){return(await(ART[id]=ART[id]||text(`art/${id}.json`).then(JSON.parse).catch(e=>{delete ART[id];throw e})))[n]}
const items=l=>({read:['read'],h:l.paragraphs.map((_,i)=>'h'+i),q:l.mcq.map((_,i)=>'q'+i),g:topicsOf(l.id).flatMap((_,i)=>[0,1,2].map(j=>'m'+(i*3+j))),b:l.build.map((_,i)=>'b'+i),d:dict(l).map((_,i)=>'d'+i),p:['p0','p1','p2','p3'],w:l.writing.map((_,i)=>'w'+i),...(l.task&&{j:holes(l.task).map((_,i)=>'j'+i)}),...(l.talk&&{o:['o0','o1','o2','o3']})});
// Work stories carry one more exercise: an email, minutes or a phone message with gaps.
const holes=t=>t.text.join('\n').match(/\{\{.*?\}\}/g),hasEx=(id,k)=>k==='j'?!!ST[id].task:k!=='o'||!!ST[id].talk;
const topicsOf=id=>TOPICS.filter(t=>t.stories.includes(id)),topic=id=>TOPICS.find(t=>t.id===id);
// Three sentences of a topic belong to each story that uses it.
// Three sentences per story. The A2+ stories come last in the list and repeat the first ones.
const group=(t,id)=>t.stories.indexOf(id)*3%(t.items.length-t.items.length%3),tlevel=t=>t.lv?t.lv:!t.stories.length?'A1/A2':ST[t.stories.find(i=>ST[i])]?.level||'C1';
const share=(id,list)=>list.filter(k=>S.done[id]?.[k]).length/list.length;
const overall=l=>{const v=Object.values(items(l));return v.reduce((a,x)=>a+share(l.id,x),0)/v.length};
// One sentence of 8 to 16 words from each scene: scenes 2, 4, 6 for dictation, 1, 3, 5 for speaking
const picks=l=>l.paragraphs.map(p=>{const o=p.de.map((s,i)=>({t:strip(s),en:p.enS?.[i]})).map(x=>({...x,d:Math.max(0,8-x.t.split(/\s+/).length,x.t.split(/\s+/).length-16)}));return o.sort((a,b)=>a.d-b.d)[0]});
const dict=l=>picks(l).filter((_,i)=>i%2),repeatable=l=>picks(l).filter((_,i)=>i%2===0);
const meaning=e=>e.split(' · ')[0];
const stem=k=>{const w=k.split(/[\s,]+/).filter(x=>/^[A-Za-zÄÖÜäöüß]{3,}$/.test(x)&&!/^(der|die|das|sich|etwas|jemanden|jemandem)$/.test(x)).sort((a,b)=>b.length-a.length)[0]||k;const n=norm(w);return n.slice(0,Math.max(4,n.length-3))};
// Every word carries its own entry: p.w[sentence][n] points into l.words; a negative number also means "new at this level".
const at=(l,i,j,n)=>{const k=l.paragraphs[i].w[j][n];return k<0?-k-1:k};
const entry=(l,k)=>({de:l.words[k][0],en:l.words[k][1]});
// Words saved earlier without a meaning get theirs from the stories.
function repair(){let ch=false;for(const[d,w]of words())if(!w.en){for(const i of INDEX){const l=ST[i.id];let hit=null;
  l.paragraphs.forEach((p,a)=>p.de.forEach((s,b)=>strip(s).split(/\s+/).map(trim).filter(Boolean).forEach((x,n)=>{if(!hit&&x===d)hit=entry(l,at(l,a,b,n))})));
  if(hit){if(hit.de!==d)S.words[d]={x:1,t:Date.now()};if(hit.de===d||!has(hit.de))S.words[hit.de]={...w,en:meaning(hit.en),t:Date.now()};ch=true;break}}}
 if(ch)save()}

/* ---------- word box ---------- */
const STEPS=[0,1,3,7,21];
const words=()=>Object.entries(S.words).filter(([,w])=>!w.x);
const has=de=>S.words[de]&&!S.words[de].x;
const learning=()=>words().filter(([,w])=>!w.l),learned=()=>words().filter(([,w])=>w.l);
const due=()=>learning().filter(([,w])=>w.en&&w.due<=Date.now());
// Saved from this story and not asked yet
const newFrom=id=>learning().filter(([,w])=>w.src===id&&w.en&&!w.r&&w.b===1);
function keep(de,en,src,p){if(!has(de)){S.words[de]={en:meaning(en),src:src||'',b:1,due:Date.now(),t:Date.now(),...(p?{p}:{})};save();top_()}}
function drop(de){S.words[de]={x:1,t:Date.now()};save();top_()}
// Five right answers over about a month move a word to "Gelernt"; a wrong one brings it back to the start.
function grade(de,good){const w=S.words[de];if(!w||w.x||good&&w.due>Date.now())return;const l=good&&(w.l||w.b>=5)?1:0,b=good?Math.min(5,w.b+1):1;S.words[de]={...w,b,l,r:1,due:Date.now()+DAY*STEPS[b-1],t:Date.now()};save();top_();return l&&!w.l}
const slip=de=>{if(has(de))grade(de,false)};
// The sentence a word was saved from, or the example that came with a new word
const example=(de,w)=>{if(!w)return;if(w.src==='neu'){const d=DECK.find(d=>d[0]===de);return d&&[d[3],d[4]]}if(!w.p||!ST[w.src])return;const[i,j]=w.p.split('.'),p=ST[w.src].paragraphs[i];return p&&[strip(p.de[j]),p.enS?.[j]]};

/* ---------- daily plan: due words, a few new ones, one grammar topic ---------- */
const note=(k,v)=>{S.text[k]={v,t:Date.now()};save()},read_=(k,d)=>({...d,...(S.text[k]?.v||{})});
const settings=()=>read_('_set',{n:5,l:'B1',snd:1,hap:1}),today_=()=>{const d=read_('_day',{});return d.d===day()?d:{d:day(),n:0,g:0}};
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%99991;return h};
function unseen(){const o=['B1','B2','C1'],s=o.indexOf(settings().l),rank=l=>(o.indexOf(l)-s+3)%3;return DECK.filter(d=>!S.words[d[0]]).sort((a,b)=>rank(a[2])-rank(b[2])||hash(a[0])-hash(b[0]))}
const gs=id=>read_('gr.'+id,{b:0,due:0,next:topic(id)?.stories.length?3:0,saved:0});
// Only topics met before come back here: saved ones first. New topics are introduced by the stories.
function nextTopic(){const now=Date.now();
 const f=t=>{const g=gs(t.id);return g.saved&&g.due<=now?0:g.b&&g.due<=now?1:9};
 const t=TOPICS.slice().sort((a,b)=>f(a)-f(b)||gs(a.id).due-gs(b.id).due)[0];return t&&f(t)<9?t:null}
// No words from beyond the stories while more than one round of reviews is waiting.
function plan(){const d=today_(),late=due().length>20;return{w:shuffle(due().sort((a,b)=>a[1].due-b[1].due).slice(0,20)).map(x=>x[0]),n:late?[]:unseen().slice(0,Math.max(0,settings().n-d.n)),g:d.g?null:nextTopic()}}
const gsteps=id=>{const n=gs(id).next;return[0,1,2].map(j=>({k:'g',t:id,j:(n+j)%9,f:!j,z:j===2}))};
const planText=p=>[p.w.length&&p.w.length+' wiederholen',p.n.length&&p.n.length+' neu',p.g&&(p.w.length+p.n.length?'1 Regel':'eine Regel mit drei Sätzen')].filter(Boolean).join(', ');

/* ---------- units: every visit has one clear job ----------
   Each story gives two units. The first brings new language in (read, listen, understand, keep words),
   the second uses it (grammar, word order, dictation, speaking, writing). Words that are due are a job of their own, with their own button. */
const UNITS=[{n:'Verstehen',t:'Lesen, hören und Neues behalten',s:['read','h','q','mine']},{n:'Anwenden',t:'Das Gelesene selbst benutzen',s:['g','b','j','d','p','o','w']}];
let flow=null;
const mark_=(id,k)=>{(S.done[id]=S.done[id]||{})['x.'+k]=1;save()};
const storyNew=id=>{const l=ST[id],seen=new Set(),o=[];l.paragraphs.forEach((p,i)=>p.w.forEach((ks,j)=>ks.forEach(k=>{if(k>=0||seen.has(k))return;seen.add(k);const e=entry(l,-k-1);if(!S.words[e.de])o.push([e.de,meaning(e.en),l.level,strip(p.de[j]),p.enS?.[j]||'',id,i+'.'+j])})));return o};
const stepDone=(id,u,k)=>!hasEx(id,k)||!!S.done[id]?.['x.'+k]||k!=='mine'&&share(id,items(ST[id])[k])===1;
const unitDone=(id,u)=>UNITS[u].s.every(k=>stepDone(id,u,k));
const storyDone=id=>unitDone(id,0)&&unitDone(id,1);
// The story of the day: the one chosen or begun, else the next one from the chosen starting level.
function current(){const c=read_('_unit',{}).id;if(ST[c]&&!storyDone(c))return c;const at=Math.max(0,INDEX.findIndex(x=>x.level===settings().st));return[...INDEX.slice(at),...INDEX.slice(0,at)].find(x=>x.level!=='A2+'&&!storyDone(x.id))?.id}
const unitOf=id=>unitDone(id,0)?1:0;
function step(){if(!flow)return go('home');const{id,u}=flow,k=UNITS[u].s.find(k=>!stepDone(id,u,k));
 if(!k){const d=today_();note('_day',{...d,u:(d.u||0)+1});return go('unit',{id,u})}
 k==='mine'?session('mine',{id}):go(VIEW[k],{id})}

/* ---------- views ---------- */
let V={name:'home'},tick=0,seq=0;
const TABS=['play','words','profil'],PAGES=[...TABS,'grammatik','fehler','tests','krimi'],FREE=['home',...PAGES,'about','konto','story','topic'];let homeY=0;
function go(name,o={}){if(V.name==='home')homeY=$('#main').scrollTop;clearInterval(tick);hush();mute();closeSheet();if(FREE.includes(name)||name==='unit')flow=null;V={name,...o};
 const h=name==='home'?'':PAGES.includes(name)?name:V.id&&['story','read'].includes(name)?V.id+(name==='read'?'-lesen':''):null;
 if(h!==null&&location.hash.slice(1)!==h)try{history.pushState(null,'',h?'#'+h:'#home')}catch(e){location.hash=h||'home'}
 combo=0;render();$('#main').scrollTop=0;if(name!=='read')FX.enter($('#main').firstElementChild)}
function route(){if(!INDEX.length||!ST[INDEX.at(-1).id])return;const h=location.hash.slice(1),[id,r]=h.split('-');
 flow=null;mute();if(PAGES.includes(h))V={name:h};else if(isK(id))V=kOpen(id)?{name:'read',id}:{name:'krimi'};else if(ST[id])V={name:r==='lesen'?'read':'story',id};else V={name:'home'};
 clearInterval(tick);hush();closeSheet();render();$('#main').scrollTop=0;if(h==='stories')$('#gs').scrollIntoView()}
addEventListener('hashchange',route);addEventListener('popstate',route);
const L=()=>ST[V.id];
const colour=()=>V.name==='konto'?'#8fdcb4':V.id?[...INDEX,...KRIMI].find(x=>x.id===V.id).color:{krimi:SERIES[kSeas()-1]?.c,play:'#ff9a76',grammatik:'#ff9a76',fehler:'#ff9a76',tests:'#ff9a76',words:'#9fb1ff',profil:'#8fdcb4'}[V.name]||'#ffcb2e';
function top_(){const st=settings();FX.on.snd=st.snd;FX.on.hap=st.hap;
 document.documentElement.style.setProperty('--f',colour());APP?.bar('#17151a');
 const s=streak(),deep=!['home',...TABS].includes(V.name);
 $('#top').innerHTML=(deep?`<button class="back" data-a="up" aria-label="Zurück">${ic.back}</button>`:'')+
  `<span class="t">${deep?esc(V.id?L().title:V.title||''):{home:'Profi<small>Deutsch von B1 bis C1</small>',play:'Üben',words:'Wortkasten',profil:'Profil'}[V.name]}</span>`+
  `<button data-a="profil" aria-label="Profil öffnen. Serie: ${s.n} Tage"><span class="fl">${ic.flame}</span>${s.n}</button><button data-a="profil" data-pts aria-label="Profil öffnen. ${total()} Punkte"><span>${shown??total()} P</span></button>`;
 const n=due().length;
 $('#tabs').hidden=deep;
 $('#tabs').innerHTML=[['home','Geschichten',ic.book],['play','Üben',ic.bolt],['words','Wortkasten',ic.box],['profil','Profil',ic.me]].map(([k,t,i])=>`<button data-a="${k}" ${V.name===k?'aria-current="page"':''}>${i}${t}${k==='words'&&n?`<b>${n}</b>`:''}</button>`).join('');WEB?.top(deep,s)}
// The bar shrinks once the page is scrolled and stays small while reading
const slim=()=>{const t=$('#top'),y=$('#main').scrollTop;t.classList.toggle('sm',V.name==='read'||(t.classList.contains('sm')?y>4:y>32))};
$('#main').addEventListener('scroll',slim,{passive:true});
function render(){hush();xlang();top_();const my=++seq;queueMicrotask(slim);const ik=introOf();if(ik&&!window.NOINTRO&&!read_('_in',{})[ik])return intro(ik);(WEB?.view(V.name)||{home,krimi,profil,konto,about,grammatik,fehler,tests,test,tend,unit,hear,speak,talk,story,read,quiz,gaps:grammar,job,topic:topicView,build,dictation,write,play,words:box,blitz,pairs,review,result}[V.name])(my)}
// The first time an exercise is opened, a page says what to expect. After that it goes straight to the exercise.
const INTRO={
 krimi:['lens',['Büro-Serien',['Zum Lesen und Mitfiebern: ein Krimi, ein Drama, eine Romanze und eine Firmenübernahme, je zehn Folgen. Sie wählen, womit Sie anfangen.','Jede Folge stellt eine Frage. Die Antwort steht im Text, wenn Sie genau lesen.','Nach je drei fertigen Geschichten öffnet sich eine weitere Folge.']],['Office series',['Reading for fun: a crime story, a drama, a romance and a company takeover, ten episodes each. You choose where to start.','Every episode asks a question. The answer is in the text, if you read closely.','Another episode opens after every three finished stories.']]],
 heute:['box',['Wortschatz für heute',['Wörter wiederholen, die heute fällig sind.','Ein paar neue Wörter kennenlernen.','Eine Grammatikregel mit drei Sätzen üben.']],['Today’s words',['Review the words that are due today.','Meet a few new words.','Practise one grammar rule with three sentences.']]],
 mix:['gap',['Grammatik gemischt',['Zehn Sätze zu verschiedenen Regeln. Setzen Sie die passende Form ein.','Zu jedem Satz gibt es eine kurze Erklärung, auf Deutsch oder Englisch.']],['Mixed grammar',['Ten sentences on different rules. Fill in the right form.','Every sentence comes with a short explanation, in German or English.']]],
 err:['again',['Meine Fehler',['Regeln und Wörter, die falsch waren, mit anderen Sätzen.','Dreimal richtig, dann ist der Fehler weg.']],['My mistakes',['The rules and words you got wrong, in other sentences.','Three right answers and a mistake is gone.']]],
 blitz:['bolt',['Wort-Blitz',['Sie haben 60 Sekunden. Tippen Sie auf die richtige Bedeutung.','Je mehr Treffer, desto besser Ihr Rekord.']],['Word sprint',['You have 60 seconds. Tap the right meaning.','The more hits, the better your record.']]],
 artikel:['bolt',['Der, die, das',['Sie haben 45 Sekunden. Wählen Sie zu jedem Nomen den Artikel.']],['Der, die, das',['You have 45 seconds. Choose the article for each noun.']]],
 pairs:['bolt',['Paare finden',['Verbinden Sie sechs Wörter mit ihrer Bedeutung, so schnell Sie können.']],['Matching pairs',['Match six words with their meanings as fast as you can.']]],
 test:['check',['Stufentest',['25 Fragen zu Grammatik, Wörtern, Lesen und Hören, etwa 10 Minuten.','Ob eine Antwort richtig war, sehen Sie erst am Ende.','Fehler kommen danach zu „Meine Fehler“.']],['Level test',['25 questions on grammar, words, reading and listening, about 10 minutes.','You only see at the end which answers were right.','Mistakes then go to “Meine Fehler”.']]],
 read:['book',['Lesen',['Lesen Sie Szene für Szene. Wischen Sie zur nächsten.','Unterstrichene Wörter sind neu für diese Stufe. Sie können auf jedes Wort und auf Dinge im Bild tippen.','Unten können Sie sich alles vorlesen lassen.']],['Reading',['Read scene by scene. Swipe to the next one.','Underlined words are new at this level. You can tap any word, and objects in the drawing.','At the bottom you can have everything read aloud.']]],
 hear:['say',['Hören',['Hören Sie einen Satz ohne Text.','Tippen Sie auf die passende Szene oder auf das Wort, das Sie gehört haben.']],['Listening',['Listen to a sentence without seeing it.','Tap the matching scene, or the word you heard.']]],
 quiz:['q',['Fragen',['Fragen zur Geschichte. So merken Sie, ob Sie alles verstanden haben.']],['Questions',['Questions about the story. They show whether you understood everything.']]],
 mine:['box',['Neue Wörter',['Die neuen Wörter dieser Geschichte, eins nach dem anderen.','Sie kommen in den Wortkasten und werden in den nächsten Tagen wiederholt.']],['New words',['The new words from this story, one by one.','They go into your word box (Wortkasten) and come back over the next days.']]],
 gaps:['gap',['Grammatik',['Setzen Sie die richtige Form in den Satz ein.','Danach sehen Sie die Regel dahinter, auf Deutsch oder Englisch, und können sie sich merken.']],['Grammar',['Put the right form into the sentence.','Then you see the rule behind it, in German or English, and can bookmark it.']]],
 build:['bricks',['Sätze bauen',['Tippen Sie die Teile in der richtigen Reihenfolge an.','So wird die deutsche Wortstellung zur Gewohnheit.']],['Sentence building',['Tap the parts in the right order.','This makes German word order a habit.']]],
 job:['bag',['Im Beruf',['Eine E-Mail oder ein Anruf aus der Geschichte, mit Lücken.','Wählen Sie den Ausdruck, der im Beruf passt.']],['At work',['An e-mail or a phone call from the story, with gaps.','Choose the expression that fits at work.']]],
 dictation:['pen',['Diktat',['Hören Sie den Satz und schreiben Sie ihn auf. Sie können ihn so oft hören, wie Sie möchten.']],['Dictation',['Listen to the sentence and write it down. You can play it as often as you like.']]],
 speak:['mic',['Sprechen',['Sprechen Sie Sätze laut nach und hören Sie sich danach selbst an.','Am Ende erzählen Sie eine Szene mit eigenen Worten. Das können Sie als Text ansehen und für eine KI kopieren, die Ihr Deutsch prüft.','Aufnahmen werden nicht gespeichert.']],['Speaking',['Repeat sentences aloud, then listen to yourself.','At the end you retell a scene in your own words. You can see that as text and copy it for an AI tool that checks your German.','Recordings are not stored.']]],
 talk:['talk',['Vortrag',['Reden Sie frei über ein Thema, mit Stichpunkten als Hilfe.','Danach beantworten Sie Fragen, wie in einer Prüfung.']],['Short talk',['Speak freely about a topic, with key points to help you.','Then you answer questions, as in an exam.']]],
 write:['pen',['Schreiben',['Schreiben Sie ein paar eigene Sätze.','Danach vergleichen Sie mit einer Musterantwort oder kopieren den Text für eine KI, die ihn korrigiert.']],['Writing',['Write a few sentences of your own.','Then compare them with a model answer, or copy the text for an AI tool to correct.']]]};
const introOf=()=>{const n=V.name;return n==='review'?(V.mode==='today'?'heute':V.mode==='mine'?'mine':V.mode==='mix'?'mix':V.mode==='err'?'err':''):n==='blitz'?(V.m==='w'?'blitz':'artikel'):INTRO[n]?n:''};
function intro(k){const en=S.text._about?.v==='en',[i,de,eng]=INTRO[k],[t,l]=en?eng:de;
 put(`<div class="wrap narrow ex intro"${en?' lang="en"':''}><span class="av">${ic[i]}</span><h1>${t}</h1><ul class="tick">${l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="row"><button class="btn" data-a="seen" data-k="${k}">${en?'Start':'Los geht’s'}</button><button class="btn alt" data-a="lang" lang="${en?'de':'en'}">${ic.lang} ${en?'Deutsch':'English'}</button></div></div>`)}
const put=h=>{$('#main').innerHTML=h;fitW()};
// Big words get the largest type size at which no word has to be split, nouns with their article even on one line.
// Only what is too long for the smallest size is hyphenated.
const pen=document.createElement('canvas').getContext('2d'),FITS='h1,.q,.nw h2,.sc h2,.unit h2,#sheet h2,.o2 .opt,.o3 .opt',SIZES=[30,22,18,16,13];
window.wortFit=r=>fitW(r);
function fitW(root=document){const all=[...root.querySelectorAll(FITS)],todo=[];all.forEach(e=>{e.style.fontSize=e.style.hyphens=''});
 all.forEach(e=>{const c=getComputedStyle(e),max=parseFloat(c.fontSize),opt=e.matches('.opt'),room=e.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight)-1,t=e.textContent.trim();if(room<40||!t)return;
  const w=(s,z)=>{pen.font=`${c.fontWeight} ${z}px ${c.fontFamily}`;return pen.measureText(s).width},parts=t.split(/\s+|(?<=\p{L}[-/])/u),wide=z=>Math.max(...parts.map(x=>w(x,z))),zs=SIZES.filter(z=>z<=max&&z>=(opt?13:18)),
   z=(!opt&&/^(der|die|das) \S+(, \S+)?$/.test(t)&&zs.find(z=>w(t,z)<=room))||zs.find(z=>wide(z)<=room);todo.push([e,z||zs.at(-1),z?'manual':'auto'])});
 todo.forEach(([e,z,h])=>{e.style.fontSize=`var(--t${SIZES.indexOf(z)+1})`;e.style.hyphens=h})}
const fillArt=(sel,id,n,my)=>art(id,n).then(s=>{if(my!==seq)return;const e=$(sel);if(e){e.innerHTML=s;if(sel==='#hero')FX.blink(e.firstElementChild)}}).catch(()=>{});

const nameOf=k=>ACT.find(a=>a[0]===k)[1];
const weekRow=s=>`<div><div class="week">${[6,5,4,3,2,1,0].map(i=>{const d=back(i),k=day(d),on=met(k),r=s.rests.includes(k);return`<span class="${on?'on':r?'rest':''} ${i?'':'now'}"><i>${on?ic.check:r?'–':''}</i>${['So','Mo','Di','Mi','Do','Fr','Sa'][d.getDay()]}</span>`}).join('')}</div>${[6,5,4,3,2,1].some(i=>s.rests.includes(day(back(i))))?'<p class="d">– Ruhetag: Einer pro Woche ist frei.</p>':''}</div>`;
const nameIs=()=>read_('_name',{n:''}).n;
const LV=()=>[...new Set(INDEX.map(i=>i.level))].sort((a,b)=>a.localeCompare(b));
const chips=(a,list,cur)=>`<div class="fs" role="group" aria-label="Stufe wählen">${list.map(([v,t])=>`<button data-a="${a}" data-v="${v}" aria-pressed="${v===cur}">${t}</button>`).join('')}</div>`;
// First what Profi is and the story of the day, then short ways to everything else, then all stories by level.
function home(my){
 const p=pts(day()),G=goalOf(),fresh_=!total()&&!Object.keys(S.done).length,nm=nameIs(),id=current(),n=today_().u||0,pl=plan();let card='';
 if(id){const i=INDEX.find(q=>q.id===id),u=unitOf(id),U=UNITS[u],ks=U.s.filter(k=>hasEx(id,k)),nx=U.s.find(k=>!stepDone(id,u,k)),begun=ks.some(k=>stepDone(id,u,k));
  card=`<section class="unit" style="--c:${i.color}"><div class="cv" id="uc"></div><div class="tx"><p class="m">${fresh_?'Ihre erste Geschichte':n&&!begun?'Für heute geschafft. Als Nächstes:':'Ihre Geschichte heute'}</p><h2>${esc(i.title)}</h2><div class="steps">${ks.map(k=>`<i class="${stepDone(id,u,k)?'d':k===nx?'n':''}"></i>`).join('')}</div><p class="m">${U.n}, Schritt ${ks.indexOf(nx)+1} von ${ks.length}: ${nameOf(nx)}</p><button class="btn" data-a="unit">${begun?'Weiter':n?'Gleich weitermachen':'Los geht’s'}</button></div></section>`}
 const hi=fresh_?`<h1>Von B1 zum Profi</h1><p>Profi bringt Ihr Deutsch auf C1, für Alltag und Beruf: kurze Geschichten lesen, neue Wörter behalten, selbst sprechen und schreiben.</p><button class="lnk" data-a="about" data-v="en" lang="en">How Profi works, in English</button><p class="d" id="lst">Wo stehen Sie heute?</p><div class="seg big2" role="group" aria-labelledby="lst">${LV().filter(v=>v!=='A2+').map(v=>`<button data-a="start" data-v="${v}" aria-pressed="${(settings().st||'B1')===v}">${v}</button>`).join('')}</div>`
  :`<h1>${nm?'Hallo, '+esc(nm)+'!':'Schön, dass Sie da sind!'}</h1><button class="gl" data-a="profil" aria-label="Tagesziel: ${p} von ${G} Punkten. Profil öffnen"><span class="bar"><i style="width:${Math.min(100,p/G*100)}%"></i></span><span>${p>=G?'Tagesziel geschafft':`heute ${p} von ${G} P`}</span></button>`;
 const tile=(a,i,t)=>`<button data-a="${a}">${ic[i]}<b>${t}</b></button>`;
 put(`<div><div class="band${fresh_?' hello':''}"><div class="wrap">${hi}${card}${fresh_?'':dayWords(pl)}</div></div><div class="wrap" style="padding-top:18px">
 <div class="qk">${tile('words','box','Wortkasten')}${tile('grammatik','gap','Grammatik')}${errText()?tile('fehler','again','Meine Fehler'):tile('play','bolt','Spiele')}</div>
 ${kCard()}
 ${S.text._about?'':`<button class="tip" data-a="about"><span><b>So funktioniert Profi</b><span class="d" lang="en">How it works, also in English</span></span>${ic.next}</button>`}
 <h2 class="lh" id="gs">Geschichten</h2><div id="gl"></div></div></div>`);
 if(id)fillArt('#uc',id,INDEX.find(q=>q.id===id).cover,my);fillArt('#kp',(kNext()||KRIMI.at(-1)).id,1,my);list(my)}
let eye=null;
function list(my=seq){if(WEB?.list(my))return;const c=settings().fl??ST[current()]?.level??'all',job_=i=>ST[i.id].task||ST[i.id].talk,on=INDEX.filter(i=>c==='all'||(c==='job'?job_(i):i.level===c));
 $('#gl').innerHTML=chips('fl',[...LV().map(v=>[v,v]),['job','Beruf'],['all','Alle']],c)+`${c==='A2+'?'<p class="d" style="margin-bottom:12px">Leichte Geschichten zum Auffrischen</p>':''}<section class="cards">${on.slice().sort((a,b)=>a.level.localeCompare(b.level)).map(i=>{const v=Math.round(overall(ST[i.id])*100);return`<button class="sc" style="--c:${i.color}" data-a="story" data-id="${i.id}"><div id="c-${i.id}" data-n="${i.cover}" style="aspect-ratio:4/3"></div><div class="tx"><p class="m">${['all','job'].includes(c)?i.level+' · ':''}${esc(i.theme)}</p><h2>${esc(i.title)}</h2><p class="m">${esc(i.blurb)}</p>${v?`<div class="bar" role="img" aria-label="${v} Prozent"><i style="width:${v}%"></i></div>`:''}</div></button>`}).join('')}</section>${{'B1+':'B1',B2:'B2',C1:'C1'}[c]?`<button class="tip" style="margin-top:22px" data-a="tests"><span><b>Test ${c==='B1+'?'B1':c}</b><span class="d">Am Ende der Stufe: Was sitzt schon?</span></span>${ic.next}</button>`:''}`;
 // drawings load only when they come near the screen
 eye?.disconnect();eye=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;eye.unobserve(e.target);fillArt('#'+e.target.id,e.target.id.slice(2),+e.target.dataset.n,my)}),{root:$('#main'),rootMargin:'700px'});$$('.sc>div:first-child').forEach(e=>eye.observe(e));fitW($('#gl'))}
// The page that explains the app: first the idea in three steps, then every feature, in German or English.
const GUIDE={
 de:{sw:'Read this in English',h:'In kleinen Schritten zu C1',p:'Für alle, die B1 schon können und Deutsch in Alltag und Beruf sicher benutzen wollen.',
  way:[['book','Verstehen','Eine kurze Geschichte lesen, hören und Fragen beantworten.'],['mic','Benutzen','Mit derselben Geschichte schreiben, sprechen und Grammatik üben.'],['again','Behalten','Neue Wörter und Ihre Fehler kommen wieder, bis sie sitzen.']],
  all:'Das alles können Sie tun',go:'Zu den Geschichten',
  parts:[['check','Jeden Tag',['Ganz oben steht Ihre Geschichte für heute. Sie hat zwei Teile: am ersten Tag verstehen, am nächsten selbst benutzen.','Profi führt Sie Schritt für Schritt durch die Übungen. Sie können jederzeit aufhören. „Weiter“ bringt Sie genau zu der Übung, die in dieser Geschichte noch fehlt.','Darunter steht „Wortschatz für heute“: die Wörter, die heute wiederkommen, und ein paar neue.','Lieber eine andere Geschichte? Öffnen Sie sie und tippen Sie auf „Als Tagesgeschichte nehmen“.']],
   ['book','Geschichten lesen',['112 Geschichten mit Zeichnungen, von B1 bis C1, dazu zehn leichte auf A2+ zum Auffrischen. Mit den Knöpfen darüber wählen Sie eine Stufe oder nur den Beruf.','16 davon sind reine Arbeitsgeschichten: Bewerbung, Besprechung, Reklamation, Verhandlung und mehr.','Tippen Sie auf ein Wort oder einen Gegenstand im Bild, dann sehen Sie die Bedeutung. Bei Verben sehen Sie auch die Formen.','Ganze Sätze übersetzen: Text gedrückt halten, markieren und im Menü „Übersetzen“ wählen, wenn eine Übersetzer-App installiert ist.','Unterstrichen sind nur Wörter, die für diese Stufe neu sind.','Unten können Sie sich die Szene vorlesen lassen, in drei Geschwindigkeiten, oder die englische Übersetzung öffnen.']],
   ['talk','Übungen zu jeder Geschichte',['Verstehen: Lesen, Hören, Fragen, neue Wörter.','Anwenden: Grammatik, Sätze bauen, Diktat, Sprechen, Schreiben.','Arbeitsgeschichten haben auch E-Mails und Telefonnotizen, auf C1 dazu einen kurzen Vortrag.','Beim Sprechen nehmen Sie sich auf und hören sich an. Aufnahmen werden nicht gespeichert.','Was Sie frei erzählen, können Sie als Text ansehen und mit fertigem Auftrag in eine KI kopieren. Das Aufschreiben macht die Spracherkennung Ihres Handys. Fehlt ihr das deutsche Sprachpaket, kann sie dafür das Internet benutzen.','Für Ihre Texte gibt es Redemittel und eine Musterantwort. Oder Sie kopieren den Text mit fertigem Auftrag in eine KI Ihrer Wahl.']],
   ['gap','Grammatik',['143 Regeln von A1 bis C1, jede mit einer kurzen Erklärung und Sätzen zum Üben.','Alle Erklärungen gibt es auf Deutsch und auf Englisch. Der Knopf steht bei jeder Erklärung, und Profi merkt sich Ihre Wahl.','Üben Sie eine Regel allein oder zehn gemischte Sätze. Eine Regel, die Sie sich merken, kommt bei „Wortschatz für heute“ wieder.']],
   ['box','Wortkasten',['Hier liegen die Wörter, die Sie sich merken wollen. Jedes Wort aus einer Geschichte kann hinein.','Hat ein Verb eine zweite Bedeutung, sehen Sie, wie die Bedeutungen zusammenhängen, und die Formen passen dazu.','„Wortschatz für heute“ fragt sie morgen und dann immer seltener ab. Fünfmal richtig heißt: gelernt.','„Neue Wörter entdecken“ zeigt über 1.000 Wörter, die in keiner Geschichte stehen.']],
   ['lens','Büro-Serien',['Staffel 1, „Nebenstelle 117“: ein Krimi in zehn Folgen, von B1 bis C1.','Staffel 2, „Wer wird hier Chef?“: ein Drama um Macht, Geld und Gerüchte in zehn Folgen, von B2 bis C1.','Staffel 3, „Nur Kollegen?“: eine Romanze, die schiefgeht, in zehn Folgen auf B2. Sie zeigt, wie man im Gespräch erzählt, wie über andere geredet wird und was am Arbeitsplatz nicht in Ordnung ist.','Staffel 4, „Freundliche Übernahme“: Ein amerikanischer Konzern kauft eine deutsche Firma, in zehn Folgen, von B2 bis C1. Es geht um Kündigung, Betriebsrat, Verhandlungen und Missverständnisse.','In jeder Folge finden Sie einen Hinweis im Text. Sie wählen die Staffel. Die erste Folge ist offen, danach öffnet sich nach je drei fertigen Geschichten eine weitere.']],
   ['again','Meine Fehler',['Regeln und Wörter, die Sie falsch hatten, landen hier von selbst.','Sie üben sie mit anderen Sätzen. Nach dreimal richtig verschwinden sie wieder.']],
   ['q','Stufentest',['Am Ende von B1, B2 und C1: 25 Fragen zu Grammatik, Wörtern, Lesen und Hören.','Danach wissen Sie, was sitzt. Ihre Fehler kommen zu „Meine Fehler“.']],
   ['bolt','Spiele und einzelne Übungen',['Drei schnelle Spiele: Wort-Blitz, Der, die, das und Paare finden.','Oder nur eine Übung, zum Beispiel ein Diktat, wenn Sie wenig Zeit haben.']],
   ['flame','Punkte und Serie',['Richtige Antworten bringen Punkte. Mit genug Punkten zählt der Tag für Ihre Serie.','Wie viele Punkte ein Tag braucht, bestimmen Sie im Profil. Ein freier Tag pro Woche ist erlaubt.','In der Android-App erinnert Profi Sie, bevor die Serie endet, wenn Sie das möchten.']],
   ['me','Profil und Einstellungen',['Ihr Name, Ihr Tagesziel, Ihre Fortschritte und Rekorde.','Hier wählen Sie Töne, Vibration, Vorlesetempo, Stimme, die Sprache der Erklärungen, neue Wörter pro Tag und Ihre Stufe.','Ganz unten können Sie den Fortschritt zurücksetzen und neu anfangen.',...(SY.on?['Mit einem kostenlosen Konto ist Ihr Fortschritt auf allen Geräten gleich. Profi funktioniert auch ohne Konto und ohne Internet.']:['Die Android-App braucht kein Internet. Was Sie lernen, bleibt auf Ihrem Gerät.'])]]]},
 en:{sw:'Auf Deutsch lesen',h:'Small steps to C1',p:'For everyone who already knows B1 and wants to use German with confidence, in daily life and at work.',
  way:[['book','Understand','Read a short story, listen to it and answer questions.'],['mic','Use it','Write, speak and practise grammar with the same story.'],['again','Keep it','New words and your own mistakes come back until they stick.']],
  all:'Everything you can do',go:'Go to the stories',
  parts:[['check','Every day',['Your story for today is at the very top. It has two parts: understand it on the first day, use it yourself on the next.','Profi takes you through the exercises step by step. You can stop at any time. “Weiter” takes you straight to the exercise that is still open in this story.','Below it is “Wortschatz für heute” (today’s words): the words that come back today, and a few new ones.','Prefer another story? Open it and tap “Als Tagesgeschichte nehmen” (make it today’s story).']],
   ['book','Reading stories (Geschichten)',['112 illustrated stories from B1 to C1, plus ten easy ones at A2+ for revision. Use the buttons above them to pick a level, or only work topics (Beruf).','16 of them are pure work stories: applications, meetings, complaints, negotiations and more.','Tap a word, or an object in a drawing, to see what it means. For verbs you also see the forms.','To translate whole sentences, press and hold the text, select it and choose “Translate” in the menu, if a translation app is installed.','Only words that are new at this level are underlined.','At the bottom you can have the scene read aloud, at three speeds, or open the English translation.']],
   ['talk','Exercises for every story',['Understand (Verstehen): reading, listening, questions, new words.','Use (Anwenden): grammar, sentence building, dictation, speaking, writing.','Work stories also have e-mails and phone notes, and a short talk at C1.','When speaking, you record yourself and listen back. Recordings are not stored.','What you say in your own words can be shown as text and copied, with ready-made instructions, into any AI tool. Your phone’s own speech recognition writes it down. Without the German language pack it may use the internet for that.','For your own texts there are useful phrases and a model answer. Or copy the text with ready-made instructions into any AI tool.']],
   ['gap','Grammar (Grammatik)',['143 rules from A1 to C1, each with a short explanation and practice sentences.','Every explanation comes in German and in English. The button is next to each one, and Profi remembers your choice.','Practise one rule, or ten mixed sentences. A rule you bookmark comes back in “Wortschatz für heute”, your daily practice.']],
   ['box','Word box (Wortkasten)',['The words you want to remember live here. Any word from a story can go in.','If a verb is used in a second meaning, you see how the meanings are linked, and the forms match.','“Wortschatz für heute” asks for them tomorrow and then less and less often. Five right answers mean the word is learned.','“Neue Wörter entdecken” shows more than 1,000 words that are in no story.']],
   ['lens','Office series (Büro-Serien)',['Season 1, “Nebenstelle 117”: a crime story in ten episodes, from B1 to C1.','Season 2, “Wer wird hier Chef?” (Who will be the boss?): a drama about power, money and rumours in ten episodes, from B2 to C1.','Season 3, “Nur Kollegen?” (Just colleagues?): an office romance gone wrong, in ten episodes at B2. It shows how people tell things in conversation, how they talk about others, and what is not acceptable at work.','Season 4, “Freundliche Übernahme” (Friendly takeover): an American corporation buys a German company, in ten episodes from B2 to C1. It is about dismissals, the works council, negotiations and misunderstandings.','Each episode hides a clue in its German. You choose the season. The first episode is open, and another one opens after every three finished stories.']],
   ['again','My mistakes (Meine Fehler)',['Rules and words you got wrong are collected here automatically.','You practise them in other sentences. After three right answers they disappear again.']],
   ['q','Level test (Stufentest)',['At the end of B1, B2 and C1: 25 questions on grammar, words, reading and listening.','It shows what is solid. Your mistakes go to “Meine Fehler”.']],
   ['bolt','Games and single exercises (Üben)',['Three fast games: word sprint, der, die, das and matching pairs.','Or a single exercise, such as one dictation, when you are short of time.']],
   ['flame','Points and streak',['Right answers earn points. With enough points, the day counts towards your streak.','You decide in your profile how many points a day needs. One day off per week is allowed.','In the Android app, Profi can remind you before your streak ends.']],
   ['me','Profile and settings (Profil)',['Your name, daily goal, progress and records.','Here you choose sounds, vibration, reading speed, voice, the language of explanations, new words per day and your level.','At the very bottom you can reset your progress and start again.',...(SY.on?['With a free account, your progress is the same on all your devices. Profi also works without an account and without internet.']:['The Android app needs no internet. What you learn stays on your device.'])]]]}};
function about(){const en=V.en??=S.text._about?.v==='en',G=GUIDE[en?'en':'de'];V.title=en?'How Profi works':'So funktioniert Profi';top_();if(S.text._about?.v!==(en?'en':'de'))note('_about',en?'en':'de');
 put(`<div class="wrap narrow"${en?' lang="en"':''}><button class="btn alt sm" data-a="lang" lang="${en?'de':'en'}">${ic.lang} ${G.sw}</button><h1 style="margin-top:18px">${G.h}</h1><p style="margin-top:8px">${G.p}</p><ol class="how">${G.way.map(([i,t,d])=>`<li><span class="bub">${ic[i]}</span><span><b>${t}</b><span>${d}</span></span></li>`).join('')}</ol>
 <h2>${G.all}</h2><div class="gd">${G.parts.map(([i,t,l])=>`<details><summary>${ic[i]}<b>${t}</b></summary><ul class="tick">${l.map(x=>`<li>${x}</li>`).join('')}</ul></details>`).join('')}</div><button class="btn" data-a="home">${G.go}</button></div>`)}
/* ---------- Büro-Serien: seasons of ten episodes beside the stories (the Krimi, then the drama) ---------- */
// The first episode is open. Each further one needs the one before it and three more finished stories.
const SERIES=[{n:'Nebenstelle 117',c:'#f0503c',t:'Samira fängt in einer neuen Firma an. Ihre Vorgängerin ist verschwunden, und jeder im Büro weiß etwas.',z:['Fall gelöst!','Sie haben die erste Staffel auf Deutsch gelesen.']},
 {n:'Wer wird hier Chef?',c:'#2fa99b',t:'Der alte Chef hört auf, und sein Stuhl ist frei. Mehtap aus dem Versand will ihn, zwei andere auch.',z:['Ende der Staffel','Sie haben die zweite Staffel auf Deutsch gelesen.']},
 {n:'Nur Kollegen?',c:'#ec6a94',t:'Tarek hört etwas, das er nicht hören sollte: Seine Kollegin und der Chef sind ein Paar. Es geht nicht gut aus.',z:['Ende der Staffel','Sie haben die dritte Staffel auf Deutsch gelesen.']},
 {n:'Freundliche Übernahme',c:'#6b9bf0',t:'Ein amerikanischer Konzern kauft eine Waagenfabrik in Göppingen. Yesim soll beide Seiten zusammenbringen und findet einen geheimen Plan.',z:['Ende der Staffel','Sie haben die vierte Staffel auf Deutsch gelesen.']}];
const EACH=3,isK=id=>KRIMI.some(k=>k.id===id),kNo=id=>KRIMI.findIndex(k=>k.id===id),kDone=id=>!!S.done[id]?.clue&&!!S.done[id].read;
// Until 0.19 two stories opened an episode. What was open then stays open.
const read3=()=>INDEX.filter(i=>storyDone(i.id)).length,kOld=()=>{if(!S.text._kr){const n=read3();let i=0;while(KRIMI[i+1]&&kDone(KRIMI[i].id)&&n>=(i+1)*2)i++;note('_kr',i)}return S.text._kr.v};
// The learner picks the season. The first episode is free, then three stories open one more, in any season.
const kGot=()=>KRIMI.filter(k=>kDone(k.id)).length,kWait=()=>kGot()<=kOld()?0:Math.max(0,kGot()*EACH-read3()),kOpen=id=>kDone(id)||(kFo(id)===1||kDone(KRIMI[kNo(id)-1].id))&&!kWait();
// Next up: the season that has been started, otherwise the first one with episodes left.
const kIn=s=>kOf(s).find(k=>!kDone(k.id)),kNext=()=>{const o=SERIES.map((_,i)=>i+1).filter(kIn);return kIn(o.find(s=>kDone(kOf(s)[0].id))||o[0])},kWhen=()=>{const n=kWait();return`nach ${n===1?'einer weiteren Geschichte':n+' weiteren Geschichten'}`};
const kFo=id=>KRIMI.filter(k=>k.s===KRIMI[kNo(id)].s).findIndex(k=>k.id===id)+1,kSeas=()=>V.s||(kNext()||KRIMI.at(-1))?.s||1,kOf=n=>KRIMI.filter(k=>k.s===n);
function kCard(){const k=kNext();return`<button class="kc" data-a="krimi"><span class="kp" id="kp"></span><span class="kt"><b>Büro-Serien</b><span>${!k?'Alle Folgen gelesen':(k.s>1?`Staffel ${k.s}, `:'')+(kOpen(k.id)?`Folge ${kFo(k.id)}: ${esc(k.title)}`:`Folge ${kFo(k.id)} ${kWhen()}`)}</span></span>${ic.next}</button>`}
function krimi(my){V.title='Büro-Serien';top_();const sn=kSeas(),Z=SERIES[sn-1],on=kOf(sn),nx=kIn(sn),lk=nx||on.at(-1);
 put(`<div class="kh"><div id="hero"></div></div><div class="wrap narrow"><div class="seg big2" role="group" aria-label="Staffel">${SERIES.map((x,i)=>`<button data-a="season" data-v="${i+1}" aria-pressed="${i+1===sn}">Staffel ${i+1}</button>`).join('')}</div><h1 style="margin-top:18px">${Z.n}</h1><p style="margin:8px 0 18px">${Z.t}</p><div class="kl">${on.map((k,i)=>{const o=kOpen(k.id),d=kDone(k.id);return`<button class="${k===nx&&o?'nx':d?'dn':''}" data-a="folge" data-id="${k.id}" ${o?'':'disabled'}><i>${i+1}</i><span><b>${esc(k.title)}</b>${d?'':`<span class="d">${o?esc(k.blurb):k===nx?'Öffnet sich '+kWhen():''}</span>`}</span>${d?ic.check:o?ic.next:ic.lock}</button>`}).join('')}</div></div>`);
 fillArt('#hero',lk.id,1,my)}
function clue(){const c=L().clue,d=V.solved,b=(o,i)=>`<button class="opt ${d&&!i?'ok':V.off?.includes(i)?'no':''}" data-a="clue" data-i="${i}" ${d||V.off?.includes(i)?'disabled':''}>${esc(o)}</button>`;V.mix??=shuffle([0,1,2]);
 $('#clue').innerHTML=`<h2>${esc(c.q)}</h2><div class="opts">${V.mix.map(i=>b(c.o[i],i)).join('')}</div><div id="fb">${d?`<div class="fb g"><b>Richtig.</b> ${esc(c.x)}</div><button class="btn" data-a="pg" data-d="1">Wie es weitergeht</button>`:V.off?`<div class="fb b"><b>Lesen Sie noch einmal genau:</b> ${esc(strip(L().paragraphs[c.at[0]].de[c.at[1]]))}</div>`:''}</div>`}
function guess(b){const i=+b.dataset.i,first=!V.off;train('Lesen');score('q',!i);
 if(i){V.off=[...(V.off||[]),i];b.classList.add('no');feel(0,b);const y=V;later(()=>{if(V===y&&V.off&&!V.solved)clue()},420);return}
 V.solved=1;clue();feel(1,$('#clue .opt.ok'));solve(V.id,'clue',first?15:5);$$('.page[hidden]').forEach(p=>p.hidden=false);fit();$('#fb').scrollIntoView({block:'nearest',behavior:'smooth'})}
function kEnd(){const c=KRIMI[kNo(V.id)],n=kIn(c.s)||kNext(),w=newFrom(V.id).length,z=kIn(c.s)?0:SERIES[c.s-1].z,nm=n&&(z?`Staffel ${n.s}, `:'')+(n?`Folge ${kFo(n.id)}`:'');
 return`<h2>${z?z[0]:'Fortsetzung folgt'}</h2><p>${z?z[1]+' ':''}${!n?'':z&&kOpen(n.id)?`„${SERIES[n.s-1].n}“ ${kFo(n.id)>1?'geht weiter':'kann beginnen'}.`:kOpen(n.id)?'Die nächste Folge ist schon offen.':`${nm} öffnet sich ${kWhen()}.`}</p><div class="row" style="justify-content:center">${n&&kOpen(n.id)?`<button class="btn" data-a="folge" data-id="${n.id}">${nm}</button>`:'<button class="btn" data-a="home">Zu den Geschichten</button>'}${w?`<button class="btn alt" data-a="mine">${w===1?'Mein neues Wort üben':`Meine ${w} Wörter üben`}</button>`:''}</div>`}
/* ---------- my mistakes: kept as er.g:<rule> and er.w:<word>, gone after three right answers ---------- */
const er=k=>S.text['er.'+k]?.v;
function missed(k,j,en){const e=er(k);note('er.'+k,{...(en?{en}:{}),m:(e?.m||0)+1,r:0,j:[...new Set([j,...(e?.j||[])])].slice(0,3)})}
function fixed(k){const e=er(k);if(e&&!e.x)note('er.'+k,{...e,r:e.r+1,...(e.r>1?{x:1}:{})})}
const errs=p=>Object.entries(S.text).filter(([k,e])=>k.startsWith('er.'+p)&&e.v&&!e.v.x).map(([k,e])=>({id:k.slice(5),...e.v,t:e.t})).filter(e=>p!=='g:'||topic(e.id)).sort((a,b)=>b.m-a.m||b.t-a.t);
const cnt=(n,a,b)=>n?`${n} ${n===1?a:b}`:'',errText=()=>[cnt(errs('g:').length,'Regel','Regeln'),cnt(errs('w:').length,'Wort','Wörter')].filter(Boolean).join(', ');
const three=e=>`<span class="box" role="img" aria-label="${e.r} von 3 richtig">${[0,1,2].map(i=>`<i class="${i<e.r?'d':''}"></i>`).join('')}</span>`;
function fehler(){V.title='Meine Fehler';top_();const g=errs('g:'),w=errs('w:'),gone=Object.entries(S.text).filter(([k,e])=>k.startsWith('er.')&&e.v?.x).length;
 put(`<div class="wrap narrow"><h1 class="vh">Meine Fehler</h1>${g.length+w.length?`<button class="today" data-a="err"><span><b>Fehler üben</b><span>${errText()}</span></span>${ic.next}</button><p class="d">Was falsch war, sammelt sich hier. Nach dreimal richtig ist es weg.${gone?` Schon geschafft: ${gone}.`:''}</p>`:`<p class="big chk" style="text-align:center;margin:20px 0">${ic.check}</p><h2 style="text-align:center">Keine offenen Fehler</h2><p class="d" style="text-align:center;margin:8px 0">Was Sie in Übungen, Spielen und Tests falsch beantworten, sammelt sich hier von selbst.${gone?` Schon geschafft: ${gone}.`:''}</p>`}
 ${g.length?`<h2 class="lh">Regeln</h2><div class="tps">${g.map(e=>{const t=topic(e.id);return`<button data-a="topic" data-t="${t.id}"><span><b>${esc(two(t.title)[0])}</b><span class="d">${e.m}-mal falsch</span></span>${three(e)}</button>`}).join('')}</div>`:''}
 ${w.length?`<h2 class="lh">Wörter</h2><ul class="wl er">${w.slice(0,40).map(e=>`<li><button class="ic" data-a="say" data-t="${esc(spoken(e.id))}" aria-label="Anhören">${ic.say}</button><span><b>${esc(e.id)}</b><br><span class="d">${esc(e.en||'')}</span></span>${three(e)}</li>`).join('')}</ul>`:''}</div>`)}
/* ---------- level tests ---------- */
const TEST={B1:['B1','B1+'],B2:['B2'],C1:['C1']},PART={g:'Grammatik',w:'Wörter',r:'Lesen',h:'Hören'};let TX=[],paused=null;
const tnote=lv=>read_('test.'+lv,{n:0}),tbest=lv=>S.best['t.'+lv]||0;
function tests(){V.title='Stufentest';top_();
 put(`<div class="wrap narrow"><h1>Was sitzt schon?</h1><p style="margin:8px 0 18px">25 Fragen, etwa 10 Minuten. Ab 70 % ist der Test bestanden.</p>${paused?`<button class="today" data-a="tgo"><span><b>Test ${paused.lv} weitermachen</b><span>Frage ${paused.i+1} von ${paused.q.length}</span></span>${ic.next}</button>`:''}<div class="acts">${Object.entries(TEST).map(([lv,L])=>{const b=tbest(lv),I=INDEX.filter(i=>L.includes(i.level)),all=I.every(i=>storyDone(i.id));return`<button class="${b>=70?'full':''}" data-a="tnew" data-v="${lv}"><span class="bub">${b>=70?ic.check:ic.q}</span><span><b>Test ${lv}</b><span class="d">${b?(b>=70?'bestanden':'noch nicht bestanden'):all?'Sie sind bereit':'am besten nach den Geschichten'}</span></span><span class="d">${b?b+' %':''}</span></button>`}).join('')}</div></div>`)}
// Ten rules, eight words, one text to read and one to hear. Two sets of texts per level take turns.
function tnew(b){const lv=b.dataset.v,n=tnote(lv).n,L=TEST[lv],pk=(a,k)=>shuffle(a).slice(0,k),tx=k=>{const a=TX.filter(t=>t.lv===lv&&t.k===k);return a[n%a.length]},T=l=>TOPICS.filter(t=>tlevel(t)===l);
 const g=(lv==='B1'?[...pk(T('A1/A2'),2),...pk(T('B1'),3),...pk(T('B1+'),5)]:pk(T(lv),10)).map(t=>({k:'g',t:t.id,j:3+(Math.random()*6|0)})),D=DECK.filter(d=>d[2]===lv);
 const w=pk(D,8).map(d=>{const nn=kind({de:d[0]}),o=[];for(const x of shuffle(D))if(o.length<3&&x[0]!==d[0]&&x[1]!==d[1]&&kind({de:x[0]})===nn)o.push(x[1]);return{k:'w',de:d[0],en:d[1],ex:d[3],o:shuffle([d[1],...o])}});
 const q=[...g,...w,...['read','hear'].flatMap(k=>{const t=tx(k);return t.qs.map(x=>({k:k[0],tx:t,q:x.q,ok:x.o[0],o:shuffle(x.o),x:x.x}))})];paused=null;go('test',{lv,q,i:0,no:[]})}
function test(){const s=V.q[V.i],bar=`<div class="steps">${V.q.map((_,i)=>`<i class="${i<V.i?'d':i===V.i?'n':''}"></i>`).join('')}</div><p class="d why"><b>${PART[s.k]}</b> · Frage ${V.i+1} von ${V.q.length}</p>`;V.title='Test '+V.lv;top_();let h,o;
 if(s.k==='g'){const it=topic(s.t).items[s.j];s.ok=it.s.match(/\{\{(.*?)\}\}/)[1];o=shuffle([s.ok,...it.wrong]);h=`<h2>Was passt?</h2><p class="gt">${esc(it.s).replace(/\{\{.*?\}\}([.,:;!?“]*)/,(_,e)=>`<span class="nb"><span class="slot"></span>${e}</span>`)}</p>`}
 else if(s.k==='w'){s.ok=s.en;o=s.o;h=`<h2 class="q" style="padding:4px 0">${esc(spoken(s.de))}</h2><p class="xs" style="text-align:center;margin:-8px 0 0">${esc(s.ex)}</p>`}
 else{o=s.o;h=s.k==='r'?`<div class="mail"><p><b>${esc(s.tx.title)}</b></p>${s.tx.text.map(x=>`<p>${esc(x)}</p>`).join('')}</div><h2>${esc(s.q)}</h2>`:`<p class="soft">${esc(s.tx.title)}</p>${player(s.tx.text)}<h2>${esc(s.q)}</h2>`}
 put(`<div class="wrap narrow ex">${bar}${h}<div class="opts">${o.map(x=>`<button class="opt" data-a="ta" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`)}
// No answer is judged before the end
function ta(b){const s=V.q[V.i];if(s.k==='h'&&!heard())return;s.a=b.dataset.v;train(PART[s.k]==='Wörter'?'Wortschatz':PART[s.k]);FX.both('pick');if(++V.i<V.q.length){render();if(s.k!=='r'||V.q[V.i].k!=='r')$('#main').scrollTop=0;return}
 const q=V.q,lv=V.lv,hit=q.filter(x=>x.a===x.ok).length,p=Math.round(hit/q.length*100),old=tbest(lv);
 q.forEach(x=>{const ok=x.a===x.ok;if(x.k==='g')ok?fixed('g:'+x.t):missed('g:'+x.t,x.j);if(x.k==='w')ok?fixed('w:'+x.de):missed('w:'+x.de,0,x.en)});
 S.best['t.'+lv]=Math.max(old,p);note('test.'+lv,{n:tnote(lv).n+1});paused=null;go('tend',{lv,q,p,hit});src=$('.big');award(hit*2);if(p>=70)later(()=>{FX.both('win');FX.burst(...FX.mid($('.big')),70,cols(),1.5)},300)}
function tend(){const{q,p,lv}=V,bad=q.filter(x=>x.a!==x.ok),nx={B1:'B2',B2:'C1'}[lv];V.title='Test '+lv;top_();
 const say_=x=>x.k==='g'?esc(topic(x.t).items[x.j].s).replace(/\{\{(.*?)\}\}/,'<b>$1</b>'):x.k==='w'?`<b>${esc(x.de)}</b> = ${esc(x.en)}`:`${esc(x.q)} <b>${esc(x.ok)}</b>`,why=x=>{if(x.k!=='g')return esc(x.x||'');const it=topic(x.t).items[x.j];return bi(it.x,it.xe)};
 put(`<div class="wrap narrow ex"><div style="text-align:center;padding-top:20px"><p class="big">${p} %</p><h2 style="margin-top:8px">${p>=70?lv+' bestanden!':'Noch nicht ganz'}</h2><p class="soft" style="margin-top:6px">${p>=85?`${lv} sitzt.${nx?' Weiter mit '+nx+'.':' Sie sind ein Profi.'}`:p>=70?'Ein paar Lücken können Sie noch schließen.':'Üben Sie Ihre Fehler, dann versuchen Sie es noch einmal.'}</p></div>
 <div class="sk">${Object.entries(PART).map(([k,t])=>{const a=q.filter(x=>x.k===k),n=a.filter(x=>x.a===x.ok).length;return`<div class="${n===a.length?'full':''}"><span>${t}</span><div class="bar"><i style="width:${n/a.length*100}%"></i></div><span class="d">${n} / ${a.length}</span></div>`}).join('')}</div>
 ${bad.length?`<details class="lesson"><summary>${bad.length===1?'Ein Fehler':bad.length+' Fehler'} ansehen</summary>${bad.map(x=>`<div class="fb" style="margin-top:10px"><p>${say_(x)}</p><p class="d" style="margin-top:4px">Ihre Antwort: ${esc(x.a)}</p>${why(x)?`<p class="d" style="margin-top:4px">${why(x)}</p>`:''}</div>`).join('')}${bad.some(x=>x.k==='g')?biBtn():''}</details>`:''}
 <div class="row">${errText()?'<button class="btn" data-a="fehler">Meine Fehler üben</button>':''}<button class="btn alt" data-a="tests">Fertig</button></div></div>`)}
/* ---------- reminder: the Android app shows one message a day, only while the day's goal is open ---------- */
const rem=()=>read_('_rem',{on:0,t:'19:00'});let rt=0;
// The messages for the next days are worked out now, because the app is closed when they are shown.
function messages(){const m={},G=goalOf(),t=INDEX.find(i=>i.id===current())?.title;
 for(let k=0;k<8;k++){if(!k&&met(day()))continue;const a=streak(k).n,b=streak(k+1).n,left=G-(k?0:pts(day())),P=left===1?'fehlt noch 1 Punkt':`fehlen noch ${left} Punkte`;
  const x=b<a?`Ihre Serie von ${a===1?'einem Tag':a+' Tagen'} endet heute um Mitternacht. Es ${P}.`:a?`Heute ${P}, dann sind es ${a+1} Tage in Folge.`:t&&(k<4||k===7)?`Ihre Geschichte wartet: ${t}`:'';if(x)m[day(back(-k))]=x}
 return m}
function remind(ask){clearTimeout(rt);if(!APP?.remind||!INDEX.length||INDEX.some(i=>!ST[i.id]))return;const r=rem(),[h,mi]=r.t.split(':').map(Number);APP.remind(JSON.stringify({on:!!r.on,h,m:mi,ask:!!ask,msgs:r.on?messages():{}}))}
window.wortRemind=ok=>{if(ok)return;note('_rem',{...rem(),on:0});toast('Mitteilungen sind nicht erlaubt');if(V.name==='profil')render()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)remind()});
const GL=()=>['A1/A2',...LV().filter(v=>v!=='A2+')],glist=c=>TOPICS.filter(t=>c==='saved'?gs(t.id).saved:tlevel(t)===c);
// Without a choice: the level of the story of the day
const glevel=()=>{const c=settings().fg;return c==='saved'&&!glist(c).length?'B1':c||ST[current()]?.level||'B1'};
function grammatik(){V.title='Grammatik';top_();const now=Date.now(),c=glevel(),on=glist(c),n=on.filter(t=>gs(t.id).b).length;
 put(`<div class="wrap narrow"><h1 class="vh">Grammatik</h1>${chips('fg',[...GL().map(v=>[v,v]),...(glist('saved').length?[['saved','Gemerkt']]:[])],c)}<button class="today" data-a="mix"><span><b>Gemischt üben</b><span>${c==='A1/A2'?'Zehn Sätze zum Auffrischen':'Zehn Sätze aus '+(c==='saved'?'gemerkten Themen':c)}</span></span>${ic.next}</button><p class="d">Oder eine Regel nach der anderen, ${n} von ${on.length} geübt:</p><div class="tps">${on.map(t=>({t,g:gs(t.id)})).map(({t,g})=>`<button data-a="topic" data-t="${t.id}"><span><b>${esc(two(t.title)[0])}</b><span class="d">${bi(two(t.title)[1]||'',t.e[0])}</span></span><span class="d">${g.saved?(g.due<=now?'gemerkt, fällig':'gemerkt'):g.b?'geübt':''}</span></button>`).join('')}</div></div>`)}
const NUM=n=>n.toLocaleString('de-DE');
function profil(){const nm=nameIs(),G=goalOf(),x=total(),l=level(),a=LEVELS[l][0],b=LEVELS[l+1]?.[0],s=streak(),B=S.best,st=settings(),top=Math.max(0,...Object.keys(S.days).map(pts)),lv=[...new Set(INDEX.map(i=>i.level))].sort((a,b)=>a.localeCompare(b)),dn=INDEX.filter(i=>storyDone(i.id));
 const bar=(n,g,t)=>`<div class="bar" role="img" aria-label="${t}"><i style="width:${g?Math.min(100,n/g*100):0}%"></i></div>`,row=(t,n,g,e)=>`<div class="${n>=g?'full':''}"><span>${t}</span>${bar(n,g,`${t}: ${n} von ${g}`)}<span class="d">${e??(n>=g?ic.check:n+' / '+g)}</span></div>`;
 const seg=(k,t,list,cur)=>`<div class="set"><span id="set-${k}">${t}</span><div class="seg" role="group" aria-labelledby="set-${k}">${list.map(([v,n])=>`<button data-a="set" data-k="${k}" data-v="${v}" aria-pressed="${v===cur}">${n}</button>`).join('')}</div></div>`;
 const T=[['q','Fragen'],['h','Hören'],['g','Grammatik'],['b','Sätze bauen'],['j','Im Beruf'],['d','Diktat'],['v','Wörter']].filter(([k])=>tallied(k,'n'));
 put(`<div class="wrap narrow"><section class="who"><span class="av">${ic.me}</span>${V.nm?`<div class="row" style="flex-wrap:nowrap"><input type="text" id="nm" maxlength="30" autocomplete="off" aria-label="Ihr Name" placeholder="Ihr Name" value="${esc(nm)}"><button class="btn" data-a="named">OK</button></div>`:`<h1>Hallo, <button class="nm" data-a="name"${nm?` aria-label="${esc(nm)}, Namen ändern"`:''}>${nm?esc(nm):'wie heißen Sie?'}</button></h1>`}</section>
 <button class="tip gtip" data-a="about">${ic.q}<span><b>So funktioniert Profi</b><span class="d" lang="en">How it works, also in English</span></span>${ic.next}</button>${SY.on?`<button class="tip gtip" data-a="konto">${ic.again}<span><b>${SY.me()?.rt?'Ihr Konto':'Auf jedem Gerät weiterlernen'}</b><span class="d">${SY.me()?SY.me().rt?esc(SY.me().mail):'Bitte neu anmelden':'Mit einem kostenlosen Konto'}</span></span>${ic.next}</button>`:''}
 <section><h2>${LEVELS[l][1]}</h2><div class="bar" style="margin:8px 0"><i style="width:${b?(x-a)/(b-a)*100:100}%"></i></div><p class="d">Stufe ${l+1} von ${LEVELS.length}${b?`, noch ${NUM(b-x)} Punkte bis „${LEVELS[l+1][1]}“`:''}</p></section>
 <section class="goal"><div class="set"><h2>Tagesziel</h2><div class="stp"><button data-a="goal" data-d="-10" aria-label="Weniger" ${G<=10?'disabled':''}>−</button><b>${G} P</b><button data-a="goal" data-d="10" aria-label="Mehr" ${G>=200?'disabled':''}>+</button></div></div><p class="d">So viele Punkte zählen als ein Tag, etwa ${G/5} richtige Antworten.</p>${weekRow(s)}</section>
 <div class="nums">${[[dn.length,dn.length===1?'Geschichte':'Geschichten'],[words().length,'Wörter im Kasten'],[learned().length,'Wörter gelernt'],[TOPICS.filter(t=>gs(t.id).b).length,'Regeln geübt'],[s.n,s.n===1?'Tag in Folge':'Tage in Folge'],[NUM(x),'Punkte']].map(([n,t])=>`<div><b>${n}</b><span class="d">${t}</span></div>`).join('')}</div>
 <h2 class="lh">Letzte sieben Tage</h2><p class="d">Ziel: zwei Geschichten pro Woche.</p><div class="sk">${Object.entries(WEEK).map(([k,g])=>row(k,trained(k),g)).join('')}</div>
 <h2 class="lh">Geschichten</h2><div class="sk">${lv.map(v=>{const i=INDEX.filter(q=>q.level===v);return row(v,i.filter(q=>storyDone(q.id)).length,i.length)}).join('')}</div><h2 class="lh">Büro-Serien</h2><div class="sk">${SERIES.map((x,i)=>row('Staffel '+(i+1),kOf(i+1).filter(k=>kDone(k.id)).length,kOf(i+1).length)).join('')}</div>
 ${Object.keys(TEST).some(tbest)?`<h2 class="lh">Stufentests</h2><div class="sk">${Object.keys(TEST).map(v=>row(v,tbest(v),100,tbest(v)?tbest(v)+' %':'–')).join('')}</div>`:''}
 ${T.length?`<h2 class="lh">Richtige Antworten</h2><div class="sk">${T.map(([k,t])=>{const n=tallied(k,'n'),o=tallied(k,'ok'),q=Math.round(o/n*100);return row(t,q,100,q+' %')}).join('')}</div>`:''}
 <h2 class="lh">Rekorde</h2><dl class="recs">${[['Wort-Blitz',B.w?B.w+' Treffer':'–'],['Der, die, das',B.a?B.a+' Treffer':'–'],['Paare finden',B.p?1000-B.p+' s':'–'],['Richtig in Folge',B.c||'–'],['Bester Tag',top?NUM(top)+' Punkte':'–']].map(([t,v])=>`<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <h2 class="lh">Einstellungen</h2>${seg('snd','Töne',[[1,'an'],[0,'aus']],st.snd)}${FX.canBuzz?seg('hap','Vibration',[[1,'an'],[0,'aus']],st.hap):''}${seg('r','Vorlesetempo',SPEED.map(v=>[v,String(v).replace('.',',')+'×']),speed())}${voiceRow()}${seg('xl','Erklärungen',[['de','Deutsch'],['en','Englisch']],st.xl||'de')}${seg('n','Neue Wörter am Tag',[[0,'0'],[3,'3'],[5,'5'],[10,'10']],st.n)}${seg('st','Ihre Stufe',lv.map(v=>[v,v]),st.st||'B1')}
 ${APP?.remind?`<div class="set"><span id="set-rem">Tägliche Erinnerung</span><div class="seg" role="group" aria-labelledby="set-rem">${[[1,'an'],[0,'aus']].map(([v,t])=>`<button data-a="bell" data-v="${v}" aria-pressed="${rem().on===v}">${t}</button>`).join('')}</div></div>${rem().on?`<div class="set"><label for="rt">Uhrzeit</label><input type="time" id="rt" value="${rem().t}"></div>`:''}`:''}
 <button class="btn alt danger" style="margin-top:20px" data-a="wipe">Fortschritt zurücksetzen</button></div>`)}
// Tapping a number chooses the voice and lets it say a sentence.
function voiceRow(){const v=voices(),more=!!APP?.moreVoices;if(v.length<2&&!more)return'';
 return`<div class="set"><span id="set-vo">Stimme</span>${v.length>1?`<div class="seg vo" role="group" aria-labelledby="set-vo">${v.map((x,i)=>`<button data-a="voice" data-n="${esc(x.n)}" aria-label="Stimme ${i+1}" aria-pressed="${!!x.on}">${i+1}</button>`).join('')}</div>`:''}${more?'<button class="lnk" data-a="mvoice">Weitere Stimmen laden</button>':''}</div>`}
function wipe(){const o=$('#over');o.innerHTML=`<h2>Ganz neu anfangen?</h2><p>Name, Punkte, Serie, Wortkasten, Texte und Rekorde werden gelöscht, auf allen Ihren Geräten. Das geht nicht rückgängig.</p><button class="btn" data-a="close">Abbrechen</button><button class="btn alt" data-a="wiped">Ja, alles löschen</button>`;o.hidden=false;o.querySelector('button').focus()}
/* ---------- account ---------- */
const ERR={net:['Keine Verbindung. Bitte versuchen Sie es später noch einmal.','No connection. Please try again later.'],mail:['Bitte prüfen Sie die E-Mail-Adresse.','Please check the e-mail address.'],EMAIL_EXISTS:['Mit dieser Adresse gibt es schon ein Konto. Melden Sie sich an.','There is already an account with this address. Please sign in.'],
 wrong:['E-Mail oder Passwort stimmt nicht.','The e-mail address or password is wrong.'],short:['Das Passwort braucht mindestens acht Zeichen.','The password needs at least eight characters.'],TOO_MANY_ATTEMPTS_TRY_LATER:['Zu viele Versuche. Bitte warten Sie ein paar Minuten.','Too many attempts. Please wait a few minutes.'],no:['Das hat leider nicht geklappt. Bitte versuchen Sie es später noch einmal.','That did not work. Please try again later.']};
const errOf=c=>ERR[c]||(/INVALID_LOGIN|INVALID_PASSWORD|EMAIL_NOT_FOUND|USER_DISABLED/.test(c)?ERR.wrong:/EMAIL/.test(c)?ERR.mail:/WEAK/.test(c)?ERR.short:ERR.no);
const clockOf=t=>(day(t)===day()?'heute':new Date(t).toLocaleDateString('de-DE',{day:'numeric',month:'long'}))+', '+new Date(t).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'});
function syLine(){const x=sy.st==='net'?bi('Gerade keine Verbindung. Ihr Fortschritt wird später gesichert.','No connection right now. Your progress will be saved later.'):sy.st==='big'?bi('Ihr Fortschritt ist zu groß für den Speicher.','Your progress is too large to store.'):sy.st&&sy.st!=='again'?bi(...ERR.no):sy.at?bi('Zuletzt gesichert: '+clockOf(sy.at),'Last saved: '+clockOf(sy.at).replace('heute','today')):bi('Wird gesichert …','Saving …');return`<p class="d" id="sy" role="status">${x}</p>`}
function konto(){V.title='Konto';top_();const m=SY.me(),neu=!!V.neu,f=(id,t,type,ac,v='')=>`<label for="${id}">${t}</label><input type="${type}" id="${id}" autocomplete="${ac}" autocapitalize="none" spellcheck="false" value="${esc(v)}">`,er=V.er?`<p class="fb b" role="alert">${bi(...errOf(V.er))}</p>`:V.ok?`<p class="fb g" role="status">${bi(...V.ok)}</p>`:'';
 if(m?.rt&&!V.del)return put(`<div class="wrap narrow kto"><h1>Ihr Konto</h1><p>${esc(m.mail)}</p>${syLine()}<p>${bi('Melden Sie sich auf Ihren anderen Geräten mit derselben Adresse an. Dann ist Ihr Fortschritt überall gleich.','Sign in on your other devices with the same address. Your progress will then be the same everywhere.')}</p><button class="btn" data-a="kout">Abmelden</button><button class="btn alt danger" data-a="kdel">Konto löschen</button></div>`);
 if(V.del)return put(`<form class="wrap narrow kto" data-f="kerase"><h1>Konto löschen?</h1><p>${bi('Ihr Konto und alles, was dort gespeichert ist, wird gelöscht. Auf diesem Gerät bleibt Ihr Fortschritt.','Your account and everything stored in it will be deleted. Your progress stays on this device.')}</p>${f('kp','Ihr Passwort','password','current-password')}${er}<button class="btn" type="submit" ${V.w?'disabled':''}>Konto löschen</button><button class="btn alt" type="button" data-a="konto">Abbrechen</button></form>`);
 put(`<form class="wrap narrow kto" data-f="kenter"><h1>${bi('Auf jedem Gerät weiterlernen','Continue on any device')}</h1><p>${m?bi('Bitte melden Sie sich neu an, damit Ihr Fortschritt wieder gesichert wird.','Please sign in again so that your progress is saved.'):bi('Mit einem Konto ist Ihr Fortschritt auf dem Handy und auf der Website gleich. Profi funktioniert auch ohne.','With an account, your progress is the same on your phone and on the website. Profi works without one too.')}</p>
 <div class="seg big2" role="group" aria-label="Anmelden oder neues Konto">${[[0,'Anmelden'],[1,'Neues Konto']].map(([v,t])=>`<button type="button" data-a="kneu" data-v="${v}" aria-pressed="${neu===!!v}">${t}</button>`).join('')}</div>${f('km','E-Mail','email','username',V.mail??m?.mail??'')}${f('kp',neu?'Passwort, mindestens acht Zeichen':'Passwort','password',neu?'new-password':'current-password')}${er}
 <button class="btn" type="submit" ${V.w?'disabled':''}>${neu?'Konto anlegen':'Anmelden'}</button>${neu?`<p class="d">${bi('Gespeichert werden Ihre E-Mail-Adresse, Ihr Name, Ihr Fortschritt und Ihre Texte, bei Google Firebase. Sie können das Konto hier jederzeit löschen.','Your e-mail address, name, progress and texts are stored with Google Firebase. You can delete the account here at any time.')}</p>`:'<button class="lnk" type="button" data-a="kforgot">Passwort vergessen?</button>'}</form>`)}
// Every step of the account page: wait, then show the page again with the result. Leaving the page meanwhile is fine.
async function kdo(f){if(V.w)return;const v=V,el=$('.kto');v.mail=$('#km')?.value.trim()??v.mail;v.er='';v.ok=null;v.w=1;el?.querySelectorAll('button').forEach(b=>b.disabled=true);try{await f(v.mail,$('#kp')?.value||'')}catch(e){v.er=e.code||'no'}v.w=0;if(V===v)render()}
const FORM={kenter:()=>kdo(async(m,p)=>{const neu=V.neu,v=V;if(!/^\S+@\S+\.\S+$/.test(m))throw{code:'mail'};if(neu&&p.length<8)throw{code:'short'};if(!p)throw{code:'wrong'};
  await SY.enter(neu,m,p);let r=null;try{r=await SY.load()}catch(e){SY.leave();throw e}
  joined(SY.me().uid,r);sy={st:'',at:0};await syncNow();if(V===v)toast(neu?'Konto angelegt':'Angemeldet')}),
 kerase:()=>kdo(async(m,p)=>{if(!p)throw{code:'wrong'};await run;await SY.erase(p);localStorage.removeItem(KEY+'_own');V.del=0;sy={st:'',at:0};toast('Konto gelöscht')})};
document.addEventListener('submit',e=>{e.preventDefault();FORM[e.target.dataset.f]?.()});
function wiped(){const{snd,hap,r,xl}=settings();S={...fresh(),e:Math.max(Date.now(),(S.e||0)+1)};shown=null;combo=0;flow=null;note('_set',{n:5,l:'B1',snd,hap,...(r?{r}:{}),...(xl?{xl}:{})});clearTimeout(timer);push();$('#over').hidden=true;go('home');$('#main').scrollTop=0;toast('Alles auf Anfang')}
function unit(){const{id,u}=V,U=UNITS[u],c=current(),sk=[...new Set(U.s.map(k=>SKILL[k]))];
 put(`<div class="wrap narrow ex" style="text-align:center;align-items:center;padding-top:36px"><p class="big chk">${ic.check}</p><h1>Einheit geschafft!</h1><p>${u?'Sie haben die Geschichte selbst benutzt.':'Sie haben die Geschichte verstanden.'}</p><div class="kw" style="justify-content:center">${sk.map(k=>`<span>${k}</span>`).join('')}</div>${c?`<p class="d">Nächstes Mal: ${UNITS[unitOf(c)].n}, ${esc(INDEX.find(i=>i.id===c).title)}</p>`:''}<div class="row"><button class="btn" data-a="home">Fertig für heute</button>${c?'<button class="btn alt" data-a="unit">Weitermachen</button>':''}</div>${planText(plan())?`<button class="tip" data-a="today"><span><b>Wortschatz für heute</b><span class="d">${dayCount(plan())}</span></span>${ic.next}</button>`:''}${u&&kNext()&&kOpen(kNext().id)?`<button class="tip" data-a="krimi"><span><b>Büro-Serien: Folge ${kFo(kNext().id)} ist offen</b><span class="d">${esc(kNext().title)}</span></span>${ic.next}</button>`:''}${APP?.remind&&!S.text._rem?`<button class="tip" data-a="bell" data-v="1"><span><b>Täglich erinnern?</b><span class="d">Um 19 Uhr, nur wenn Ihr Tagesziel noch offen ist</span></span>${ic.next}</button>`:''}</div>`);
 FX.both('win');FX.pop($('.chk'),1.4);FX.burst(...FX.mid($('.chk')),60,cols(),1.4)}

// On the home page the words of the day sit in the same block as the story of the day and look like it: two jobs for today, one under the other.
const dayCount=p=>{const n=p.w.length+p.n.length;return n?n===1?'1 Wort':n+' Wörter':'eine Regel'};
function dayWords(p){const on=!!planText(p),t=!on||p.w.length+p.n.length?'Wortschatz':'Grammatik';return`<${on?'button data-a="today"':'div'} class="dayw"><span class="bub">${on?ic.box:ic.check}</span><span><b>${t} für heute</b><span class="m">${on?dayCount(p):'geschafft'}</span></span>${on?ic.next:''}</${on?'button':'div'}>`}
function todayCard(){const p=plan(),t=planText(p);return t?`<button class="today" data-a="today"><span><b>${p.w.length+p.n.length?'Wortschatz':'Grammatik'} für heute</b></span>${ic.next}</button>`:`<div class="today done"><span><b>Wortschatz für heute fertig</b><span>Morgen kommen die nächsten Wörter.</span></span>${ic.check}</div>`}

const ACT=[['read','Lesen','Geschichte und neue Wörter','book','10 P'],['h','Hören','Ohne Text verstehen','say','je 5 P'],['q','Fragen','Prüfen, was Sie verstehen','q','je 5 P'],['mine','Wörter','Neue Wörter dauerhaft behalten','box','je 3 P'],['g','Grammatik','Regeln in echten Sätzen üben','gap','je 5 P'],['b','Sätze bauen','Wortstellung sicher machen','bricks','je 5 P'],['j','Im Beruf','E-Mail oder Anruf richtig ergänzen','bag','je 5 P'],['d','Diktat','Genau hören, richtig schreiben','pen','je 5 P'],['p','Sprechen','Laut sprechen, sich anhören','mic','je 5 P'],['o','Vortrag','Frei reden, Fragen beantworten','talk','je 10 P'],['w','Schreiben','Eigene Gedanken formulieren','pen','je 5 P']];
const VIEW={read:'read',h:'hear',q:'quiz',g:'gaps',b:'build',j:'job',d:'dictation',p:'speak',o:'talk',w:'write'};
function story(my){const l=L(),nw=newFrom(l.id).length,m=INDEX.find(x=>x.id===l.id),it=items(l);
 put(`<div class="hero" id="hero" style="min-height:200px"></div><div class="wrap narrow"><p class="soft"><span class="lv">${l.level}</span> &nbsp;${esc(l.theme)}</p><h1 style="margin:8px 0">${esc(l.title)}</h1><p>${esc(l.blurb)}</p>
 ${UNITS.map((U,u)=>`<h2 class="lh">${u+1}. ${U.n}</h2><p class="d">${U.t}</p><div class="acts">${ACT.filter(a=>U.s.includes(a[0])&&hasEx(l.id,a[0])).map(([k,t,s,i,p])=>{const mi=k==='mine',f=mi?+(!!S.done[l.id]?.['x.mine']&&!nw):share(l.id,it[k]);return`<button class="${f===1?'full':f?'part':''}" style="--p:${f*100}%" data-a="${mi?'mine':'act'}" data-k="${k}"><span class="bub">${f===1?ic.check:ic[i]}</span><b>${t}</b><span class="d">${mi&&nw?nw+' neu':f&&f<1?Math.round(f*it[k].length)+' / '+it[k].length:f===1?'fertig':p}</span></button>`}).join('')}</div>`).join('')}${current()===l.id?'':'<button class="btn alt" data-a="plan" style="margin-top:20px">Als Tagesgeschichte nehmen</button>'}</div>`);
 fillArt('#hero',l.id,m.cover,my)}

/* reader */
function read(my){const l=L(),K=l.clue,N=l.paragraphs.length,C=K?N-1:-1;if(K)V.solved=S.done[l.id]?.clue; // a Krimi asks for its clue before the last scene
 const tok=(t,i,j)=>{let n=0;return t.split(/(\s+)/).map(x=>{const w=trim(x);if(!w)return esc(x);const k=l.paragraphs[i].w[j][n],f=l.paragraphs[i].f[j][n];return`<span class="w ${k<0?'g':''}" data-k="${at(l,i,j,n++)}"${f===undefined?'':` data-f="${f}"`}>${esc(x)}</span>`}).join('')};
 put(`<div class="reader"><div class="pages" id="pages" tabindex="0" aria-label="Szenen">${l.paragraphs.map((p,i)=>`${i===C?'<section class="page end clue" id="clue" aria-label="Frage zum Fall"></section>':''}<section class="page"${i===C&&!V.solved?' hidden':''} aria-label="Szene ${i+1}"><div class="art" id="a${i}"></div><div class="tx"><p class="de">${p.de.map((s,j)=>`<span data-s="${i}.${j}">${tok(strip(s),i,j)}</span>`).join(' ')}</p><p class="en" id="en${i}" lang="en" hidden>${esc(p.enS?p.enS.join(' '):p.en)}</p></div></section>`).join('')}
 ${K?`<section class="page end" id="ke"${V.solved?'':' hidden'}></section>`:`<section class="page end"><h2>Fertig gelesen!</h2><p>Jetzt schauen, was hängen geblieben ist.</p><div class="row" id="endb" style="justify-content:center"></div></section>`}</div>
 <div class="pn"><div class="dots">${'<i></i>'.repeat(N+(K?2:1))}</div><button class="ic" data-a="pg" data-d="-1" aria-label="Vorige Szene">${ic.back}</button><div class="ctl" id="ctl"><button class="ctb" data-a="aloud" id="al"></button><button class="ctb sp" data-a="speed" id="sp"></button><button class="ctb" data-a="en" id="enb" aria-expanded="false" aria-label="Übersetzung">${ic.lang}</button></div><button class="ic" data-a="pg" data-d="1" aria-label="Nächste Szene">${ic.next}</button></div></div>`);
 const pg=$('#pages'),E=K?N+1:N;let cur=-1;if(K)clue();
 l.paragraphs.forEach((_,i)=>art(l.id,i+1).then(s=>{if(my!==seq)return;const a=$('#a'+i);a.innerHTML=s;FX.blink(a.firstElementChild);a.querySelectorAll('.hot').forEach((h,n)=>{h.style.setProperty('--n',n);h.setAttribute('tabindex',0);h.setAttribute('role','button');h.setAttribute('aria-label',h.dataset.de);
  const b=h.getBBox();if(b.width<110&&b.height<110){const r=document.createElementNS('http://www.w3.org/2000/svg','rect');for(const[k,v]of Object.entries({x:b.x-4,y:b.y-4,width:b.width+8,height:b.height+8,fill:'transparent'}))r.setAttribute(k,v);h.prepend(r)}});fit()}).catch(()=>{}));
 const upd=()=>{if(my!==seq)return;const i=Math.round(pg.scrollLeft/pg.clientWidth);if(i===cur)return;cur=i;V.pos=i;const sc=!K||i<C?i:i===C?-1:i-1;V.page=sc;$$('.page').forEach((p,j)=>p.classList.toggle('now',j===i));quiet();closeSheet();$('#ctl').style.visibility=sc<0||sc===N?'hidden':'';$('#enb').setAttribute('aria-expanded',!!$('#en'+sc)&&!$('#en'+sc).hidden);$$('.dots i').forEach((d,j)=>d.classList.toggle('on',j===i));if(i===E&&!K){const n=newFrom(l.id).length;$('#endb').innerHTML=flow?'<button class="btn" data-a="step">Weiter</button>':(n?`<button class="btn" data-a="mine">${n===1?'Mein neues Wort üben':`Meine ${n} Wörter üben`}</button>`:'')+`<button class="btn ${n?'alt':''}" data-a="act" data-k="h">Jetzt hören</button>`}if(i===E&&!V.ended){V.ended=1;src=$(K?'#ke':'.end h2');FX.both('win');FX.pop(src,1.15);FX.burst(...FX.mid(null),40,cols(),1.3);train('Lesen',5);mark_(l.id,'read');solve(l.id,'read',10);if(K)$('#ke').innerHTML=kEnd()}};
 pg.addEventListener('scroll',upd);upd();paintCtl();fit();document.fonts?.ready.then(()=>my===seq&&fit());new ResizeObserver(()=>{if(my===seq)fit()}).observe(pg)}
function turn(d){const p=$('#pages');if(!p)return;const i=Math.max(0,Math.min($$('.page:not([hidden])').length-1,(V.pos||0)+d));p.scrollTo({left:i*p.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
// Drawing and text share one screen: the largest text size at which every scene of the story fits, then the drawing gets the rest.
// The drawing only loses empty space above and below its objects. If even small text is too long, the text scrolls and the drawing stays.
function bounds(svg){if(svg._b)return svg._b;let a=300,b=0;for(const e of svg.children){const x=e.getBBox();if(!x.height&&!x.width||x.width>398)continue;a=Math.min(a,x.y);b=Math.max(b,x.y+x.height)}a=Math.max(0,a-12);b=Math.min(300,b+12);return svg._b=b-a<120?[0,300]:[a,b-a]}
function fit(){const pg=$('#pages');if(!pg)return;const W=pg.clientWidth,H=pg.clientHeight,ps=$$('.page:not(.end):not([hidden])'),two=matchMedia('(min-width:820px),(min-width:560px) and (max-height:520px)').matches;if(!W||!H)return;
 const of=p=>p.querySelector('.art svg'),pic=p=>{const s=of(p);return s?bounds(s):[0,300]},txt=p=>p.querySelector('.de').offsetHeight+30;
 let z=WEB?.max()||20;const set=()=>pg.style.setProperty('--fs',z+'px');set();
 if(two){ps.forEach(p=>{p.querySelector('.art').style.height='';const s=of(p);s?.setAttribute('viewBox','0 0 400 300');s?.setAttribute('preserveAspectRatio','xMidYMax meet')});while(z>16&&ps.some(p=>txt(p)>H)){z-=.5;set()}return}
 while(z>16&&ps.some(p=>H-txt(p)<pic(p)[1]*W/400*(z>18?1:.8))){z-=.5;set()}
 for(const p of ps){const[y,h]=pic(p),s=of(p),px=Math.max(Math.min(300*W/400,H-txt(p)),Math.min(h*W/400*.8,H*.34)),v=Math.min(300,px*400/W);p.querySelector('.art').style.height=px+'px';
  s?.removeAttribute('preserveAspectRatio');s?.setAttribute('viewBox',v>=h?`0 ${Math.max(0,Math.min(300-v,y+h/2-v/2))} 400 ${v}`:`0 ${y} 400 ${h}`)}}

/* reading aloud */
const SPEED=[1,1.25,1.5],speed=()=>SPEED.includes(settings().r)?settings().r:1,faster=()=>SPEED[(SPEED.indexOf(speed())+1)%SPEED.length];
function paintCtl(){const b=$('#al');if(!b)return;b.innerHTML=(V.al?ic.stop:ic.say)+`<span>${V.al?'Stopp':'Vorlesen'}</span>`;b.setAttribute('aria-label',V.al?'Stopp':'Vorlesen');$('#sp').textContent=spd();$('#sp').setAttribute('aria-label','Tempo '+spd()+', ändern')}
function quiet(){hush();V.al=null;paintCtl()}
function aloud(i,j=0){hush();const p=L().paragraphs[i],me=V.al={i,j},clear=()=>$$('.say').forEach(e=>e.classList.remove('say'));
 playAll(p.de.map(strip),j,{part:k=>{me.j=k;clear();const e=$(`[data-s="${i}.${k}"]`);e.classList.add('say');e.scrollIntoView({block:'nearest',inline:'nearest'})},tick:f=>$('#al')?.style.setProperty('--a',f*100+'%'),off:()=>{V.al=null;clear();$('#al')?.style.removeProperty('--a');paintCtl()}});paintCtl()}

/* sheet */
let SH=null;
// The same short sentence in every form, so only the verb changes. `hit` marks the form that stands in the story.
const ROWS=[['Infinitiv','base form, as in a dictionary'],['Präsens','present'],['Präteritum','past, mostly in writing'],['Perfekt','past, mostly when speaking']];
const BOTH=['sein','haben','werden','können','müssen','wollen']; // here the Präteritum is normal in speech too
// A verb taught in a second meaning shows its forms in that meaning (same rules as tools/sense.js) and a line on how the meanings are linked.
// A match is =headword, =headword&meaning, a piece of the main meaning, ^its beginning or ~any part, notes included.
const mainOf=en=>/\bhere: /.test(en)?en.split(/\bhere: /)[1]:en.split(/[,;·]/)[0];
const hasM=(en,m)=>m[0]==='~'?en.includes(m.slice(1)):m[0]==='^'?en.startsWith(m.slice(1)):[' ','('].some(c=>(' '+mainOf(en)).includes(c+m));
const senseOf=(k,de,en='')=>(SENSES[k]||[]).find(s=>s[0].some(m=>m[0]==='='?m.slice(1).split('&').every((x,i)=>i?hasM(en,x):x===de):de===k&&hasM(en,m)));
const link=s=>s&&s[2]?`<p class="lk_">${bi(s[2],s[3])} <button class="xl" data-a="xl"><span class="xde" lang="en">In English</span><span class="xen">Auf Deutsch</span></button></p>`:'';
function forms(k,hit,sn){const x=sn&&sn[1]||VERBS[k];if(!x)return'';const b=t=>esc(t).replace(/\*(.*?)\*/g,'<b>$1</b>');
 const row=(n,e,de,en,on)=>`<div class="vr${on?' on':''}"><p class="vl"><b>${esc(n)}</b> <span lang="en">${esc(e)}</span></p>${on?`<p class="vh_">Im Text: <b>${esc(hit.w)}</b></p>`:''}${de?`<p class="vx">${b(de)}</p>`:''}${en?`<p class="ve" lang="en">${esc(en)}</p>`:''}</div>`;
 const at=hit?ROWS.findIndex(r=>r[0]===hit.n):-1;
 return`<div class="vt">${hit&&at<0?row(hit.n,hit.e,'',hit.t,true):''}${ROWS.map((r,i)=>row(r[0],BOTH.includes(k)&&i>1?['past, written and spoken','past, less common with this verb'][i-2]:r[1],x[i][0],x[i][1],i===at)).join('')}</div>`}
function verb(l,k,w,sib,g){const[inf,name,en,ch]=l.forms[k],part=name==='Verbteil',sn=g&&senseOf(inf,g.de,g.en);
 const s=part&&sib?l.forms[sib.f]:null,hit=ch?{n:ch[1],e:ch[2],w:ch[0],t:ch[3]}:s?{n:s[1],e:s[2],w:sib.w+' … '+w}:part?null:{n:name,e:en,w};
 return`<div class="vb"><p><b>${esc(w)}</b> ${part?`gehört zum trennbaren Verb <b>${esc(inf)}</b>`:name==='Infinitiv'?'ist der Infinitiv, die Grundform':`ist ${esc(name)} von <b>${esc(inf)}</b>`}</p>${link(sn)}${forms(inf,hit,sn)}</div>`}
const verbKey=de=>{if(/^(der|die|das) /.test(de))return;if(VERBS[de])return de;return de.replace(/\(.*?\)/g,'').split(/[ ,]+/).reverse().find(w=>VERBS[w])};
const pattern=(de,en,fold)=>{const k=/^(of )?(his|its)\b/.test(en)?0:verbKey(de);if(!k)return'';const s=senseOf(k,de,en),f=forms(k,null,s);return link(s)+(fold?`<details class="vd"><summary>Verbformen</summary>${f}</details>`:f)};
function sheet(de,en,ctx,vb='',p){SH={de,en,p};const k=has(de);
 $('#sheet').innerHTML=`<div class="row" style="flex-wrap:nowrap"><h2 style="flex:1;overflow-wrap:anywhere">${esc(de)}</h2><button class="ic" data-a="say" data-t="${esc(spoken(de))}" aria-label="Anhören">${ic.say}</button><button class="ic" data-a="shut" aria-label="Schließen">${ic.x}</button></div>
 <p class="mean">${esc(meaning(en))}${en.includes(' · ')?`<br><span class="d">${esc(en.split(' · ').slice(1).join(' · '))}</span>`:''}</p>${vb}
 ${ctx?`<div class="ctx"><p>${esc(ctx[0])}</p>${ctx[1]?`<p class="soft" style="margin-top:4px">${esc(ctx[1])}</p>`:''}</div>`:''}
 <div class="stick"><button class="btn ${k?'alt':''}" data-a="keep">${k?'Aus dem Wortkasten nehmen':'In den Wortkasten'}</button></div>`;$('#sheet').hidden=false;fitW($('#sheet'))}
function closeSheet(){$('#sheet').hidden=true;$$('.page').forEach(p=>p.style.removeProperty('--up'));$$('.w.on,.hot.on').forEach(e=>e.classList.remove('on'))}

/* exercise shell */
const first=k=>{const it=items(L())[k],i=it.findIndex(x=>!S.done[V.id]?.[x]);return i<0?0:i};
const shell=(k,body)=>{const n=items(L())[k].length;put(`<div class="wrap narrow ex"><div class="steps">${Array.from({length:n},(_,i)=>`<i class="${i===V.i?'n':S.done[V.id]?.[items(L())[k][i]]?'d':''}"></i>`).join('')}</div><p class="d why"><b>${SKILL[k]}</b> · ${ACT.find(a=>a[0]===k)[2]}</p>${body}</div>`)};
const nextBtn=k=>{const n=items(L())[k].length;return V.i<n-1?`<button class="btn" data-a="nx">Weiter</button>`:`<button class="btn" data-a="fin" data-k="${k}">Fertig</button>`};
const reveal=(sel,h)=>{const e=$(sel);e.innerHTML=h;e.scrollIntoView({block:'nearest'});};

function quiz(){V.i??=first('q');const q=L().mcq[V.i];
 shell('q',`<h2>${esc(q.q)}</h2><div class="opts">${shuffle(q.o.map((_,j)=>j)).map(j=>`<button class="opt" data-a="ans" data-j="${j}">${esc(q.o[j])}</button>`).join('')}</div><div id="fb"></div>`)}
function answer(j){const q=L().mcq[V.i],ok=j===q.a;$$('.opt').forEach(b=>{const i=+b.dataset.j;b.disabled=true;if(i===q.a)b.classList.add('ok');else if(i===j)b.classList.add('no')});
 train('Lesen');score('q',ok);feel(ok,$(`.opt[data-j="${j}"]`));if(ok)solve(V.id,'q'+V.i,5);
 reveal('#fb',`<div class="fb ${ok?'g':'b'}"><b>${ok?'Richtig.':'Nicht ganz.'}</b> ${esc(q.e)}</div><div class="row" style="margin-top:14px">${nextBtn('q')}${ok?'':'<button class="btn alt" data-a="again">Noch einmal</button>'}</div>`)}

/* grammar: a gap in a sentence of its own, then the rule behind it */
function gask(t,j,topline){const it=t.items[j],ok=it.s.match(/\{\{(.*?)\}\}/)[1];V.g={t,j,ok};
 return`${topline||''}<p class="d">${bi(t.title,t.e[0])}</p><p class="gt">${esc(it.s).replace(/\{\{.*?\}\}([.,:;!?“]*)/,(_,e)=>`<span class="nb"><span class="slot" id="sl"></span>${e}</span>`)}</p><div class="opts">${shuffle([ok,...it.wrong]).map(x=>`<button class="opt" data-a="gr" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div><div id="fb"></div>`}
// an ending such as -st must not lose its hyphen at the end of a line
const glue=s=>esc(s).replace(/(^|[ („])-(?=\p{L})/gu,'$1-\u2060');
// Explanations exist in German and in English. Both are on the page, and a class on <html> shows the one that was chosen.
const bi=(de,en)=>`<span class="xde">${glue(de)}</span><span class="xen" lang="en">${glue(en)}</span>`;
const biBtn=()=>`<button class="btn alt sm xl" data-a="xl">${ic.lang}<span class="xde" lang="en">Explain in English</span><span class="xen">Auf Deutsch erklären</span></button>`;
const xlang=()=>document.documentElement.classList.toggle('xl-en',settings().xl==='en');
const lesson=t=>[['Was passiert hier?','What is happening here?',t.what,t.e[1]],['So geht es','How it works',t.how,t.e[2]],['Warum ist das wichtig?','Why does it matter?',t.why,t.e[3]]].map(([a,b,c,d])=>`<p><b>${bi(a,b)}</b><br>${bi(c,d)}</p>`).join('');
const markBtn=t=>`<button class="btn alt" data-a="mark" data-t="${t.id}" aria-pressed="${!!gs(t.id).saved}">${gs(t.id).saved?'Gemerkt':'Thema merken'}</button>`;
function gjudge(b,open,next){const{t,j,ok}=V.g,it=t.items[j],good=b.dataset.v===ok;$$('.opt').forEach(o=>{o.disabled=true;if(good||o!==b)o.hidden=true});b.classList.add('no');
 const s=$('#sl');s.textContent=ok;s.classList.add('f');
 reveal('#fb',`<div class="fb ${good?'g':'b'}"><b>${good?'Richtig.':'Richtig ist „'+esc(ok)+'“.'}</b> ${bi(it.x,it.xe)}<p class="d" style="margin-top:6px" lang="en">${esc(it.en)}</p>${biBtn()}</div>${open?`<section class="lesson"><h3>${bi(t.title,t.e[0])}</h3>${lesson(t)}</section>`:`<details class="lesson"><summary>${bi('Regel ansehen','See the rule')}</summary>${lesson(t)}</details>`}<div class="row" style="margin-top:14px">${next}${markBtn(t)}</div>`);if(open)$('#main').scrollTop=0;train('Grammatik');score('g',good);good?fixed('g:'+t.id):missed('g:'+t.id,j);feel(good,good?s:b);return good}
function grammar(){V.i??=first('g');const t=topicsOf(V.id)[V.i/3|0];shell('g',gask(t,group(t,V.id)+V.i%3))}
function setTopic(id,v){note('gr.'+id,{...gs(id),...v})}
function topicView(){const t=topic(V.t),g=gs(t.id);V.title='Grammatik';top_();
 put(`<div class="wrap narrow"><p class="soft"><span class="lv">${tlevel(t)}</span></p><h1 style="margin:8px 0 4px">${esc(two(t.title)[0])}</h1><p class="soft">${bi(two(t.title)[1]||'',t.e[0])}</p><section class="lesson">${lesson(t)}${biBtn()}</section><p class="d" style="margin:14px 0">${g.saved?'Gemerkt. Das Thema kommt bei „Wortschatz für heute“ mit anderen Sätzen wieder.':'Merken Sie sich das Thema, dann kommt es bei „Wortschatz für heute“ zuerst dran.'}</p><div class="row"><button class="btn" data-a="drill" data-t="${t.id}">Drei Sätze üben</button>${markBtn(t)}</div></div>`)}

/* work text: gaps are filled one after the other; a phone message is heard first */
function job(){V.i??=first('j');const t=L().task,call=t.kind==='call',all=holes(t).map(h=>h.slice(2,-2).split(';')),n=V.i;let k=0;V.j={ok:all[n][0]};
 const row=x=>`<p>${esc(x).replace(/\{\{(.*?)\}\}([.,:;!?“]*)/g,(_,g,e)=>{const i=k++;return`<span class="nb"><span class="slot${i<n?' f':i>n?' z':''}"${i===n?' id="sl"':''}>${i<n?g.split(';')[0]:''}</span>${e}</span>`})}</p>`;
 shell('j',`<h2>${call?'Notieren Sie die Nachricht.':'Ergänzen Sie den Text.'}</h2>${call?`${player(sents(t.say))}`:''}<div class="mail${call?' note':''}"><p class="d">${esc(t.title)}</p>${t.head?`<p><b>${esc(t.head)}</b></p>`:''}${t.text.map(row).join('')}</div><div class="jbar"><div class="opts jb${all[n].some(x=>x.length>11)?' one':''}">${shuffle(all[n]).map(x=>`<button class="opt" data-a="jo" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div><div id="fb"></div></div>`);
 if(n)requestAnimationFrame(()=>$('#sl')?.scrollIntoView({block:'center'}))}
function jobJudge(b){const ok=b.dataset.v===V.j.ok,s=$('#sl');$$('.opt').forEach(o=>{o.disabled=true;if(o.dataset.v===V.j.ok)o.classList.add('ok')});if(!ok)b.classList.add('no');s.textContent=V.j.ok;s.classList.add('f');train(L().task.kind==='call'?'Hören':'Schreiben');score('j',ok);feel(ok,ok?s:b);if(ok)solve(V.id,'j'+V.i,5);
 const last=V.i===items(L()).j.length-1,call=last&&L().task.say;reveal('#fb',`${call?`<details class="lesson"><summary>Nachricht lesen</summary><p>${esc(call)}</p></details>`:''}<div class="row" style="margin-top:4px">${nextBtn('j')}</div>`)}

function build(){V.i??=first('b');const b=L().build[V.i],p=L().paragraphs[b.pi];V.mix=V.mix&&V.mi===V.i?V.mix:shuffle(b.chunks.map((_,i)=>i));V.mi=V.i;V.line=[];
 shell('b',`<div><h2>Bauen Sie den Satz.</h2><p class="soft" style="margin-top:6px">${esc(p.enS?.[b.si]||'')}</p></div><div class="line" id="line" aria-label="Ihr Satz"></div><div class="bank" id="bank">${V.mix.map(i=>`<button class="chip" data-a="add" data-i="${i}">${esc(b.chunks[i])}</button>`).join('')}</div><div id="fb"><button class="btn" data-a="chkb" disabled>Prüfen</button></div>`)}
function paintBuild(){const b=L().build[V.i];$('#line').innerHTML=V.line.map((c,k)=>`<button class="chip" data-a="rem" data-k="${k}">${esc(b.chunks[c])}</button>`).join('');$$('#bank .chip').forEach(c=>c.classList.toggle('u',V.line.includes(+c.dataset.i)));const k=$('[data-a=chkb]');if(k)k.disabled=V.line.length<b.chunks.length}
function checkBuild(){const b=L().build[V.i],want=b.chunks.join(' '),ok=V.line.map(i=>b.chunks[i]).join(' ')===want;$$('#line .chip').forEach((c,k)=>{c.disabled=true;c.classList.add(b.chunks[V.line[k]]===b.chunks[k]?'ok':'no')});train('Grammatik');score('b',ok);feel(ok,$('#line'));if(ok)solve(V.id,'b'+V.i,5);
 reveal('#fb',`<div class="fb ${ok?'g':'b'}"><b>${ok?'Richtig.':'Im Text steht:'}</b> ${ok?'':esc(want)+`<p class="d" style="margin-top:6px">${bi('Manchmal ist auch eine andere Reihenfolge möglich. Hier geht es um die aus der Geschichte.','Sometimes another order is possible too. Here it is the one from the story.')}</p>`}</div>${b.notes.map((n,i)=>`<div class="fb" style="margin-top:10px"><b>${bi(n.t,n.en[0])}</b><br>${bi(n.d,n.en[1])}${i===b.notes.length-1?biBtn():''}</div>`).join('')}<div class="row" style="margin-top:14px">${nextBtn('b')}${ok?'':'<button class="btn alt" data-a="again">Noch einmal</button>'}</div>`)}

function dictation(){V.i??=first('d');const t=dict(L())[V.i];
 shell('d',`<h2>Hören Sie und schreiben Sie mit.</h2>${player([t.t])}<textarea id="dt" aria-label="Ihr Satz" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false"></textarea><div id="fb"><button class="btn" data-a="chkd">Prüfen</button></div>`)}
function diff(a,b){const n=a.length,m=b.length,d=Array.from({length:n+1},()=>Array(m+1).fill(0)),o=[];for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)d[i][j]=norm(a[i])===norm(b[j])?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);
 let i=0,j=0;while(i<n||j<m){if(i<n&&j<m&&norm(a[i])===norm(b[j])){o.push([trim(a[i])===trim(b[j])?'ok':'case',a[i]]);i++;j++}else if(j>=m||(i<n&&d[i+1][j]>=d[i][j+1]))o.push(['miss',a[i++]]);else o.push(['more',b[j++]])}return o}
function checkDict(){const t=dict(L())[V.i],g=$('#dt').value.trim();if(!g){$('#dt').focus();return}
 const a=t.t.split(/\s+/),d=diff(a,g.split(/\s+/)),r=Math.round(d.filter(x=>x[0]==='ok'||x[0]==='case').length/a.length*100),ok=r>=90;train('Hören');score('d',ok);feel(ok,$('#dt'));if(ok)solve(V.id,'d'+V.i,5);
 reveal('#fb',`<div class="fb ${ok?'g':'b'}"><b>${r} % der Wörter richtig.</b><p class="diff" style="margin-top:6px">${d.map(([k,w])=>k==='ok'?esc(w):k==='case'?`<u>${esc(w)}</u>`:k==='miss'?`<b>${esc(w)}</b>`:`<s>${esc(w)}</s>`).join(' ')}</p>${r<100||d.some(x=>x[0]!=='ok')?'<p class="d" style="margin-top:6px">Farbig: fehlt. Unterstrichen: groß oder klein? Durchgestrichen: zu viel.</p>':''}</div><div class="row" style="margin-top:14px">${nextBtn('d')}${ok?'':'<button class="btn alt" data-a="again">Noch einmal</button>'}</div>`)}

// Set phrases to lean on, closed until wanted
const phrases=a=>a?.length?`<details class="lesson"><summary>Redemittel</summary><ul class="tick">${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`:'';
function write(){V.i??=first('w');const w=L().writing[V.i],k=V.id+'.'+V.i;
 shell('w',`<h2>${esc(w.q)}</h2><textarea id="wt" data-k="${k}" aria-label="Ihre Antwort" placeholder="Ihre Antwort auf Deutsch">${esc(S.text[k]?.v||'')}</textarea>${phrases(w.ph)}<div id="fb"><button class="btn" data-a="chkw">Mit Musterantwort vergleichen</button></div>`)}
// Nouns from the story that were written small, unless the small form is a word of its own there
function caps(v){const l=L(),low=new Set(l.paragraphs.flatMap(p=>p.de).join(' ').split(/\s+/).map(x=>trim(strip(x))).filter(x=>/^\p{Ll}/u.test(x))),N=new Map();
 l.words.forEach(([h])=>{const m=h.match(/^(?:der|die|das) (\p{Lu}\p{L}+)/u);if(m&&!low.has(m[1].toLowerCase()))N.set(m[1].toLowerCase(),m[1])});return[...new Set(v.split(/\s+/).map(trim).filter(x=>N.has(x)).map(x=>N.get(x)))]}
// Everything another AI tool needs to correct the text: level, task, story, words, grammar, and the kind of answer wanted.
function aiPrompt(){const l=L(),w=l.writing[V.i],lv=l.level,up={'A2+':'B1',B1:'B2','B1+':'B2',B2:'C1',C1:'C2'}[lv];
 return`Du bist eine erfahrene Lehrkraft für Deutsch als Fremdsprache. Bitte korrigiere meinen Text.

ÜBER MICH
Ich lerne Deutsch auf dem Niveau ${lv}. Mein Ziel ist C1, auch für den Beruf.

DIE AUFGABE
${w.q}

DIE GESCHICHTE DAZU: „${l.title}“
${l.paragraphs.map(p=>strip(p.de.join(' '))).join('\n')}

WAS ICH GERADE ÜBE
Wörter: ${w.kw.join(', ')}
Grammatik: ${topicsOf(l.id).map(t=>t.title).join('; ')}

MEIN TEXT
${$('#wt').value.trim()}

SO MÖCHTE ICH DIE ANTWORT
1. Mein Text korrigiert. Ändere nur, was falsch ist, und markiere die Änderungen fett.
2. Eine Liste der Fehler: falsch, richtig, kurze Regel. Trenne echte Fehler von Stilfragen.
3. Habe ich die Aufgabe inhaltlich gelöst? Was fehlt?
4. Zwei meiner Sätze so, wie man sie auf dem Niveau ${up} sagen würde.
5. Die eine Regel, die ich zuerst wiederholen sollte, mit drei kurzen Übungssätzen. Gib mir die Lösungen erst, wenn ich geantwortet habe.
Schreib in einfachem Deutsch. Schwierige Erklärungen bitte zusätzlich auf Englisch. Wenn etwas richtig ist, erfinde keinen Fehler.`}
async function copy(t){try{if(APP?.copy){APP.copy(t);return true}await navigator.clipboard.writeText(t);return true}catch(e){}
 const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;left:-999px';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}
function checkWrite(){const w=L().writing[V.i],v=$('#wt').value.trim();if(v.split(/\s+/).filter(Boolean).length<4){toast('Bitte einen ganzen Satz schreiben');return}train('Schreiben');feel(true,$('#wt'));solve(V.id,'w'+V.i,5);const n=v.toLowerCase();
 reveal('#fb',`<div class="fb"><b>Musterantwort</b><p style="margin-top:4px">${esc(w.model)}</p><div class="kw">${w.kw.map(k=>`<span class="${n.includes(stem(k))?'ok':''}">${esc(k)}</span>`).join('')}</div><p class="d" style="margin-top:8px">Grün: haben Sie benutzt.</p></div><div class="fb" style="margin-top:10px"><b>Verbessern Sie Ihren Text oben</b><ul class="tick">${caps(v).length?`<li>Großschreiben: ${caps(v).map(esc).join(', ')}</li>`:''}<li>Steht das Verb auf Position 2, nach „weil“ und „dass“ am Ende?</li><li>Passen Artikel und Endungen zum Fall?</li></ul></div><div class="fb" style="margin-top:10px"><b>Genau korrigieren lassen</b><p class="d" style="margin:4px 0 12px">Kopieren, in eine KI Ihrer Wahl einfügen, Antwort lesen.</p><button class="btn alt sm" data-a="copyai">Text mit Auftrag kopieren</button></div><div class="row" style="margin-top:14px">${nextBtn('w')}</div>`)}

/* listening after reading: the scenes come in mixed order, first find the picture, then the word that was said */
const order=l=>[0,1,2,3,4,5].sort((a,b)=>hash(l.id+a+a)-hash(l.id+b+b)||a-b);
function hear(my){V.i??=first('h');const l=L(),n=l.paragraphs.length,sc=order(l)[V.i],p=l.paragraphs[sc];if(V.oi!==V.i){V.oi=V.i;V.op=V.sc=null;V.heard=0}V.sc=sc;
 const skip='<div id="fb"><button class="lnk" data-a="skip" data-k="h">Heute nicht hören</button></div>';
 if(V.i>=3){const g=p.de.map((s,j)=>({s,j,d:Math.abs(11-s.split(/\s+/).length)})).filter(x=>/\{\{/.test(x.s)).sort((a,b)=>a.d-b.d)[0],w=g.s.match(/\{\{(.*?)\}\}/)[1],up=x=>/^\p{Lu}/u.test(x),all=[...new Set([...l.distractors,...l.paragraphs.flatMap(q=>q.de.flatMap(s=>[...s.matchAll(/\{\{(.*?)\}\}/g)].map(m=>m[1])))])].filter(x=>x!==w&&!strip(g.s).includes(x));
  V.op??=shuffle([w,...shuffle(all).sort((a,b)=>(up(a)!==up(w))-(up(b)!==up(w))).slice(0,3)]);V.hw={w,s:g.s,en:p.enS?.[g.j]};
  return shell('h',`<h2>Welches Wort hören Sie?</h2>${player([strip(g.s)])}<div class="opts o2">${V.op.map(x=>`<button class="opt" data-a="hw" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>${skip}`)}
 V.op??=shuffle([sc,...shuffle([...Array(n).keys()].filter(x=>x!==sc)).slice(0,3)]);
 shell('h',`<h2>Welches Bild passt?</h2>${player(p.de.map(strip))}<div class="picts">${V.op.map((x,j)=>`<button class="pict" data-a="pict" data-n="${x}" aria-label="Bild ${j+1}"></button>`).join('')}</div>${skip}`);
 V.op.forEach(x=>fillArt(`[data-n="${x}"]`,V.id,x+1,my))}
const heard=()=>{if(V.heard)return true;toast('Erst anhören');FX.shake($('.play'))};
const hback=ok=>`<div class="row" style="margin-top:14px">${nextBtn('h')}${ok?'':'<button class="btn alt" data-a="again">Noch einmal</button>'}</div>`;
function pict(b){if(!heard())return;const ok=+b.dataset.n===V.sc,g=$(`[data-n="${V.sc}"]`);$$('.pict').forEach(x=>x.disabled=true);g.classList.add('ok');if(!ok)b.classList.add('no');train('Hören');score('h',ok);feel(ok,b);if(ok)solve(V.id,'h'+V.i,5);
 const seen=[...new Set([...g.querySelectorAll('.hot')].map(h=>`<b>${esc(h.dataset.de)}</b> ${esc(h.dataset.en)}`))].slice(0,3);
 reveal('#fb',`<div class="fb ${ok?'g':'b'}"><b>${ok?'Richtig.':'Hören Sie noch einmal genau hin.'}</b><p class="d" style="margin-top:4px">${seen.join(' · ')}</p></div>${hback(ok)}`)}
function hw(b){if(!heard())return;const{w,s,en}=V.hw,ok=b.dataset.v===w;$$('.opt').forEach(o=>{o.disabled=true;if(o.dataset.v===w)o.classList.add('ok')});if(!ok)b.classList.add('no');train('Hören');score('h',ok);feel(ok,b);if(ok)solve(V.id,'h'+V.i,5);
 reveal('#fb',`<div class="fb ${ok?'g':'b'}"><b>${ok?'Richtig.':'Zu hören war „'+esc(w)+'“.'}</b><p class="xs">${esc(s).replace(/\{\{(.*?)\}\}/,'<b>$1</b>')}</p>${en?`<p class="d" style="margin-top:4px" lang="en">${esc(en)}</p>`:''}</div>${hback(ok)}`)}

/* speaking: repeat three sentences, then retell a scene. The recording stays in memory on this device and is never sent. */
let rec=null,take=null;
function mute(){if(rec){rec.off=1;try{rec.m.stop()}catch(e){}rec.s.getTracks().forEach(t=>t.stop());clearTimeout(rec.t);clearInterval(rec.k);rec=null}if(take){take.a.pause();URL.revokeObjectURL(take.u);take=null}tx=null;APP?.stopText?.()}
const scene=l=>INDEX.find(x=>x.id===l.id).cover;
function speak(my){V.i??=first('p');mute();V.rs='';const l=L(),tell=V.i===3,x=tell?null:repeatable(l)[V.i];
 shell('p',tell?`<h2>Erzählen Sie die Szene mit eigenen Worten.</h2><div class="tell" id="tl"></div><p class="d" id="tw"></p><div id="sp_"></div>`:`<h2>Hören Sie und sprechen Sie nach.</h2><div><p class="xs" style="margin:0;font-size:var(--t3)">${esc(x.t)}</p><p class="d" lang="en" style="margin-top:6px">${esc(x.en||'')}</p></div><div id="sp_"></div>`);
 if(tell)art(l.id,scene(l)).then(s=>{if(my!==seq)return;$('#tl').innerHTML=s;$('#tw').textContent='Hilfe: '+[...new Set($$('#tl .hot').map(h=>h.dataset.de))].slice(0,4).join(', ')}).catch(()=>{});
 paintSpeak()}
function paintSpeak(){const l=L(),tell=V.i===3,x=tell?0:repeatable(l)[V.i],r=V.rs,btn=(a,i,t,c='')=>`<button class="rb ${c}" data-a="${a}"><span class="play">${i}</span><span>${t}</span></button>`;
 $('#sp_').innerHTML=`<div class="rbs">${tell?'':`<button class="rb" data-a="say" data-t="${esc(x.t)}"><span class="play">${ic.say}</span><span>Vorbild</span></button>`}${btn('rec',r==='on'?ic.stop:ic.mic,r==='on'?'Stopp':'Aufnehmen',r==='on'?'live':'')}${take?btn('me',ic.next,'Ich'):''}</div>
 <p class="d" style="text-align:center;margin:12px 0">${r==='on'?(tell?'Sprechen Sie, höchstens eine Minute.':'Sprechen Sie jetzt.'):r==='no'?'Kein Mikrofon. Sprechen Sie einfach laut.':take?(tell?'Haben Sie alles Wichtige gesagt?':'Vergleichen Sie Tempo und Melodie.'):'Die Aufnahme wird nicht gespeichert.'}</p>
 ${tell&&(take||r==='no')?`<details class="lesson"><summary>Geschichte ansehen</summary><p class="xs">${esc(strip(l.paragraphs[scene(l)-1].de.join(' ')))}</p></details><div id="tx_"></div>`:''}
 <div class="row" style="justify-content:center;margin-top:14px">${take||r==='no'?`<button class="btn" data-a="spoke">${tell?'Fertig erzählt':'Klingt gut'}</button>`:r==='on'?'':'<button class="lnk" data-a="skip" data-k="p">Heute nicht sprechen</button>'}</div>`;paintText()}
async function record(){if(rec){rec.m.stop();return}const v=V,i=V.i;hush();mute();
 try{const s=await navigator.mediaDevices.getUserMedia({audio:true});if(V!==v||V.i!==i){s.getTracks().forEach(t=>t.stop());return}
  const m=new MediaRecorder(s),c=[],me=rec={m,s};m.ondataavailable=e=>c.push(e.data);
  m.onstop=()=>{s.getTracks().forEach(t=>t.stop());clearTimeout(me.t);clearInterval(me.k);if(me.off)return;rec=null;const b=new Blob(c,{type:m.mimeType}),u=URL.createObjectURL(b);take={u,b,a:new Audio(u)};V.rs='';FX.buzz('save');paint();if(V.name==='speak')take.a.play().catch(()=>{})};
  const T=V.name==='talk'?LONG[i]*1.5e3:i===3?6e4:2e4,t0=Date.now();m.start();me.t=setTimeout(()=>rec===me&&m.stop(),T);
  me.k=setInterval(()=>{const c=$('#cl');if(c){const x=Date.now()-t0;c.textContent=clock_(x);$('#clb').style.width=Math.min(100,x/LONG[i]/10)+'%'}},250);V.rs='on';FX.buzz('save')}catch(e){if(V!==v)return;V.rs='no'}paint()}
// What was said as text. In the app the phone's own speech recognition writes it down, from the recording where the phone can do that, otherwise while the learner speaks.
// Everywhere else the learner types it or uses the microphone of the keyboard. Only the text is kept, never the sound.
let tx=null;const tkey=()=>V.id+'.'+(V.name==='talk'?'o':'p')+V.i;
function paintText(){const e=$('#tx_');if(!e)return;const live=tx?.s==='live',busy=tx?.s==='busy';
 e.innerHTML=!tx?'<div class="row" style="justify-content:center;margin-top:14px"><button class="btn alt sm" data-a="astext">Meine Aufnahme als Text</button></div>'
 :`<div class="fb" style="margin-top:14px"><b>Ihr Text</b><p class="d" id="txs" style="margin:4px 0 10px" role="status">${busy?'Ihr Handy schreibt die Aufnahme auf …':live?'Sprechen Sie, Ihr Handy schreibt mit.':tx.s==='ok'?'Bitte kurz prüfen: Ihr Handy versteht nicht jedes Wort.':tx.s==='pack'?'Ihr Handy lädt jetzt das deutsche Sprachpaket. Versuchen Sie es später noch einmal, oder tippen Sie.':APP?.dictate&&APP.hears?.()?'Tippen Sie, was Sie gesagt haben, oder diktieren Sie es noch einmal.':'Tippen Sie, was Sie gesagt haben, oder nehmen Sie das Mikrofon Ihrer Tastatur.'}</p><textarea id="wt" data-k="${tkey()}" aria-label="Ihr Text" ${busy||live?'readonly':''}>${esc(S.text[tkey()]?.v||'')}</textarea><div class="row" style="margin-top:12px">${busy?'':live?'<button class="btn alt sm" data-a="dictate">Stopp</button>':`<button class="btn alt sm" data-a="copysaid">Text mit Auftrag kopieren</button>${APP?.dictate&&APP.hears?.()?'<button class="btn alt sm" data-a="dictate">Diktieren</button>':''}`}</div></div>`}
async function asText(){take?.a.pause();const v=V,i=V.i,can=APP?.transcribe&&APP.hears?.()==='file'&&take;tx={s:can?'busy':'',base:''};paintText();if(!can){if(!APP?.dictate)$('#wt')?.focus();return}note(tkey(),'');$('#wt').value='';
 try{const me=tx,d=await take.b.arrayBuffer(),c=new OfflineAudioContext(1,1,16000),a=await c.decodeAudioData(d),x=new OfflineAudioContext(1,Math.ceil(a.duration*16000),16000),q=x.createBufferSource();q.buffer=a;q.connect(x.destination);q.start();
  const f=(await x.startRendering()).getChannelData(0),o=new Int16Array(f.length);for(let k=0;k<f.length;k++)o[k]=Math.max(-1,Math.min(1,f[k]))*32767;const u=new Uint8Array(o.buffer);let z='';for(let k=0;k<u.length;k+=24576)z+=String.fromCharCode(...u.subarray(k,k+24576));
  if(V===v&&V.i===i&&tx===me)APP.transcribe(btoa(z))}catch(e){if(V===v&&V.i===i&&tx){tx.s='';paintText()}}}
function dictate(){if(tx?.s==='live'){APP.stopText();tx.s=S.text[tkey()]?.v?'ok':'';paintText();return}hush();take?.a.pause();tx={s:'live',base:($('#wt')?.value||'').trim()};paintText();APP.dictate()}
// {t: text so far, done: finished, pack: the German language pack is being downloaded}
window.wortText=o=>{if(!tx||tx.s!=='live'&&tx.s!=='busy')return;const t=[tx.base,o.t].filter(Boolean).join(' ');if(t)note(tkey(),t);const w=$('#wt');if(w){w.value=t;w.scrollTop=w.scrollHeight}if(o.done){tx.s=o.pack?'pack':t?'ok':'';if(t)FX.buzz('save');paintText()}};
// For any AI tool: what was said, and what the learner wants to know about it.
function saidPrompt(){const l=L(),lv=l.level,up={'A2+':'B1',B1:'B2','B1+':'B2',B2:'C1',C1:'C2'}[lv],t=V.name==='talk'&&l.talk,i=V.i,task=t?i===0?`Ich halte einen kurzen Vortrag: ${t.topic}\nPunkte: ${t.points.join('; ')}`:i<3?`Nach meinem Vortrag „${t.topic}“ antworte ich auf die Frage: ${t.ask[i-1].q}`:`Ich suche mit einer Kollegin oder einem Kollegen eine Lösung. ${t.solve.q}\nDie andere Person sagt: ${t.solve.say}`:`Ich erzähle eine Szene aus einer Geschichte mit eigenen Worten nach.\n\nDIE SZENE, aus „${l.title}“\n${strip(l.paragraphs[scene(l)-1].de.join(' '))}`;
 return`Du bist eine erfahrene Lehrkraft für Deutsch als Fremdsprache. Ich habe frei gesprochen, und mein Handy hat mitgeschrieben. Bitte prüfe mein gesprochenes Deutsch.

ÜBER MICH
Ich lerne Deutsch auf dem Niveau ${lv}. Mein Ziel ist C1, auch für den Beruf.

DIE AUFGABE
${task}

DAS HABE ICH GESAGT
${$('#wt').value.trim()}

BITTE BEACHTEN
Der Text ist automatisch aufgeschrieben. Bewerte Satzzeichen und Groß- und Kleinschreibung nicht. Wenn ein Wort gar nicht passt, hat das Handy es vielleicht falsch verstanden: Frag dann nach, statt es als Fehler zu zählen.

SO MÖCHTE ICH DIE ANTWORT
1. Mein Text korrigiert. Ändere nur, was falsch ist, und markiere die Änderungen fett.
2. Eine Liste der Grammatikfehler: falsch, richtig, kurze Regel.
3. Was hätte ich besser sagen können? Zeig mir drei Stellen und eine natürlichere Lösung.
4. Fehlt inhaltlich etwas Wichtiges?
5. Eine Fassung, wie man sie auf dem Niveau ${up} mündlich erzählen würde, nicht länger als mein Text.
6. Die eine Sache, auf die ich beim nächsten Mal achten soll.
Schreib in einfachem Deutsch. Schwierige Erklärungen bitte zusätzlich auf Englisch. Wenn etwas richtig ist, erfinde keinen Fehler.`}
const paint=()=>V.name==='talk'?paintTalk():paintSpeak(),clock_=x=>Math.floor(x/6e4)+':'+String(Math.floor(x/1e3)%60).padStart(2,'0');
// Work stories at C1: a short talk, two questions from the listeners, then a problem to solve with a colleague. Aimed-for length in seconds:
const LONG=[120,30,30,60];
function talk(){V.i??=first('o');mute();V.rs='';const t=L().talk,i=V.i,s=t.solve,ear=x=>`<div class="ask"><button class="ic" data-a="say" data-t="${esc(x)}" aria-label="Anhören">${ic.say}</button><p>${esc(x)}</p></div>`;
 shell('o',(i===0?`<div><p class="soft">Halten Sie einen kurzen Vortrag.</p><h2 style="margin-top:6px">${esc(t.topic)}</h2></div><div class="pts">${t.points.map(x=>`<label><input type="checkbox"><span>${esc(x)}</span></label>`).join('')}</div>${phrases(t.phrases)}`
  :i<3?`<div><p class="soft">Nach dem Vortrag fragt jemand:</p></div>${ear(t.ask[i-1].q)}`
  :`<div><h2>Finden Sie zusammen eine Lösung.</h2><p style="margin-top:8px">${esc(s.q)}</p></div>${ear(s.say)}${phrases(s.phrases)}`)+'<div id="sp_"></div>');paintTalk()}
function paintTalk(){const t=L().talk,i=V.i,r=V.rs,m=i?i<3?t.ask[i-1].a:t.solve.model:t.model,btn=(a,ico,x,c='')=>`<button class="rb ${c}" data-a="${a}"><span class="play">${ico}</span><span>${x}</span></button>`;
 $('#sp_').innerHTML=`<div class="rbs">${btn('rec',r==='on'?ic.stop:ic.mic,r==='on'?'Stopp':take?'Neu':'Aufnehmen',r==='on'?'live':'')}${take?btn('me',ic.next,'Anhören'):''}</div>
 ${r==='on'?`<div class="time" style="margin:14px 0 0"><i id="clb"></i></div>`:''}<p class="d" style="text-align:center;margin:12px 0">${r==='on'?`<span id="cl">0:00</span> von etwa ${clock_(LONG[i]*1e3)}`:r==='no'?'Kein Mikrofon. Sprechen Sie einfach laut.':take?(i?'Vergleichen Sie mit dem Beispiel.':'Haken Sie ab, was Sie gesagt haben.'):`Etwa ${LONG[i]<60?LONG[i]+' Sekunden':LONG[i]===60?'eine Minute':'zwei Minuten'}. Die Aufnahme wird nicht gespeichert.`}</p>
 ${take||r==='no'?`<details class="lesson"><summary>Beispiel ansehen</summary><p class="xs">${esc(m)}</p></details><div id="tx_"></div>`:''}
 <div class="row" style="justify-content:center;margin-top:14px">${take||r==='no'?'<button class="btn" data-a="spoke">Geschafft</button>':r==='on'?'':'<button class="lnk" data-a="skip" data-k="o">Heute nicht sprechen</button>'}</div>`;paintText()}
function spoke(){train('Sprechen');feel(true,$('[data-a=spoke]'));const o=V.name==='talk',k=o?'o':'p';solve(V.id,k+V.i,o?10:5);$('#sp_').lastElementChild.innerHTML=nextBtn(k)}

/* challenges */
function pool(){const seen=INDEX.filter(i=>S.done[i.id]),src=seen.length?seen:INDEX.slice(0,1),m=new Map();
 src.forEach(i=>{const l=ST[i.id];l.glossary.forEach(g=>m.set(g[0],meaning(g[1])));l.core.forEach(c=>m.set(c[0],meaning(c[1])));l.paragraphs.forEach(p=>p.w.flat().forEach(k=>{if(k<0){const e=entry(l,-k-1);m.set(e.de,meaning(e.en))}}))});words().forEach(([d,w])=>w.en&&m.set(d,w.en));return[...m].map(([de,en])=>({de,en}))}
// Words from the word box come first (the due ones before the rest), then story words fill up.
function mine(list){const o=list.map(w=>{const s=S.words[w.de];return{w,r:!s||s.x||s.l?2:s.due<=Date.now()?0:1}});return[0,1,2].flatMap(r=>shuffle(o.filter(x=>x.r===r).map(x=>x.w)))}
const nouns=()=>{const p=pool().filter(w=>/^(der|die|das) [A-ZÄÖÜ]/.test(w.de));if(p.length>=8)return p;return INDEX.flatMap(i=>ST[i.id].glossary).filter(g=>/^(der|die|das) /.test(g[0])).map(g=>({de:g[0],en:g[1]}))};
const PREP=/ (auf|an|um|über|von|mit|für|zu|aus|bei)$/,bare=s=>s.replace(PREP,'').replace(/^(sich|etwas|jemanden|jemandem) /,'');
const kind=w=>/^(der|die|das) /.test(w.de)?'n':/en$|ern$|eln$/.test(w.de.replace(PREP,''))?'v':'a';
const opts=(w,f)=>{const p=shuffle(pool().filter(x=>x[f]!==w[f]&&x.de!==w.de&&x.en!==w.en)),same=p.filter(x=>kind(x)===kind(w)),o=[];for(const x of[...same,...p])if(o.length<3&&!o.includes(x[f]))o.push(x[f]);return shuffle([...o,w[f]])};
const pic=b=>`<svg viewBox="0 0 120 80" fill="#fff" stroke="#17151a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
// "Passiv: Was wird gemacht?" becomes a title and a line below it
const two=t=>{const m=t.match(/^(.+?)(?:: |(?<=\?) )(.+)$/);return m?[m[1],m[2]]:[t]};
function play(){const b=S.best,n=learning().filter(x=>x[1].en).length,now=Date.now();
 put(`<div class="wrap"><h1 class="vh">Üben</h1>${todayCard()}<button class="tip" style="margin:-12px 0 26px" data-a="fehler"><span><b>Meine Fehler</b><span class="d">${errText()||'im Moment keine offenen'}</span></span>${ic.next}</button><h2>Kurze Spiele</h2><div class="chs">
 <button class="ch" style="--c:#ffcb2e" data-a="blitz" data-m="w">${pic('<circle cx="60" cy="44" r="30"/><path d="M60 44V24M60 44L74 52M54 6H66M60 6V14" fill="none"/>')}<b>Wort-Blitz</b><span>60 s · ${b.w?'Rekord '+b.w:'je 2 P'}</span></button>
 <button class="ch" style="--c:#ff9a76" data-a="blitz" data-m="a">${pic('<path d="M6 28H40V54H6Z"/><path d="M43 28H77V54H43Z" fill="#17151a"/><path d="M80 28H114V54H80Z"/><g stroke="none" fill="#17151a" font-family="Schibsted,sans-serif" font-weight="800" font-size="16" text-anchor="middle"><text x="23" y="46">der</text><text x="60" y="46" fill="#fff">die</text><text x="97" y="46">das</text></g>')}<b>Der, die, das</b><span>45 s · ${b.a?'Rekord '+b.a:'je 2 P'}</span></button>
 <button class="ch" style="--c:#8fdcb4" data-a="pairs">${pic('<path d="M10 12H52V38H10ZM68 42H110V68H68Z"/><path d="M52 25Q84 22 88 42" fill="none"/><path d="M68 12H110V30M10 52V68H52V50" fill="none" stroke-dasharray="2 7"/>')}<b>Paare finden</b><span>6 Paare · ${b.p?'Rekord '+(1000-b.p)+' s':'10 P'}</span></button></div>
 <h2 class="lh">Einzelne Übungen</h2><div class="acts">${[['grammatik','','Grammatik','Eine Regel, drei Sätze','gap'],['tests','','Stufentest','Was sitzt schon?','check'],...['h','d','b','p','w'].map(k=>{const a=ACT.find(x=>x[0]===k);return['solo',k,a[1],a[2],a[3]]})].map(([a,k,t,d,i])=>`<button data-a="${a}" data-k="${k}"><span class="bub">${ic[i]}</span><b>${t}</b>${ic.next}</button>`).join('')}</div></div>`)}
// One kind of exercise on its own: from the story already read where it is least done
function solo(b){const k=b.dataset.k,read=INDEX.filter(i=>S.done[i.id]?.read),l=read.length?shuffle(read).sort((x,y)=>share(x.id,items(ST[x.id])[k])-share(y.id,items(ST[y.id])[k]))[0].id:current()||INDEX[0].id;go(VIEW[k],{id:l,solo:1})}
function blitz(){const T=V.m==='w'?60:45;V.title=V.m==='w'?'Wort-Blitz':'Der, die, das';V.hit=0;V.miss=[];V.n=0;V.q=[];top_();
 put(`<div class="wrap narrow ex"><div class="time"><i id="tm" style="width:100%"></i></div><p class="row" style="justify-content:space-between"><b id="sc">0 Treffer</b><span class="soft" id="ts">${T} s</span></p><div id="qq"></div></div>`);
 const end=Date.now()+T*1000;tick=setInterval(()=>{const r=Math.max(0,end-Date.now());$('#tm').style.width=r/T/10+'%';const sec=Math.ceil(r/1000);if(sec<=5&&sec>0&&sec!==V.sec){V.sec=sec;FX.both('tick');FX.pop($('#ts'),1.3)}$('#ts').textContent=sec+' s';if(!r){clearInterval(tick);const h=V.hit;S.best[V.m]=Math.max(S.best[V.m]||0,h);const rec=h&&S.best[V.m]===h;go('result',{title:V.title,m:V.m,hit:h,miss:V.miss,pts:h*2,rec,redo:'blitz'});src=$('.big');award(h*2)}},100);ask()}
function ask(){if(!V.q.length)V.q=mine(V.m==='w'?pool():nouns()).reverse();const w=V.w=V.q.pop();V.lock=0;
 if(V.m==='a'){const[a,...r]=spoken(w.de).split(' ');V.ok=a;$('#qq').innerHTML=`<h2 class="q">${esc(r.join(' '))}</h2><p class="soft" style="text-align:center;margin:-14px 0 20px">${esc(w.en)}</p><div class="opts o3">${['der','die','das'].map(x=>`<button class="opt" data-a="hit" data-v="${x}">${x}</button>`).join('')}</div>`}
 else{V.ok=w.en;$('#qq').innerHTML=`<h2 class="q" lang="de">${esc(spoken(w.de))}</h2><div class="opts o2">${opts(w,'en').map(x=>`<button class="opt" data-a="hit" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`}
 fitW($('#qq'));FX.enter($('#qq'),26)}
function hit(b){if(V.lock)return;V.lock=1;train('Wortschatz');const ok=b.dataset.v===V.ok,v=V;$$('#qq .opt').forEach(o=>{if(o.dataset.v===V.ok)o.classList.add('ok')});feel(ok,b);if(ok){V.hit++;$('#sc').textContent=V.hit+' Treffer';FX.pop($('#sc'),1.15)}else{b.classList.add('no');missed('w:'+V.w.de,0,V.w.en);slip(V.w.de);if(!V.miss.some(m=>m.de===V.w.de))V.miss.push(V.w)}setTimeout(()=>{if(V===v)ask()},ok?260:1100)}
function pairs(){V.title='Paare finden';top_();const s=mine(pool()),p=[];for(const w of s)if(p.length<6&&!p.some(x=>x.en===w.en))p.push(w);V.p=p;V.a=null;V.got=0;V.t0=Date.now();V.err=[];
 const de=shuffle(p),en=shuffle(p);put(`<div class="wrap narrow ex"><h2>Was gehört zusammen?</h2><div class="opts o2">${de.map((w,i)=>`<button class="opt" data-a="pair" data-s="de" data-k="${p.indexOf(w)}">${esc(spoken(w.de))}</button><button class="opt" data-a="pair" data-s="en" data-k="${p.indexOf(en[i])}">${esc(en[i].en)}</button>`).join('')}</div></div>`)}
function pair(b){if(!V.a||V.a.dataset.s===b.dataset.s){V.a?.classList.remove('sel');if(V.a)V.a.style.background='';V.a=b;FX.both('pick');b.style.background='var(--f)';b.style.color='var(--k)';$$('[data-a=pair]').forEach(x=>{if(x!==b)x.style.color=''});return}
 const a=V.a;V.a=null;a.style.background=a.style.color='';if(a.dataset.k===b.dataset.k){[a,b].forEach(x=>{x.classList.add('ok');x.disabled=true});train('Wortschatz');FX.pop(a);feel(true,b);if(++V.got===6){const s=Math.min(999,Math.round((Date.now()-V.t0)/1000));const rec=1000-s>(S.best.p||0);S.best.p=Math.max(S.best.p||0,1000-s);const m=V.err;setTimeout(()=>{if(V.name!=='pairs')return;go('result',{title:'Paare finden',m:'p',secs:s,miss:m,pts:10,rec,redo:'pairs'});src=$('.big');award(10)},500)}}
 else{const w=V.p[a.dataset.s==='de'?a.dataset.k:b.dataset.k];if(!V.err.includes(w)){V.err.push(w);missed('w:'+w.de,0,w.en);slip(w.de)}FX.shake(a);feel(false,b);[a,b].forEach(x=>x.classList.add('no'));setTimeout(()=>[a,b].forEach(x=>x.classList.remove('no')),500)}}
function result(){const r=V,end=r.secs??r.hit,well=r.secs!=null||r.of&&r.hit>=r.of*.6||!r.of&&r.hit>0;
 queueMicrotask(()=>{const e=$('.big');if(!e)return;FX.count(0,end,Math.min(900,end*70),v=>{if(e.isConnected)e.textContent=v},1);if(well)later(()=>{if(V!==r)return;FX.both('win');FX.pop(e,1.25);FX.burst(...FX.mid(e),r.rec?70:36,cols(),r.rec?1.5:1.1)},Math.min(900,end*70)+60)});
 put(`<div class="wrap narrow ex" style="text-align:center;align-items:center;padding-top:36px"><p class="big">${r.secs??r.hit}</p><h2>${r.secs!=null?'Sekunden':r.of?`von ${r.of} richtig`:'Treffer'}</h2>${r.rec?'<p class="rec">Neuer Rekord!</p>':''}<p class="soft">+${r.pts} Punkte</p>${r.up?.length?`<p><b>Neu in „Gelernt“:</b> ${r.up.map(esc).join('; ')}</p>`:''}
 ${r.miss.length?`<div style="width:100%;text-align:left"><h3>Diese Wörter noch einmal ansehen</h3><ul class="wl">${r.miss.map(w=>`<li><button class="ic" data-a="say" data-t="${esc(spoken(w.de))}" aria-label="Anhören">${ic.say}</button><span><b>${esc(w.de)}</b><br><span class="d">${esc(w.en)}</span></span><span></span><span></span></li>`).join('')}</ul>${r.miss.every(w=>has(w.de))?'<p class="d" style="margin-top:10px">Sie liegen im Wortkasten und kommen bald wieder.</p>':'<button class="btn alt" data-a="keepall" style="margin-top:12px">Alle in den Wortkasten</button>'}</div>`:''}
 <div class="row">${flow?'<button class="btn" data-a="step">Weiter</button>':r.to==='q'?'<button class="btn" data-a="act" data-k="q">Zu den Fragen</button>':r.to==='k'?'<button class="btn" data-a="krimi">Zur Serie</button>':r.redo?`<button class="btn" data-a="redo">${r.more||'Noch einmal'}</button>`:''}${flow?'':r.home?`<button class="btn${r.redo?' alt':''}" data-a="home">Fertig</button>`:'<button class="btn alt" data-a="play">Andere Übung</button>'}</div></div>`)}
// A finished step of the daily unit is marked, then the next one starts
function done1(v){if(v.mode==='mine')mark_(v.id,'mine');if(flow)step();else go(isK(v.id)?'krimi':v.id?'story':'play',isK(v.id)?{}:{id:v.id})}
/* one session: words to repeat, new words, grammar sentences */
function session(mode,o={}){let q,p;
 if(mode==='today'){p=plan();q=[...p.w.map(de=>({k:'w',de})),...p.n.map(d=>({k:'n',d})),...(p.g?gsteps(p.g.id):[])]}
 else if(mode==='mine'){const w=newFrom(o.id).slice(0,12);q=w.map(([de])=>({k:'w',de}));if(flow||!q.length)q.push(...storyNew(o.id).slice(0,Math.max(0,5-w.length)).map(d=>({k:'n',d})));if(!q.length)return done1({mode,...o})}
 else if(mode==='wq'){const d=due();q=shuffle(d.length?d:learning().filter(([,w])=>w.en)).slice(0,20).map(([de])=>({k:'w',de}))}
 else if(mode==='err'){const g=errs('g:').slice(0,4).flatMap(e=>{const n=gs(e.id).next;return[e.j[0],n===e.j[0]?(n+1)%9:n].map(j=>({k:'g',t:e.id,j}))});q=[...errs('w:').slice(0,6).map(e=>({k:'w',de:e.id,en:e.en})),...shuffle(g)]}
 else if(mode==='more')q=unseen().slice(0,5).map(d=>({k:'n',d}));
 else if(mode==='mix'){const now=Date.now(),r=t=>{const g=gs(t.id);return g.b&&g.due<=now?0:g.b?2:1};q=shuffle(glist(glevel())).sort((a,b)=>r(a)-r(b));q=[...q,...q,...q,...q].slice(0,10).map((t,i,a)=>({k:'g',t:t.id,j:(gs(t.id).next+a.slice(0,i).filter(x=>x===t).length)%9}))}
 else q=gsteps(o.t);
 if(!q.length)return go('play');
 go('review',{...o,mode,q,i:0,hit:0,of:0,pt:0,miss:[],up:[],title:{today:'Wortschatz für heute',mine:'Neue Wörter',topic:'Grammatik',mix:'Grammatik',err:'Meine Fehler',wq:'Wörter üben',more:'Neue Wörter'}[mode]})}
const put_=(x)=>{const g=V.q.findIndex((y,i)=>i>V.i&&y.k==='g');V.q.splice(g<0?V.q.length:g,0,x)};
function review(){if(V.i>=V.q.length)return done_();const s=V.q[V.i],bar=`<div class="steps">${V.q.map((_,i)=>`<i class="${i<V.i?'d':i===V.i?'n':''}"></i>`).join('')}</div>`,wrap=h=>put(`<div class="wrap narrow ex">${bar}${h}</div>`);
 if(s.k==='g'){if(s.f)V.gh=0;return wrap(gask(topic(s.t),s.j))}
 if(s.k==='n'){const[de,en,lv,ex,xe]=s.d;return wrap(`<p class="soft">Neues Wort &nbsp;<span class="lv">${lv}</span></p><div class="nw"><h2 style="flex:1">${esc(de)}</h2><button class="ic" data-a="say" data-t="${esc(spoken(de))}" aria-label="Anhören">${ic.say}</button></div><p style="font-size:var(--t3);margin-top:-10px">${esc(en)}</p><div class="fb"><p style="font:400 var(--t3)/1.45 Literata,serif">${esc(ex)}</p><p class="d" style="margin-top:4px" lang="en">${esc(xe)}</p></div>${pattern(de)}<div class="row"><button class="btn" data-a="learn">Lernen</button><button class="btn alt" data-a="know">Kenne ich schon</button></div>`)}
 const de=s.de,w=has(de)?S.words[de]:s.en&&{en:s.en,b:1};if(!w){V.i++;return review()}const type=w.b>=3;V.w={de,en:w.en};
 wrap(type?`<p class="soft">Wie heißt das auf Deutsch?</p><h2 class="q" style="padding:8px 0">${esc(w.en)}</h2><input type="text" id="ty" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Deutsches Wort"><div class="bank">${['ä','ö','ü','ß'].map(c=>`<button class="chip" data-a="uml">${c}</button>`).join('')}</div><div id="fb"><button class="btn" data-a="chkr">Prüfen</button></div>`
 :`<h2 class="q">${esc(w.b===1?spoken(de):w.en)}</h2><div class="opts">${opts(V.w,w.b===1?'en':'de').map(x=>`<button class="opt" data-a="rv" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div><div id="fb"></div>`);$('#ty')?.focus()}
const tally=(ok,p)=>{V.of++;if(ok){V.hit++;V.pt+=p;award(p)}};
function judged(ok,p){train('Wortschatz');score('v',ok);const w=V.w;ok?fixed('w:'+w.de):missed('w:'+w.de,0,w.en);const s=V.q[V.i],x=example(w.de,S.words[w.de]);feel(ok,$('.opt.no')||$('.opt.ok')||$('#ty'));if(grade(w.de,ok))V.up.push(spoken(w.de));tally(ok,p);
 if(!ok){if(!V.miss.some(m=>m.de===w.de))V.miss.push(w);if((s.n||0)<2)put_({...s,n:(s.n||0)+1})}
 reveal('#fb',`<div class="fb ${ok?'g':'b'}"><b>${ok?'Richtig.':'Merken:'}</b> ${esc(w.de)} = ${esc(w.en)}${x?`<p class="xs">${esc(x[0])}</p>`:''}${pattern(w.de,w.en,1)}</div><div class="row" style="margin-top:14px"><button class="btn" data-a="nxr">Weiter</button></div>`);$('[data-a=nxr]').focus()}
function done_(){const v=V;if(v.mode==='mine')mark_(v.id,'mine');if(!v.of&&flow)return step();
 const left=v.mode==='today'&&due().length;
 go('result',{id:v.id,home:v.home,title:v.title,hit:v.hit,of:v.of,miss:v.miss,up:v.up,pts:v.pt,to:v.mode==='mine'?isK(v.id)?'k':'q':'',redo:v.mode==='topic'?'drill':['more','mix'].includes(v.mode)||v.mode==='err'&&errText()?v.mode:left?'today':'',more:v.mode==='topic'?'Drei weitere Sätze':v.mode==='err'?'Weiter üben':v.mode==='mix'?'Zehn weitere Sätze':v.mode==='more'?'Fünf weitere Wörter':'Weitere fällige Wörter',t:v.t,mode:v.mode})}
const count=k=>{const d=today_();note('_day',{...d,[k]:(d[k]||0)+1})};

const when=w=>{const d=Math.ceil((w.due-Date.now())/DAY);return d<1?'heute':d===1?'morgen':'in '+d+' Tagen'};
function box(){const a=learning().sort((a,b)=>b[1].t-a[1].t),b=learned().sort((a,b)=>b[1].t-a[1].t),g=!!V.l,w=g?b:a,n=due().length,row=(k,t,d,off)=>`<button class="tip" data-a="${k}" ${off?'disabled':''}><span><b>${t}</b><span class="d">${d}</span></span>${ic.next}</button>`;
 put(`<div class="wrap narrow">${a.length?`<button class="today" data-a="wq"><span><b>Wörter üben</b><span>${n?(n===1?'1 Wort ist':n+' Wörter sind')+' heute dran':'Heute ist nichts fällig, üben geht immer'}</span></span>${ic.next}</button>`:''}${row('more','Neue Wörter entdecken','Fünf Wörter, die in keiner Geschichte stehen')}
 <div class="seg big2"><button data-a="tab" aria-pressed="${!g}">Lernen (${a.length})</button><button data-a="tab" data-l="1" aria-pressed="${g}">Gelernt (${b.length})</button></div>
 <p class="d" style="margin:12px 0">${g?(b.length?'Diese Wörter sitzen. Bei einem Fehler im Spiel lernen Sie sie neu.':'Ein Wort kommt hierher, wenn Sie es fünfmal mit wachsendem Abstand gewusst haben.'):a.length?'Karteikarten brauchen Sie nicht: Profi fragt diese Wörter in jeder Einheit, beim Üben und in den Spielen ab. Fünfmal gewusst heißt gelernt.':'Tippen Sie beim Lesen auf ein Wort und legen Sie es in den Wortkasten. Profi fragt es dann immer wieder ab, bis es sitzt.'}</p>
 <ul class="wl">${w.map(([d,x])=>`<li><button class="ic" data-a="say" data-t="${esc(spoken(d))}" aria-label="Anhören">${ic.say}</button><span><b>${esc(d)}</b><br><span class="d">${esc(x.en||'ohne Bedeutung')}</span></span>${g?`<button class="btn alt sm" data-a="relearn" data-de="${esc(d)}">Wieder üben</button>`:`<span class="d">${when(x)}</span>`}<button class="ic" data-a="drop" data-de="${esc(d)}" aria-label="${esc(d)} entfernen">${ic.x}</button></li>`).join('')}</ul></div>`)}

/* ---------- events ---------- */
function finish(k){const id=V.id,o=Object.keys(VIEW).filter(x=>hasEx(id,x)),n=o[o.indexOf(k)+1];mark_(id,k);if(flow)step();else if(V.solo)go('play');else n?go(VIEW[n],{id}):go('story',{id})}
const turned=()=>{if(V.name!=='result')FX.enter($('#main .ex'),30)};
const A={
 xl:b=>{const y=b.getBoundingClientRect().top;note('_set',{...settings(),xl:settings().xl==='en'?'de':'en'});xlang();$('#main').scrollTop+=b.getBoundingClientRect().top-y},home:()=>go('home'),seen:b=>{note('_in',{...read_('_in',{}),[b.dataset.k]:1});render();$('#main').scrollTop=0},
 about:b=>go('about',b?.dataset.v?{en:true}:{}),grammatik:()=>go('grammatik'),solo,wq:()=>session('wq'),more:()=>session('more'),mix:()=>session('mix'),err:()=>session('err'),voice:b=>{const n=b.dataset.n;hush();if(APP)APP.voice(n);else{localStorage.setItem(VK,n);findVoice()}$$('.vo button').forEach(x=>x.setAttribute('aria-pressed',x===b));say('Guten Tag! So klinge ich, wenn ich Ihnen eine Geschichte vorlese.',.92*speed())},mvoice:()=>APP.moreVoices(),fehler:()=>go('fehler'),krimi:()=>go('krimi'),season:b=>{V.s=+b.dataset.v;render()},folge:b=>go('read',{id:b.dataset.id}),clue:guess,tests:()=>go('tests'),tnew,ta,tgo:()=>go('test',paused),lang:()=>{if(V.name==='about')V.en=!V.en;else note('_about',S.text._about?.v==='en'?'de':'en');const y=$('#main').scrollTop;render();$('#main').scrollTop=y},
 bell:b=>{note('_rem',{...rem(),on:+b.dataset.v});remind(1);if(V.name==='profil'){const y=$('#main').scrollTop;render();$('#main').scrollTop=y}else{b.hidden=true;toast('Erinnerung um '+rem().t+' Uhr')}},hw,
 fl:b=>{note('_set',{...settings(),fl:b.dataset.v});list();$(`.fs [data-v="${b.dataset.v}"]`)?.focus({preventScroll:true})},fg:b=>{note('_set',{...settings(),fg:b.dataset.v});render()},
 konto:()=>go('konto'),kneu:b=>{V.mail=$('#km').value;V.neu=+b.dataset.v;V.er='';V.ok=null;render()},kdel:()=>go('konto',{del:1}),kout:()=>kdo(async()=>{await syncNow();SY.leave();sy={st:'',at:0}}),
 kforgot:()=>kdo(async m=>{if(!/^\S+@\S+$/.test(m))throw{code:'mail'};try{await SY.forgot(m)}catch(e){if(e.code!=='EMAIL_NOT_FOUND')throw e}V.ok=['Wenn es zu dieser Adresse ein Konto gibt, bekommen Sie gleich eine E-Mail. Damit wählen Sie ein neues Passwort.','If there is an account with this address, you will get an e-mail shortly. It lets you choose a new password.']}),
 name:()=>{V.nm=1;render();$('#nm').focus()},named:()=>{note('_name',{n:$('#nm').value.trim()});V.nm=0;render()},goal:b=>{const g=Math.max(10,Math.min(200,goalOf()+ +b.dataset.d)),y=$('#main').scrollTop;note('_goal',{h:[...goals().filter(x=>x[0]<day()),[day(),g]]});render();$('#main').scrollTop=y;$(`[data-a=goal][data-d="${b.dataset.d}"]`)?.focus()},
 plp:()=>V.au.on?hush():playIt(),plr:()=>{note('_set',{...settings(),r:faster()});$('#plr').textContent=spd();if(V.au.on)playIt()},unit:()=>{const id=current();flow={id,u:unitOf(id)};note('_unit',{id});const f=flow;step();flow=V.name==='unit'?null:f},step,
 start:b=>{note('_set',{...settings(),st:b.dataset.v,l:b.dataset.v.slice(0,2),fl:b.dataset.v});render()},plan:()=>{note('_unit',{id:V.id});toast('Ab jetzt ganz oben auf der Startseite');render()},
 astext:asText,dictate,copysaid:async b=>{if($('#wt').value.trim().split(/\s+/).length<4){toast('Hier steht noch zu wenig Text');return}const ok=await copy(saidPrompt());if(ok){FX.both('save');b.textContent='Kopiert. Jetzt einfügen.'}else toast('Kopieren geht hier nicht')},
 copyai:async b=>{const ok=await copy(aiPrompt());if(ok){FX.both('save');b.textContent='Kopiert. Jetzt einfügen.'}else toast('Kopieren geht hier nicht')},
 pict,rec:record,me:()=>{hush();take.a.currentTime=0;take.a.play().catch(()=>{})},spoke,skip:b=>finish(b.dataset.k),
play:()=>go('play'),words:()=>go('words'),story:b=>go('story',{id:b.dataset.id}),
 up:()=>{const n=V.name,id=V.id;if(isK(id)){go('krimi',{s:KRIMI[kNo(id)].s});return}if(n==='krimi'){go('home');$('#main').scrollTop=homeY;return}if(n==='story'){go('home');$('#main').scrollTop=homeY;return}
  if(n==='test'){paused=V;go('tests');return}if(n==='tend'){go('tests');return}if(V.mode==='err'){go('fehler');return}
  if(['unit','about'].includes(n)||V.home)go('home');else if(n==='konto')V.del?go('konto'):go('profil');else if(V.solo||!id&&!['topic','review','result'].includes(n))go('play');else if(['wq','more'].includes(V.mode))go('words');else if(n==='topic'||['topic','mix'].includes(V.mode))go('grammatik');else id?go('story',{id}):go('play')},
 act:b=>go(VIEW[b.dataset.k],{id:V.id}),pg:b=>turn(+b.dataset.d),aloud:()=>V.al?quiet():aloud(V.page),speed:()=>{const a=V.al;note('_set',{...settings(),r:faster()});if(a)aloud(a.i,a.j);paintCtl()},
 en:b=>{const e=$('#en'+V.page);e.hidden=!e.hidden;b.setAttribute('aria-expanded',!e.hidden);const t=e.parentElement;t.scrollTop=e.hidden?0:t.scrollHeight>t.clientHeight?t.scrollTop+e.getBoundingClientRect().top-t.getBoundingClientRect().top-8:0},
 say:b=>{const t=b.dataset.t;hush();say(t,.92*(t.length>30?speed():1))},shut:closeSheet,close:()=>{$('#over').hidden=true},
 keep:()=>{if(has(SH.de)){drop(SH.de);toast('Entfernt')}else{keep(SH.de,SH.en,V.id,SH.p);toast('Gemerkt');FX.both('save');FX.burst(...FX.mid($('#sheet .stick .btn')),14,cols(),.8)}closeSheet()},
 ans:b=>answer(+b.dataset.j),nx:()=>{V.i++;render();$('#main').scrollTop=0;turned()},again:()=>render(),
 fin:b=>{const k=b.dataset.k,all=share(V.id,items(L())[k])===1;finish(k);if(all&&V.name!=='unit'){FX.both('win');FX.burst(innerWidth/2,innerHeight*.3,34,cols(),1.2)}},
 jo:jobJudge,
 gr:b=>{if(V.name==='gaps'){const t=V.g.t,k=V.i%3,ok=gjudge(b,!k,nextBtn('g'));if(ok)solve(V.id,'m'+V.i,5);if(k===2&&!gs(t.id).b)setTopic(t.id,{b:1,due:Date.now()+DAY,next:(group(t,V.id)+3)%9})}
  else{const s=V.q[V.i],ok=gjudge(b,s.f,'<button class="btn" data-a="nxr">Weiter</button>');tally(ok,5);if(ok)V.gh++;
   // a mistake brings the rule back tomorrow, a right answer lets it rest for a week
   if(V.mode==='mix'){const g=gs(s.t);setTopic(s.t,{b:g.b||1,due:ok?Math.max(g.due,Date.now()+DAY*7):Date.now()+DAY,next:(s.j+1)%9})}
   if(s.z){const g=gs(s.t),n=V.gh===3?Math.min(5,(g.b||1)+1):V.gh===2?Math.max(1,g.b):1;setTopic(s.t,{b:n,due:Date.now()+DAY*Math.max(1,STEPS[n-1]),next:(g.next+3)%9});if(V.mode==='today')count('g')}}},
 mark:b=>{const g=gs(b.dataset.t);setTopic(b.dataset.t,{saved:g.saved?0:1});toast(g.saved?'Nicht mehr gemerkt':'Thema gemerkt');if(V.name==='topic')render();else{b.textContent=g.saved?'Thema merken':'Gemerkt';b.setAttribute('aria-pressed',!g.saved)}},
 topic:b=>go('topic',{t:b.dataset.t}),drill:b=>session('topic',{t:b.dataset?.t||V.t}),today:()=>session('today',{home:V.home||['home','unit'].includes(V.name)}),mine:()=>session('mine',{id:V.id}),
 learn:()=>{const d=V.q[V.i].d;keep(d[0],d[1],d[5]||'neu',d[6]);if(!d[5])count('n');train('Wortschatz');put_({k:'w',de:d[0]});FX.both('save');V.i++;render();turned()},
 know:()=>{const d=V.q[V.i].d;S.words[d[0]]={en:d[1],src:d[5]||'neu',...(d[6]?{p:d[6]}:{}),b:5,l:1,due:0,t:Date.now()};save();V.kn=(V.kn||0)+1;if(V.kn<=5){const q=V.q.filter(x=>x.k==='n').map(x=>x.d[0]),n=(d[5]?storyNew(d[5]):unseen()).find(x=>!q.includes(x[0]));if(n){let i=V.i;while(V.q[i+1]?.k==='n')i++;V.q.splice(i+1,0,{k:'n',d:n})}}else if(!d[5])count('n');V.i++;render();turned()},
 tab:b=>{V.l=b.dataset.l;render()},set:b=>{const k=b.dataset.k,v=k==='st'||k==='xl'?b.dataset.v:+b.dataset.v;note('_set',{...settings(),[k]:v,...(k==='st'?{l:v.slice(0,2)}:{})});if(k==='snd'||k==='hap'){FX.on[k]=v;if(v)k==='snd'?FX.play('good',1):FX.buzz('win')}const y=$('#main').scrollTop;render();$('#main').scrollTop=y;$(`[data-a=set][data-k="${k}"][data-v="${b.dataset.v}"]`)?.focus()},wipe,wiped,profil:()=>go('profil'),
 relearn:b=>{const w=S.words[b.dataset.de];S.words[b.dataset.de]={...w,l:0,b:1,due:Date.now(),t:Date.now()};save();render()},
 add:b=>{if($('[data-a=chkb]')){V.line.push(+b.dataset.i);paintBuild();FX.both('pick',V.line.length-1);FX.pop($('#line').lastElementChild,1.12)}},rem:b=>{V.line.splice(+b.dataset.k,1);paintBuild()},chkb:checkBuild,
 chkd:checkDict,chkw:checkWrite,blitz:b=>go('blitz',{m:b.dataset.m}),pairs:()=>go('pairs'),hit,pair,
 redo:()=>['drill','today','more','mix','err'].includes(V.redo)?A[V.redo]({}):go(V.redo,V.redo==='blitz'?{m:V.m}:{}),keepall:b=>{V.miss.forEach(w=>keep(w.de,w.en));b.disabled=true;b.textContent='Gemerkt'},
 rv:b=>{const w=V.w,ok=b.dataset.v===w.en||b.dataset.v===w.de;$$('.opt').forEach(o=>{o.disabled=true;if([w.en,w.de].includes(o.dataset.v))o.classList.add('ok')});if(!ok)b.classList.add('no');judged(ok,3)},
 uml:b=>{const t=$('#ty');t.setRangeText(b.textContent,t.selectionStart,t.selectionEnd,'end');t.focus()},
 chkr:()=>{const t=$('#ty');if(!t.value.trim()||t.disabled)return;t.disabled=true;const de=V.w.de,f=s=>norm(bare(spoken(s))),g=f(t.value.trim()),art=/^(der|die|das) /,ok=g===f(de),half=!ok&&g===f(de.replace(art,''));judged(ok,5);if(half)$('#fb .fb').append(' Der Artikel gehört dazu.')},
 nxr:()=>{V.i++;render();turned()},drop:b=>{drop(b.dataset.de);render()}};
// These give their own, stronger sign
const QUIET=new Set(['ans','gr','rv','hit','pair','add','chkb','chkd','chkw','chkr','keep','learn','pict','clue','hw','ta','spoke']);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');
 if(b){if(!b.disabled){if(!QUIET.has(b.dataset.a))FX.buzz('tap');FX.wake();A[b.dataset.a](b)}return}
 const h=e.target.closest('.hot'),w=e.target.closest('.w');
 if(V.name==='read'&&h){closeSheet();[...h.ownerSVGElement.querySelectorAll('.hot')].filter(x=>x.dataset.de===h.dataset.de).forEach(x=>{x.classList.add('on');FX.pop(x,1.1)});FX.buzz('pick');sheet(h.dataset.de,h.dataset.en);hush();say(h.dataset.de);return}
 if(w){closeSheet();FX.buzz('tap');const box=w.closest('[data-s]'),[i,j]=box.dataset.s.split('.'),p=L().paragraphs[i],f=entry(L(),+w.dataset.k);w.classList.add('on');if(/ |\(/.test(f.de)||!norm(f.de).startsWith(norm(w.textContent).slice(0,3)))box.querySelectorAll(`[data-k="${w.dataset.k}"]`).forEach(x=>x.classList.add('on'));const fk=w.dataset.f,ch=fk&&L().forms[fk][3];if(ch)box.querySelectorAll('[data-f]').forEach(x=>{const c=L().forms[x.dataset.f][3];if(c&&c[0]===ch[0])x.classList.add('on')});
  const fs=L().forms,so=fk&&fs[fk][1]==='Verbteil'&&[...box.querySelectorAll('[data-f]')].find(x=>fs[x.dataset.f][0]===fs[fk][0]&&fs[x.dataset.f][1]!=='Verbteil'),sib=so&&{f:so.dataset.f,w:trim(so.textContent)};
  sheet(f.de,f.en,[strip(p.de[j]),p.enS?.[j]],fk?verb(L(),fk,trim(w.textContent),sib):'',box.dataset.s);
  // keep the tapped word visible above the panel
  const pg=w.closest('.page'),s=$('#sheet'),d=w.getBoundingClientRect().bottom-s.getBoundingClientRect().top+36;if(d>0)pg.style.setProperty('--up',-d+'px');return}
 if(!e.target.closest('#sheet'))closeSheet()});
document.addEventListener('input',e=>{if(e.target.id==='rt'&&e.target.value){note('_rem',{...rem(),t:e.target.value});remind()}
 if(e.target.id==='wt'){S.text[e.target.dataset.k]={v:e.target.value,t:Date.now()};save()}});
document.addEventListener('keydown',e=>{const typing=/INPUT|TEXTAREA/.test(e.target.tagName);
 if(e.key==='Escape'){closeSheet();$('#over').hidden=true}
 else if(e.key==='Enter'&&e.target.id==='ty'){e.preventDefault();A.chkr()}
 else if(e.key==='Enter'&&e.target.id==='nm')A.named()
 else if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('hot')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
 else if(V.name==='read'&&!typing&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}});

// Back button of the Android app: true means "handled here", false closes the app
window.wortBack=()=>{if(!$('#over').hidden)$('#over').hidden=true;else if(!$('#sheet').hidden)closeSheet();else if(TABS.includes(V.name))go('home');else if(V.name==='home')return false;else A.up();return true};

/* ---------- start ---------- */
WEB?.init({get V(){return V},get S(){return S},get INDEX(){return INDEX},get KRIMI(){return KRIMI},get flow(){return flow},get seq(){return seq},ST,SERIES,UNITS,ACT,LV,esc,ic,put,art,items,share,overall,current,unitOf,stepDone,storyDone,hasEx,nameOf,nameIs,plan,planText,today_,settings,pts,total,goalOf,streak,weekRow,due,errText,chips,newFrom,dict,scene,colour,kNext,kOpen,kDone,kWhen,kFo,kOf,kSeas,kIn,read_,render,go,turn,closeSheet});
(async()=>{try{
 [INDEX,KRIMI]=(await Promise.all(['index','krimi'].map(f=>text(`stories/${f}.json`)))).map(x=>JSON.parse(x));
 [DECK,TOPICS,VERBS,SENSES,TX]=(await Promise.all(['new','grammar','verbs','senses','tests'].map(f=>text(`stories/${f}.json`)))).map(x=>JSON.parse(x));
 const st=await Promise.all([...KRIMI,...INDEX].map(i=>text(`stories/${i.id}.json`)));
 st.forEach(s=>{const l=JSON.parse(s);ST[l.id]=l});repair();remind();route();syncNow();document.fonts?.ready.then(()=>fitW())
}catch(e){put('<p class="wait">Die Geschichten konnten nicht geladen werden. Bitte laden Sie die Seite neu.</p>')}})();
if(!APP&&'serviceWorker'in navigator&&window.top===window)try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
}
