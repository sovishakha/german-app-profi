// Game feel: sounds, vibration and small animations. Sounds are computed, so there are no audio files to load.
const FX=(()=>{
const APP=window.WortApp,mq=matchMedia('(prefers-reduced-motion:reduce)'),calm=()=>mq.matches;
const on={snd:1,hap:1};

/* ---------- sound ---------- */
let ctx=null,out=null;
function wake(){if(!on.snd)return null;try{
 if(!ctx){const X=window.AudioContext||window.webkitAudioContext;if(!X)return null;ctx=new X({latencyHint:'interactive'});out=ctx.createGain();out.gain.value=.55;const c=ctx.createDynamicsCompressor();out.connect(c);c.connect(ctx.destination)}
 if(ctx.state==='suspended')ctx.resume();return ctx}catch(e){return null}}
document.addEventListener('visibilitychange',()=>{if(ctx&&document.hidden)ctx.suspend()});
function osc(f,at,len,g,type='sine',to){const t=ctx.currentTime+at,o=ctx.createOscillator(),v=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+len);
 v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.006);v.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(v);v.connect(out);o.start(t);o.stop(t+len+.02)}
// A wooden bar: the tone plus a short bright knock
const bar=(f,at=0,g=.3,len=.38)=>{osc(f,at,len,g);osc(f*3.93,at,len*.22,g*.35)};
const N=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98,1760]; // C major pentatonic, so any two notes fit
const SOUND={
 tap:()=>osc(1100,0,.035,.07,'sine',700),
 pick:(i=0)=>bar(N[Math.min(i,7)],0,.14,.16),
 good:(n=1)=>{const i=Math.min(n-1,7);bar(N[i],0,.28);bar(N[i+2],.085,.32,.5)},
 bad:()=>{osc(208,0,.16,.2,'triangle',170);osc(156,.11,.24,.2,'triangle',120)},
 save:()=>osc(380,0,.1,.26,'sine',980),
 tick:()=>osc(880,0,.05,.12,'triangle'),
 count:p=>osc(500+p*700,0,.04,.07,'triangle'),
 win:()=>[0,2,3,5].forEach((n,i)=>bar(N[n],i*.095,.28,i===3?.8:.35)),
 level:()=>{[0,2,3,5,3,5,7].forEach((n,i)=>bar(N[n],[0,.1,.2,.3,.46,.56,.66][i],.3,i===6?1.2:.35));[0,2,3].forEach(n=>osc(N[n]/2,.66,1.3,.12,'triangle'))}
};
const play=(k,x)=>{if(wake())try{SOUND[k](x)}catch(e){}};

/* ---------- vibration: [Android effect or -1, pause/buzz times in ms, strength 0-255] ---------- */
const BUZZ={tap:[2,[0,8],[0,70]],pick:[0,[0,12],[0,120]],good:[-1,[0,14,55,24],[0,120,0,220]],bad:[-1,[0,45],[0,110]],save:[0,[0,14],[0,150]],win:[-1,[0,16,70,16,70,40],[0,120,0,170,0,255]],level:[-1,[0,18,80,18,80,18,80,120],[0,110,0,150,0,200,0,255]]};
const canBuzz=!!APP?.buzz||(!!navigator.vibrate&&matchMedia('(pointer:coarse)').matches);
function buzz(k){const b=BUZZ[k];if(!on.hap||!b)return;try{if(APP?.buzz)APP.buzz(b[0],b[1].join(),b[2].join());else if(canBuzz)navigator.vibrate(b[1].slice(1))}catch(e){}}

/* ---------- confetti in the style of the drawings: flat shapes with a black outline ---------- */
let cv=null,g=null,bits=[],run=0;
function burst(x,y,n,cols,pow=1){if(calm())return;
 if(!cv){cv=document.createElement('canvas');cv.id='fx';cv.setAttribute('aria-hidden','true');document.body.append(cv);g=cv.getContext('2d')}
 const r=Math.min(2,devicePixelRatio||1);if(cv.width!==innerWidth*r||cv.height!==innerHeight*r){cv.width=innerWidth*r;cv.height=innerHeight*r}g.setTransform(r,0,0,r,0,0);
 for(let i=0;i<n;i++){const a=Math.random()*6.283,s=(2+Math.random()*5)*pow;bits.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-3.2*pow,r:4+Math.random()*4,a:Math.random()*6,va:(Math.random()-.5)*.3,k:i%3,c:cols[i%cols.length],t:0,l:34+Math.random()*26*pow})}
 bits=bits.slice(-160);if(!run)run=requestAnimationFrame(frame)}
let last=0;
function frame(now){const d=Math.min(3,(now-(last||now-16))/16.7);last=now;g.clearRect(0,0,innerWidth,innerHeight);
 bits=bits.filter(b=>b.t<b.l);
 for(const b of bits){b.t+=d;b.vy+=.28*d;b.vx*=1-.025*d;b.x+=b.vx*d;b.y+=b.vy*d;b.a+=b.va*d;const z=Math.max(0,Math.min(1,(b.l-b.t)/10))*b.r;g.save();g.translate(b.x,b.y);g.rotate(b.a);g.beginPath();
  if(b.k===0)g.arc(0,0,z,0,7);else if(b.k===1)g.rect(-z,-z*.7,z*2,z*1.4);else{g.moveTo(0,-z*1.2);g.lineTo(z*1.1,z*.8);g.lineTo(-z*1.1,z*.8);g.closePath()}
  g.fillStyle=b.c;g.fill();g.lineWidth=1.8;g.strokeStyle='#17151a';g.stroke();g.restore()}
 if(bits.length)run=requestAnimationFrame(frame);else{run=0;last=0;g.clearRect(0,0,innerWidth,innerHeight)}}

/* ---------- movement ---------- */
const move=(e,k,o)=>{if(e&&!calm()&&e.animate)return e.animate(k,o)};
const pop=(e,s=1.08)=>move(e,[{transform:'scale(1)'},{transform:`scale(${s})`,offset:.35},{transform:'scale(.97)',offset:.7},{transform:'scale(1)'}],{duration:340,easing:'ease-out'});
const shake=e=>move(e,[0,-7,6,-4,3,0].map(x=>({transform:`translateX(${x}px)`})),{duration:320});
const enter=(e,x=0)=>move(e,[{opacity:0,transform:x?`translateX(${x}px)`:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:210,easing:'cubic-bezier(.2,.8,.3,1)'});
const mid=e=>{const r=e?.getBoundingClientRect();return r&&r.width?[Math.max(20,Math.min(innerWidth-20,r.left+r.width/2)),Math.max(70,Math.min(innerHeight-30,r.top+r.height/2))]:[innerWidth/2,innerHeight*.45]};
// "+5" jumps out of the answer and lands on the points in the bar
function fly(t,from,to,done){const[x,y]=from,[a,b]=mid(to()),e=document.createElement('div');e.className='fly';e.textContent=t;e.setAttribute('aria-hidden','true');document.body.append(e);
 const p=(x,y,s)=>`translate(${x}px,${y}px) translate(-50%,-50%) scale(${s})`,end=()=>{if(e.isConnected){e.remove();done()}};
 e.animate([{transform:p(x,y,.4),opacity:0},{transform:p(x,y-34,1.25),opacity:1,offset:.25,easing:'ease-in'},{transform:p(x,y-38,1.1),opacity:1,offset:.45,easing:'cubic-bezier(.5,0,.8,.6)'},{transform:p(a,Math.min(b,30),.6),opacity:.9}],{duration:760,fill:'forwards'});setTimeout(end,770)}
function count(a,b,ms,show,tick){if(calm()||a===b){show(b);return}const t0=performance.now();let v=a;(function f(){const q=Math.min(1,(performance.now()-t0)/ms),n=Math.round(a+(b-a)*(1-(1-q)**2));if(n!==v){v=n;show(n);if(tick)play('count',q)}if(q<1)requestAnimationFrame(f)})()}
let pt=0;
function pill(t){let e=document.querySelector('#pill');if(!e){e=document.createElement('div');e.id='pill';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;e.className='';void e.offsetWidth;e.className='on';clearTimeout(pt);pt=setTimeout(()=>e.className='',1300)}
// People in the drawings blink, each at their own time
function blink(svg){if(!svg||calm())return;const eyes=[...svg.querySelectorAll('circle[r="2.3"]')];eyes.forEach((c,i)=>{c.classList.add('eye');c.style.animationDelay=-((i>>1)*1.7+(i>>1)%3*.9)+'s'})}
return{on,play,buzz,burst,pop,shake,enter,mid,fly,count,pill,blink,calm,canBuzz,wake,both:(k,x)=>{play(k,x);buzz(k)}}
})();
