// Draws every scene as an SVG: black line, white fills, one colour per story.
const fs=require('fs'),path=require('path');
const K='#17151a',W='#fff';
let T='#ffcb2e',D='#eeb200'; // field and its shade, set per story
const a=(f,w)=>`fill="${f}" stroke="${K}" stroke-width="${w}"`;
const P=(d,f=W,w=3)=>`<path d="${d}" ${a(f,w)}/>`;
const L=(d,w=3,c=K)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const S=(d,f=D)=>`<path d="${d}" fill="${f}"/>`;
const C=(x,y,r,f=W,w=3)=>`<circle cx="${x}" cy="${y}" r="${r}" ${a(f,w)}/>`;
const E=(x,y,rx,ry,f=W,w=3)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" ${a(f,w)}/>`;
const R=(x,y,w,h,f=W,r=2,s=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${a(f,s)}/>`;
const G=(t,...c)=>`<g transform="${t}">${c.join('')}</g>`;
const at=(x,y,s,...c)=>G(`translate(${x} ${y}) scale(${s})`,...c);
const hot=(de,en,...c)=>`<g class="hot" data-de="${de}" data-en="${en}">${c.join('')}</g>`;
const tube=(p,w,f)=>{const [s,m,e]=p,d=`M${s}Q${m} ${e}`;return L(d,w+6)+L(d,w,f)};
const HAIR={
 bob:P('M-22 15Q-27 -25 2 -25Q23 -24 21 -7Q8 -6 4 -13Q0 -3 -8 -1L-7 15Q-15 19 -22 15Z',K,2),
 short:P('M-20 3Q-25 -25 2 -25Q23 -23 20 -6Q8 -7 -2 -13Q-10 -8 -11 3Z',K,2),
 messy:P('M-20 5L-27 -4L-22 -10L-26 -20L-15 -20L-14 -30L-3 -24L6 -31L10 -23L21 -22L20 -7Q8 -7 -2 -12Q-9 -8 -11 4Z',K,2),
 bun:C(-7,-28,9,W)+P('M-20 4Q-25 -25 2 -25Q22 -23 20 -8Q6 -8 0 -14Q-8 -6 -12 5Z',W),
 tail:P('M-16 -10Q-44 -14 -38 16Q-34 24 -31 14Q-28 2 -16 2Z',K,2)+P('M-20 3Q-25 -25 2 -25Q23 -23 20 -8Q6 -8 0 -14Q-8 -6 -12 5Z',K,2),
 curly:[[-17,2],[-20,-9],[-13,-19],[-1,-24],[11,-21],[18,-12]].map(p=>C(p[0],p[1],9,K,1)).join(''),
 bald:P('M-20 6Q-25 -8 -16 -12Q-12 -4 -13 7Z',W)+L('M-2 13Q8 8 17 12',4),
 monk:P('M-20 5Q-25 -12 -18 -15Q0 -9 20 -13L20 -6Q8 -3 -4 -5Q-9 -1 -11 5Z',K,2),
 none:''};
const eye='<circle cx="5" cy="-1" r="2.3" fill="'+K+'"/><circle cx="14" cy="-1" r="2.3" fill="'+K+'"/>';
const FACE={
 happy:eye+L('M4 8Q10 14 16 7',2.4), flat:eye+L('M6 10L15 9',2.4), sad:eye+L('M5 12Q10 7 16 11',2.4),
 worry:eye+L('M5 11Q10 7 15 10',2.4)+L('M2 -7L7 -9M12 -9L17 -7',2),
 oh:eye+E(10,9,3,4,K,1)+L('M2 -8L7 -9M12 -9L17 -8',2),
 sleep:L('M2 0Q5 3 8 0M11 0Q14 3 17 0',2.2)+L('M7 9Q10 11 13 9',2.2),
 yawn:L('M2 0Q5 -3 8 0M11 0Q14 -3 17 0',2.2)+E(10,9,4,5.5,K,1), back:''};
// A drawing is one figure; ONLY (below) needs to find the parts of it again.
const mark=(n,s)=>s?`<!--${n}-->${s}<!--/${n}-->`:'';
// hip at 0,0; faces right unless flip:-1
function fig(o){
 const {x,y,s=1,flip=1,hair='bob',top=W,pants=K,skin=W,face='happy',tilt=0,coat,glasses,extra='',front='',
  legs=[[[-8,0],[-9,36],[-9,72]],[[8,0],[10,36],[9,72]]],
  arms=[[[-14,-50],[-22,-24],[-15,0]],[[14,-50],[22,-24],[16,0]]],head=[2,-85],hands=skin}=o;
 const shoe=p=>P(`M${p[2][0]-7} ${p[2][1]+5}q0 -9 8 -9q14 1 14 9z`,K,1);
 const arm=p=>o.gloves?tube(p,9,top)+mark('hand',C(p[2][0],p[2][1],7.5,o.gloves,2.6)+L(`M${p[2][0]-6} ${p[2][1]-9}h12`,3.4)):C(p[2][0],p[2][1],6,hands,2.6)+tube(p,9,top);
 return `<g transform="translate(${x} ${y}) scale(${s*flip} ${s})">`+
  arm(arms[0])+legs.map(l=>tube(l,10,pants)+shoe(l)).join('')+
  tube([[0,-55],[head[0]/2,-64],[head[0],head[1]+14]],8,skin)+
  mark('torso',P(coat?'M-17 -56Q0 -65 17 -56L24 30Q0 38 -24 30Z':'M-17 -56Q0 -65 17 -56L18 3Q0 9 -18 3Z',top)+
  (coat?L('M2 -58L3 33',2.4):''))+mark('extra',extra)+
  `<g transform="translate(${head}) rotate(${tilt})">`+C(0,0,20,skin)+(face==='back'?C(0,0,21,K,1):FACE[face]+HAIR[hair])+
  (glasses?mark('glasses',[4,16].map(x=>`<circle cx="${x}" cy="0" r="6" fill="none" stroke="${glasses===1?K:glasses}" stroke-width="${glasses===1?2:3.2}"/>`).join('')):'')+mark('cap',o.cap||'')+'</g>'+
  mark('arm',arm(arms[1]))+mark('front',front)+'</g>';
}
const key=(f=W)=>P('M12 -4L48 -4L48 10L41 10L41 4L35 4L35 12L28 12L28 4L12 4Z',f)+C(0,0,14,f)+C(-3,0,4.5,T);
const plant=h=>L(`M0 0Q2 ${-h/2} 0 ${-h}`)+P(`M0 ${-h*.4}Q-26 ${-h*.5} -28 ${-h*.85}Q-4 ${-h*.8} 0 ${-h*.4}Z`,K,1)+P(`M0 ${-h*.55}Q24 ${-h*.6} 28 ${-h}Q4 ${-h*.95} 0 ${-h*.55}Z`)+P(`M0 ${-h*.8}Q-14 ${-h} -6 ${-h*1.3}Q10 ${-h*1.1} 0 ${-h*.8}Z`)+P('M-15 0L15 0L11 26L-11 26Z');
const door=(w,h,f=W)=>R(-6,-6,w+12,h+6,D,2)+R(0,0,w,h,f,1)+R(w*.16,h*.09,w*.68,h*.3,f,1,2.2)+R(w*.16,h*.5,w*.68,h*.38,f,1,2.2);
const cup=P('M0 0L30 0Q30 24 15 24Q0 24 0 0Z')+L('M30 4Q42 4 38 13Q35 18 28 17')+L('M9 -8Q4 -15 10 -21M20 -8Q15 -15 21 -21',2.2);
const phone=(f=W)=>R(-7,-12,14,24,f,3,2.6);
const floor=(y=250,f=D)=>S(`M0 ${y}L400 ${y}L400 300L0 300Z`,f)+L(`M0 ${y}L400 ${y}`);
const lena=o=>fig({hair:'bob',top:W,pants:K,coat:1,...o});
const doc=o=>fig({hair:'tail',top:W,pants:K,coat:1,...o});
const brenner=o=>fig({hair:'bun',glasses:1,top:D,pants:W,...o});
const sit=[[[-6,0],[26,-6],[28,34]],[[6,2],[38,0],[40,40]]];
const window_=(w,h,f=W)=>R(0,0,w,h,f,1)+L(`M${w/2} 0V${h}M0 ${h/2}H${w}`,2.4)+R(-6,h,w+12,7);
const moon='M22 0A22 22 0 1 0 38 34A26 26 0 0 1 22 0Z';

// ---- shared pieces for the B1 stories
const A0=[[-14,-50],[-22,-24],[-15,0]],A1=[[14,-50],[22,-24],[16,0]],POINT=[[14,-50],[34,-42],[54,-48]],UP=[[14,-50],[34,-46],[32,-72]];
const HOLD=[[[-14,-50],[0,-24],[28,-26]],[[14,-50],[26,-26],[44,-30]]],WALK=[[[-8,0],[-18,34],[-36,64]],[[8,0],[24,32],[24,70]]];
const txt=(x,y,s,t,c=K)=>`<text x="${x}" y="${y}" font-family="sans-serif" font-weight="700" font-size="${s}" text-anchor="middle" fill="${c}">${t}</text>`;
const clock=(h,m,r=26)=>{const p=(g,l)=>`${(Math.sin(g*Math.PI/180)*l).toFixed(1)} ${(-Math.cos(g*Math.PI/180)*l).toFixed(1)}`;return C(0,0,r)+L(`M0 0L${p(h*30+m/2,r*.5)}`,4)+L(`M0 0L${p(m*6,r*.75)}`,3)+C(0,0,2.5,K,1)+L(`M0 ${-r+3}v4M0 ${r-3}v-4M${r-3} 0h-4M${-r+3} 0h4`,2)};
const bike=f=>C(-38,0,28,'none',4)+C(38,0,28,'none',4)+L('M-38 0L-18 -40L20 -40L-2 0ZM-18 -40L-2 0M38 0L16 -56',7)+L('M-38 0L-18 -40L20 -40L-2 0ZM-18 -40L-2 0M38 0L16 -56',3,f||W)+L('M8 -58L30 -62M-28 -46H-8',5)+C(-2,0,5,K,1);
const dog=(f=W,o='')=>L('M-32 -20Q-50 -30 -46 -46',7)+[-26,-14,16,28].map(x=>tube([[x,-4],[x,10],[x,22]],6,f)).join('')+P('M-36 -4Q-38 -28 -16 -28H20Q34 -28 34 -8Q34 4 24 4H-26Q-36 4 -36 -4Z',f)+C(38,-36,16,f)+P('M46 -40Q62 -42 62 -32Q60 -24 46 -26Z',f)+C(61,-36,3,K,1)+C(42,-40,2,K,1)+P('M30 -50Q18 -48 22 -26Q32 -26 34 -44Z',K,2)+o;
const car=(f=W)=>P('M-74 18V-2Q-74 -12 -58 -14L-40 -16L-24 -38H22L42 -14L62 -10Q74 -8 74 4V18Z',f)+P('M-30 -16L-18 -32H-2V-16ZM4 -16V-32H18L32 -16Z',W,2.4)+C(-42,18,13,K,1)+C(-42,18,5)+C(42,18,13,K,1)+C(42,18,5)+C(68,0,3,W,2);
const cam=(s=1)=>at(0,0,s,R(-32,-18,64,40,K,5),R(-14,-29,26,12,W,2),C(0,3,15),C(0,3,8,K,1),R(-28,-23,10,5,W,1,2),R(20,-12,8,6,W,1,1.6));
const tree=(h=90,f=W)=>L(`M0 0V${-h*.5}M0 ${-h*.3}L12 ${-h*.5}`,6)+P(`M-26 ${-h*.45}Q-46 ${-h*.55} -32 ${-h*.72}Q-30 ${-h} 0 ${-h}Q30 ${-h} 32 ${-h*.72}Q46 ${-h*.55} 26 ${-h*.45}Q0 ${-h*.34} -26 ${-h*.45}Z`,f);
const pine=(h=90,f=K)=>L(`M0 0V${-h*.3}`,6)+P(`M0 ${-h}L${h*.2} ${-h*.6}H${h*.12}L${h*.28} ${-h*.2}H${-h*.28}L${-h*.12} ${-h*.6}H${-h*.2}Z`,f,2);
const loaf=(f=W)=>P('M-34 12Q-42 -20 0 -20Q42 -20 34 12Z',f)+L('M-18 -12L-10 4M-2 -15L6 4M14 -13L22 3',2.6);
const chef=P('M-19 -9L-20 -20Q-36 -34 -12 -39Q0 -50 13 -39Q35 -35 20 -20V-9Z')+L('M-19 -14H20',2)+L('M3 7Q10 3 17 7',4.5);
const cap=P('M-21 -4Q-22 -25 2 -25Q20 -24 21 -6L36 -4V0H-21Z',K,2);
const phoneB=P('M-10 -14Q-18 0 -10 14L-2 12L-4 5Q-8 0 -4 -5L-2 -12Z',K,2);
const apron=(f=T)=>P('M-11 -42H11L14 24Q0 30 -14 24Z',f,2.4)+L('M-10 -42L-8 -58M10 -42L8 -58',2);
const crate=(w,h,f=W)=>R(0,0,w,h,f)+L(`M0 ${h/3}H${w}M0 ${h*2/3}H${w}`,2);
const tab=(x,y,w,F=262)=>R(x,y,w,11)+L(`M${x+14} ${y+11}V${F}M${x+w-14} ${y+11}V${F}`,6);
const bubble=(x,y,w,h,t,...c)=>P(`M${x} ${y}H${x+w}V${y+h}H${t>.5?x+w*.75:x+w*.4}l${t>.5?6:-8} 16l${t>.5?-22:-10} -16H${x}Z`)+c.join('');
const z3=(x,y)=>txt(x,y,18,'z')+txt(x+14,y-14,24,'z')+txt(x+32,y-32,32,'z');
const mount=(x,w,h,f=W,y=230)=>P(`M${x} ${y}L${x+w*.5} ${y-h}L${x+w} ${y}Z`,f)+P(`M${x+w*.5} ${y-h}L${x+w*.64} ${y-h*.72}L${x+w*.55} ${y-h*.78}L${x+w*.48} ${y-h*.68}L${x+w*.41} ${y-h*.76}L${x+w*.36} ${y-h*.72}Z`,f===W?K:W,2);
const awn=(x,y,w,n=8)=>[...Array(n)].map((_,i)=>P(`M${x+i*w/n} ${y}h${w/n}v26q${-w/n/2} 14 ${-w/n} 0Z`,i%2?W:K,2.4)).join('');
const cheese=(f=W)=>P('M-20 8L16 -10Q24 -2 22 8Z',f)+P('M-20 8H22V20H-20Z',f)+C(-6,14,2.4,K,1)+C(10,13,2,K,1);
const rain=(x,y,w,n=9)=>L([...Array(n)].map((_,i)=>`M${x+i*w/n} ${y+(i*37)%50}l-8 20`).join(''),2.6);

const SETS={
s01:['#ffcb2e','#f0ae00',{
1:()=>floor(246)+hot('die Wohnungstür','flat door',at(226,60,1,door(104,186))+C(314,160,5,K,1)+R(262,92,32,13,W,1,2.2))+R(236,246,88,12,K,2,1)
 +R(352,120,14,20)+hot('die Tasche','bag',P('M150 176Q150 150 170 150Q190 150 190 176',"none")+P('M138 176H204L210 222H132Z',K,2)+R(160,190,20,12,T,1,1))
 +lena({x:112,y:172,face:'worry',tilt:10,arms:[[[-14,-50],[-6,-20],[26,-4]],[[14,-50],[16,-16],[48,6]]]})
 +hot('das Portemonnaie','wallet',R(196,262,40,24,W,4)+L('M196 271H236',2.4)+C(228,276,2,K,1))
 +L('M250 284L284 274M256 292L290 284',5)+hot('der Apfel','apple',C(322,274,13,W)+L('M322 262Q322 254 329 251'))
 +G('rotate(-9 88 282)',R(60,272,50,18,W,1,2.6),L('M70 279H96M70 284H88',2)),
2:()=>floor(222)+S('M0 0H400V60H0Z')+[20,96,250,326].map(x=>at(x,18,1,window_(50,60))).join('')
 +hot('der Briefkasten','letterbox',R(18,120,64,52,W,4)+R(30,130,40,7,K,1,1)+L('M50 172V222',6)+C(50,155,4,K,1))
 +hot('das Fahrrad','bicycle',C(130,226,28,'none')+C(206,226,28,'none')+C(130,226,3,K,1)+C(206,226,3,K,1)+L('M130 226L150 186L188 186L166 226ZM150 186L166 226M206 226L186 174M178 172L198 170M142 182H160',4))
 +hot('die Mülltonne','rubbish bin',P('M312 168H372L366 248H318Z')+P('M306 156Q342 146 378 156V168H306Z',K,2)+L('M330 182L333 236M354 182L351 236',2.4))
 +lena({x:254,y:226,s:.9,face:'worry',tilt:14,head:[24,-72],legs:[[[-8,0],[22,6],[2,44]],[[8,0],[36,8],[24,46]]],arms:[[[-8,-48],[14,-26],[34,-8]],[[18,-48],[40,-34],[54,-26]]]})
 +fig({x:98,y:200,s:.9,hair:'curly',top:D,face:'happy',arms:[[[-14,-50],[-24,-26],[-12,-2]],[[14,-50],[30,-46],[42,-60]]]}),
3:()=>P('M150 34Q170 4 214 16Q250 -4 288 16Q340 4 356 44Q396 70 372 116Q386 168 336 176Q306 204 262 188Q214 206 190 180Q146 178 152 134Q118 84 150 34Z')
 +C(140,196,9)+C(120,214,5)
 +hot('der Schrank','locker',R(210,34,58,134,T,2)+P('M268 34L300 44V178L268 168Z')+L('M222 46H256M222 52H256',2.2))
 +hot('die Jacke','jacket',P('M224 72Q239 64 254 72L262 110L252 112L252 136H226L226 112L216 110Z',K,2)+L('M239 68V58',2.4))
 +hot('der Schlüssel','key',G('translate(318 120) rotate(62) scale(.8)',key(T)),L('M318 88V74M306 90L300 78M332 90L338 80',2.4))
 +floor(262)+R(26,226,84,10)+L('M34 236V270M102 236V270',5)
 +lena({x:62,y:216,face:'flat',tilt:-10,legs:sit,arms:[[[-14,-50],[-22,-24],[2,-8]],[[14,-50],[34,-28],[16,-62]]]}),
4:()=>floor(252)+R(214,40,142,212,K,1)+S('M220 46H350V250H220Z',W)+S('M270 46H350V250H292Z',T)
 +hot('die Pflanze','plant',at(330,226,1,plant(74)))
 +P('M214 40L172 58V268L214 252Z')+C(182,162,5,K,1)
 +hot('die Nachbarin','neighbour (f.)',brenner({x:262,y:176,flip:-1,arms:[[[-14,-50],[-26,-24],[-14,2]],[[14,-50],[34,-34],[52,-58]]],extra:P('M-11 -40H11L13 26Q0 32 -13 26Z',W,2.4)}))
 +hot('der Ersatzschlüssel','spare key',G('translate(208 98) rotate(-70) scale(.9)',key(W)),L('M190 82L180 74M206 72V60M224 82L232 74',2.4))
 +lena({x:92,y:180,face:'oh',arms:[[[-14,-50],[-32,-42],[-24,-66]],[[14,-50],[34,-44],[30,-68]]]}),
5:()=>S('M0 0H400V300H0Z',D)+hot('das Fenster','window',R(230,28,124,112,K,1)+S(moon.replace(/^/,''),T).replace('<path','<path transform="translate(262 44)"')+C(330,60,2,W,0)+C(318,112,2,W,0)+C(248,114,2,W,0)+L('M292 28V140M230 84H354',4,W)+L('M230 28H354V140H230Z')+R(222,140,140,9))
 +hot('die Lampe','lamp',L('M150 0V42')+P('M112 82Q114 42 150 42Q186 42 188 82Z')+S('M116 84L70 200H238L184 84Z',T))
 +lena({x:120,y:216,coat:0,face:'sleep',tilt:8,legs:sit,arms:[[[-14,-50],[-10,-24],[20,-22]],[[14,-50],[26,-18],[52,-26]]]})
 +hot('der Tisch','table',R(96,206,220,12)+L('M112 218V290M300 218V290',6))+hot('der Tee','tea',at(186,180,1,cup))
 +R(82,230,46,9,K,2,1)+L('M88 238V290M122 238V290',5)+at(276,206,.9,plant(40).replace(/<path d="M-15 0L15 0L11 26L-11 26Z"[^>]*>/,'')),
6:()=>S('M0 176H400V300H0Z',W)+L('M0 176H400')+L('M0 214H400M0 256H400M60 176L20 300M150 176L130 300M250 176L270 300M340 176L380 300',1.6,D)
 +hot('das Schwimmbad','swimming pool',P('M0 98H190Q176 136 196 176H0Z',D)+L('M12 118q10 -8 20 0t20 0t20 0t20 0M40 146q10 -8 20 0t20 0t20 0t20 0',3,W)+L('M150 82V130M172 82V130M150 98H172M150 114H172M150 82Q150 72 140 74M172 82Q172 72 182 74',4))
 +hot('die Bank','bench',R(214,196,166,12)+R(214,176,166,9)+L('M232 208V250M362 208V250',6))
 +fig({x:250,y:196,hair:'curly',top:K,pants:W,face:'happy',flip:-1,arms:[[[-14,-50],[-24,-26],[-14,2]],[[14,-50],[36,-46],[52,-34]]]})
 +lena({x:122,y:206,face:'happy',arms:[[[-14,-50],[-26,-30],[-10,-14]],[[14,-50],[30,-32],[52,-40]]]})
 +hot('der Anhänger','tag, pendant',G('translate(186 158) rotate(80) scale(.8)',key(T)),L('M184 146Q172 132 178 122',2.4),G('rotate(12 178 112)',R(168,96,20,28,'#e5312b',4),C(178,102,2.5,W,1)))
}],
s21:['#9fb1ff','#7388ee',{
1:()=>S('M0 270H400V300H0Z')+P('M44 60L200 6L356 60Z',K,3)+R(56,60,288,212)+S('M58 62H342V160H58Z',K)+R(56,160,288,8,K,0,1)
 +hot('die Wohnung','flat',S('M58 62H342V160H58Z',K)+R(84,82,40,46,'#4b4a63',1,2)+L('M104 82V128M84 105H124',2)+at(270,84,1,R(0,0,40,76,'#4b4a63',1,2))+L('M270 84H310V160',2,W)
 +[[150,148],[176,142],[202,148],[228,142],[252,148]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="9" ry="4" fill="${T}"/><circle cx="${x+12}" cy="${y}" r="3" fill="${T}"/>`).join(''))
 +hot('die Praxis','doctor’s practice',R(74,184,40,32,W,1)+L('M94 191V209M85 200H103',5)+R(250,184,70,9)+R(256,176,10,8,K,0,1)+R(272,172,10,12,W,0,2)+R(288,176,16,8,D,0,2))
 +hot('die Heizung','radiator',R(288,222,46,34,W,3)+L('M299 222V256M311 222V256M323 222V256',2.4)+L('M334 230H344',4))
 +doc({x:190,y:228,s:.56,face:'worry',tilt:-16})+R(214,232,56,7,D,1)+L('M220 239V270M264 239V270',4)
 +L('M178 168V160M192 168V158',2.4),
2:()=>floor(262)+S('M0 262V150H40V120H76V262ZM330 262V136H366V110H400V262Z')
 +hot('das Haus','house',P('M92 78L200 14L308 78Z',K,3)+R(100,78,200,186))+C(200,54,11,T)
 +[[118,96],[118,156],[236,96],[236,156]].map(([x,y],i)=>at(x,y,1,window_(42,42,i==0?T:W))).join('')
 +hot('der Aufzug','lift',R(176,92,48,130,D,1)+L('M200 92V128',3)+R(182,128,36,44,W,1)+L('M200 128V172',2.4)+L('M188 210L194 202L200 210M206 202L212 210L218 202',2.4))
 +hot('das Rohr','pipe',L('M300 90H322V226Q322 240 308 240H300',12)+L('M300 90H322V226Q322 240 308 240H300',6,W)+L('M315 120H329M315 176H329',4))
 +L('M336 98l12 -8M338 110l15 0M336 184l12 -7M338 196l14 3',2.6)
 +R(124,216,36,46,K,1)+doc({x:62,y:226,s:.56,face:'oh',tilt:-14})+L('M210 230h26M206 244h40',2.4),
3:()=>S('M0 0H400V300H0Z')+P('M400 300V60H346V104H292V148H238V192H184V236H130V280H0V300Z')
 +L('M346 104V60M292 148V104M238 192V148M184 236V192',3)
 +hot('die Treppe','stairs',P('M130 280V236H184V192H238V148H292V104H346V60H400V300H130Z'))
 +hot('das Geländer','banister',L('M150 170L372 -10',8)+L('M157 236V166M211 192V122M265 148V78M319 104V34M373 60V0',4))
 +hot('der Fußabdruck','footprint',...[[152,228],[206,184],[260,140],[314,96]].map(([x,y])=>`<g transform="translate(${x} ${y}) rotate(-6)"><path d="M-14 0Q-14 -7 -4 -6Q4 -5 12 -7Q20 -6 18 1Q8 5 0 3Q-13 7 -14 0Z" fill="${K}"/></g>`))
 +L('M140 246q6 6 14 2M166 246q5 4 10 0',2.4)
 +doc({x:66,y:206,face:'worry',tilt:6,arms:[[[-14,-50],[6,-30],[34,-54]],[[14,-50],[36,-36],[42,-58]]],front:G('translate(46 -66) rotate(10)',phone(T))})
 +L('M126 134L140 128M128 146H144',2.4),
4:()=>S('M0 0H400V300H0Z',D)+floor(256,D)+hot('die Kollegin','colleague (f.)',fig({x:300,y:214,flip:-1,hair:'curly',top:K,pants:W,glasses:1,face:'worry',legs:sit,arms:[[[-14,-50],[-12,-20],[18,-22]],[[14,-50],[38,-44],[40,-74]]],extra:''}))
 +doc({x:98,y:214,face:'worry',legs:sit,coat:0,arms:[[[-14,-50],[-8,-22],[20,-22]],[[14,-50],[24,-18],[44,-28]]]})
 +hot('der Tisch','table',E(200,206,82,13)+L('M200 219V278M172 282H228',6))+hot('der Kaffee','coffee',at(150,176,.85,cup)+at(218,176,.85,cup))
 +R(66,228,52,9,K,2,1)+L('M72 237V284M112 237V284',5)+R(282,228,52,9,K,2,1)+L('M288 237V284M328 237V284',5)
 +hot('das Fragezeichen','question mark',P('M150 24H250Q264 24 264 38V84Q264 98 250 98H214L200 116L190 98H150Q136 98 136 84V38Q136 24 150 24Z')+L('M188 50Q190 38 202 38Q215 40 214 52Q212 61 201 64V73',6)+C(201,85,3,K,1)),
5:()=>S('M0 0H400V300H0Z','#4a4f8f')+S('M0 252H400V300H0Z','#34376b')+S('M250 58L250 252L120 300H262L292 252V58Z',T)
 +hot('die Wohnungstür','flat door',L('M246 252V52H338V252',6,W)+P('M338 52L286 66V262L338 252Z',W)+C(296,164,5,K,1)+R(304,92,22,46,W,1,2))
 +hot('das Licht','light',S('M250 58H284V252H250Z',W))
 +hot('die Uhr','clock',C(72,64,30)+L('M72 64L79 46M72 64L74 84',4)+C(72,64,3,K,1)+L('M72 38V42M98 64H94M46 64H50',2.4))
 +doc({x:156,y:192,face:'oh',arms:[[[-14,-50],[-26,-26],[-14,-2]],[[14,-50],[32,-34],[44,-60]]],front:G('translate(47 -68) rotate(10)',phone(T))}).replace(/^<g /,'<g '),
6:()=>floor(236)+at(34,30,1,window_(70,80,K))+S(moon,T).replace('<path','<path transform="translate(46 40) scale(.6)"')
 +R(270,30,98,206,K,1)+S('M276 36H362V234H276Z',W)
 +hot('die Matratze','mattress',R(24,238,190,30,W,8)+L('M34 253H204',2)+P('M26 238Q30 214 60 218L74 238Z'))
 +hot('der Neffe','nephew',fig({x:112,y:226,hair:'messy',top:D,pants:K,face:'worry',legs:[[[-8,0],[28,-36],[36,14]],[[8,2],[46,-30],[56,16]]],arms:[[[-14,-50],[4,-24],[34,-18]],[[14,-50],[28,-22],[44,-16]]],extra:P('M-16 -57Q0 -44 16 -57Q0 -66 -16 -57Z',W,2.4)}))
 +hot('der Onkel','uncle',fig({x:314,y:166,flip:-1,hair:'bald',top:K,pants:W,face:'oh',arms:[[[-14,-50],[-30,-30],[-18,-6]],[[14,-50],[34,-36],[20,-70]]]}))
 +P('M214 262H244L240 282H218Z')+L('M224 262V252M232 262L236 250',3)+R(176,276,24,14,T,2)
}],
s46:['#ff9a76','#f07a52',{
1:()=>S('M0 262H400V300H0Z')+hot('der Terminkalender','diary, calendar',G('translate(20 40) scale(.9)',R(76,84,248,186,W,6)+P('M76 116V90Q76 84 82 84H318Q324 84 324 90V116Z',K,2)+[112,162,238,288].map(x=>L(`M${x} 74V96`,7)+L(`M${x} 74V94`,2.4,W)).join('')
  +[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>R(88+c*46,126+r*34,38,26,(r*3+c)%4==0?T:(r+c*2)%5==1?K:W,2,2.2)+((r+c*2)%5==1?'':L(`M${94+c*46} ${135+r*34}h24M${94+c*46} ${143+r*34}h${10+(c*7+r*5)%14}`,2))).join('')).join('')))
 +hot('die Langeweile','boredom',fig({x:186,y:92,s:.76,hair:'short',top:D,pants:K,face:'yawn',tilt:12,legs:[[[-6,0],[24,-4],[26,34]],[[6,2],[36,2],[38,42]]],arms:[[[-14,-50],[-28,-26],[-20,0]],[[14,-50],[40,-30],[22,-64]]]}))
 +hot('die Uhr','clock',C(358,40,24)+L('M358 40V24M358 40L369 46',3.4)),
2:()=>floor(258)+hot('das Kloster','monastery',P('M16 258V112Q16 40 92 40Q168 40 168 112V258Z',D)+P('M34 258V116Q34 58 92 58Q150 58 150 116V258Z')+L('M92 58V20M80 32H104',5))
 +hot('der Mönch','monk',fig({x:88,y:186,hair:'monk',top:K,pants:K,coat:1,face:'sleep',tilt:14,arms:[[[-14,-50],[-18,-20],[8,-14]],[[14,-50],[22,-18],[2,-12]]],extra:L('M-20 -8H20',4,W)}))
 +L('M184 150H214M206 141L215 150L206 159',4)
 +hot('der Sessel','armchair',P('M262 244V146Q262 118 292 118H352Q382 118 382 146V244Z',W)+P('M242 250V196Q242 180 258 180Q272 180 272 196V222H370V196Q370 180 384 180Q396 180 396 196V250Z',D)+L('M254 250V262M384 250V262',6))
 +fig({x:322,y:216,flip:-1,s:.95,hair:'bald',top:K,pants:W,face:'yawn',tilt:-10,legs:sit,arms:[[[-14,-50],[-32,-26],[-40,-14]],[[14,-50],[36,-32],[44,-16]]],extra:P('M-4 -56L4 -44L12 -56Z',W,2)})
 +P('M238 20H290V64H238Z')+L('M248 54L262 34L272 48L278 40L284 54',2.4),
3:()=>S('M0 262H400V300H0Z')+hot('die Büroklammer','paper clip',L('M160 178V130Q160 114 174 114Q188 114 188 130V196Q188 220 167 220Q146 220 146 196V136',11)+L('M160 178V130Q160 114 174 114Q188 114 188 130V196Q188 220 167 220Q146 220 146 196V136',5,W))
 +fig({x:92,y:190,hair:'curly',top:D,face:'oh',tilt:-8,arms:[[[-14,-50],[-30,-30],[-22,-56]],[[14,-50],[34,-42],[50,-32]]]})
 +hot('die Verknüpfung','connection, link',L('M200 126Q220 60 262 54M206 156H292M200 196Q226 236 270 234',2.6).replace('/>',' stroke-dasharray="2 8"/>'))
 +hot('der Ohrring','earring',C(302,52,34)+L('M302 34Q318 36 314 52Q306 58 306 66',4)+L('M306 66V72M306 72Q298 84 306 86Q314 84 306 72',2.6))
 +hot('der Haken','hook',C(332,148,34)+L('M332 122V144Q332 168 320 164Q312 160 316 152M322 122H342',4))
 +hot('das Lesezeichen','bookmark',C(302,240,34)+P('M280 230Q292 222 302 230Q312 222 324 230V256Q312 248 302 256Q292 248 280 256Z')+L('M302 230V256')+P('M308 218V244L313 239L318 244V218Z',K,1)),
4:()=>floor(258)+hot('die Haltestelle','bus stop',R(36,56,300,12,K,2)+S('M44 68H328V206H44Z','#ffc3ad')+L('M44 68V262M328 68V262M186 68V206M44 206H328',4)+L('M366 262V60',6)+C(366,54,24,T)+L('M358 42V66M374 42V66M358 54H374',4.6))
 +R(60,214,190,9)+L('M72 223V260M238 223V260',5)
 +[['bob',W,82],['bald',K,146],['messy',D,210]].map(([h,t,x])=>fig({x,y:208,s:.86,hair:h,top:t,pants:t===K?W:K,face:'flat',tilt:24,legs:sit,arms:[[[-14,-50],[-6,-24],[22,-34]],[[14,-50],[22,-20],[32,-34]]],front:G('translate(36 -44) rotate(18)',phone(T))})).join('')
 +hot('das Handy','mobile phone',fig({x:296,y:188,s:.95,hair:'tail',top:W,face:'flat',tilt:24,arms:[[[-14,-50],[-4,-26],[24,-36]],[[14,-50],[22,-22],[34,-36]]],front:G('translate(38 -46) rotate(18)',phone(T))}))
 +hot('der Vogel','bird',E(108,42,14,9,K,1)+C(121,34,7,K,1)+P('M127 32L136 35L127 38Z',T,1.6)+L('M94 42L82 36M106 50V56M112 50V56',3)),
5:()=>S('M200 0H400V300H200Z')+L('M200 0V300',3)+L('M0 262H400')
 +hot('situative Langeweile','situational boredom',P('M24 82Q14 58 40 54Q50 34 74 44Q100 34 106 58Q128 64 116 84Z')+L('M46 66H94M46 74H78',2.4))
 +fig({x:92,y:188,hair:'short',top:D,face:'happy',legs:[[[-8,0],[-22,30],[-40,68]],[[8,0],[34,22],[36,72]]],arms:[[[-14,-50],[-34,-40],[-40,-16]],[[14,-50],[34,-34],[52,-54]]]})
 +hot('das Buch','book',G('translate(160 126) rotate(-8)',P('M-20 -12Q-8 -18 0 -12Q8 -18 20 -12V14Q8 8 0 14Q-8 8 -20 14Z'),L('M0 -12V14',2.6)))
 +hot('chronische Langeweile','chronic boredom',L('M236 74Q226 24 288 30Q360 14 370 70Q382 122 316 120Q240 128 246 76Q254 38 306 46Q356 48 350 82Q344 110 300 104Q258 98 270 70Q286 50 316 62Q340 78 314 90Q288 92 296 76M232 98Q262 142 330 132Q392 118 378 60M250 40Q300 4 362 36',4))
 +L('M268 138V148M300 142V154M334 140V150',3)
 +fig({x:294,y:246,hair:'messy',top:W,face:'sad',tilt:22,head:[14,-78],legs:[[[-8,0],[30,-34],[34,14]],[[8,2],[46,-28],[54,16]]],arms:[[[-10,-50],[10,-26],[40,-20]],[[16,-50],[34,-22],[50,-20]]]}),
6:()=>S('M0 0H400V300H0Z',D)+[0,1,2].map(r=>[0,1,2,3].map(c=>(r==1&&(c==1||c==2))?'':R(14+c*95,14+r*94,85,82,(r+c)%3==0?K:W,4)+((r+c)%3==0?'':L(`M${26+c*95} ${34+r*94}h58M${26+c*95} ${48+r*94}h${28+c*9}M${26+c*95} ${62+r*94}h${44-r*6}`,3))).join('')).join('')
 +hot('das Zeitfenster','time slot',R(109,100,180,98,T,4))
 +hot('die Pause','break, pause',G('translate(150 176) rotate(-90)',''),G('translate(214 176)',
   tube([[-44,-4],[0,-2],[30,-2]],10,K),tube([[30,-2],[46,-2],[60,-4]],10,K),tube([[-6,-4],[14,-40],[34,0]],10,K),P('M58 -10h8q4 8 -2 14h-8z',K,1),
   P('M-48 -20Q-54 -4 -46 6L-2 6Q4 -6 -2 -14Z'),tube([[-46,-12],[-72,-28],[-86,-4]],9,W),
   G('translate(-68 -8) rotate(-78)',C(0,0,19),G('scale(1 1)',FACE.sleep,HAIR.bob)),tube([[-40,-14],[-24,-24],[-14,-10]],9,W),C(-14,-10,6,W,2.6)))
}]};
require('fs').readdirSync(__dirname+'/art').sort().forEach(f=>eval(fs.readFileSync(__dirname+'/art/'+f,'utf8'))); // one file per group of stories, same helpers
// A word that names an object marks that object, not the person who holds or wears it. Each entry says which part of the drawing the word means:
// a marked part of the figure, or "rest", everything in the group that is not a figure.
const ONLY={'k01.2 die Brille':'glasses','k02.1 der Hörer':'front','k03.2 das Hemd':'torso extra','k03.5 der Ordner':'front','k05.6 das Handy':'front','k06.1 die Kapuze':'cap','d01.5 das Handy':'front','s30.5 das Handy':'front','s46.4 das Handy':'front','w08.3 das Handy':'front','w08.3 auf Papier':'last',
 'd05.1 die Schulter':'arm rest','p01.6 die Nachricht':'front rest','s09.3 die Nachricht':'front','p02.4 das Telefon':'front','p06.4 die Beschwerde':'rest','p11.2 die Ware':'rest','p11.3 das Bett':'rest','s03.1 der Rucksack':'extra','s08.1 die Werkstatt':'rest','s08.5 das Gesicht':'first','s10.2 die Handschuhe':'hand',
 's12.2 die Daten':'front','s13.5 die Materialprüfung':'front rest','s14.6 der Einkauf':'front','s30.1 der Einkauf':'front','s15.4 die handgeschriebene Liste':'front','s15.4 vier Bücher':'front','s17.1 die Unterlagen':'front','s17.4 das Formular':'front','s17.6 digital':'front','s22.3 das Angebot':'front','s24.3 die Zeitung':'front','s26.2 das Zeugnis':'front',
 's31.5 der Druck':'front','s32.3 das Protokoll':'front','s32.5 das Protokoll':'front','s39.5 die Termine':'front','s39.5 die Noten':'front rest','s40.6 die Rücküberweisung':'rest','s47.1 Bilder':'front','s47.1 der Korrosionsschutz':'front','s47.2 das Warnsignal':'rest','s49.4 die Datenquelle':'front rest','s50.6 das Maß':'front',
 'c11.2 die Reihenfolge der Fragen':'front','e08.4 der Lohn':'front','e11.3 der Plan':'front','e15.5 die schlechte Nachricht':'front','d05.4 die Frage':'bubble',
 'w02.4 die blaue Tasse':'front','w03.5 das ausgedruckte Protokoll':'sheet','w04.5 die drei Pullover':'torso extra','w06.1 der Schweiß':'rest','w06.5 die Flasche':'front','w06.6 der Name':'rest','w07.2 die Kopfhörer':'cap','w08.1 der Rücken':'torso rest','w10.5 die Jacke':'torso','w11.1 seine zwei Seiten':'front','w11.1 ihre zwei Seiten':'front','w12.5 der Löffel':'front','w12.6 der Umzug':'front','w14.4 der eigene Name':'rest','w15.1 kaum größer als ein Brotkasten':'last','w15.5 die Münze':'front'};
const pieces=c=>{const o=[],t=/<(\/?)([a-z]+)\b[^>]*?(\/?)>(?:[^<]*(?=<\/text>))?/g;let d=0,s=0,m;while(m=t.exec(c)){if(m[1])d--;else if(!m[3])d++;if(d===0){o.push(c.slice(s,t.lastIndex));s=t.lastIndex}}return o};
const used=new Set;
const parts=(key,b)=>b.split(/(?=<g class="hot")/).map(h=>{
 const m=h.match(/^<g class="hot" data-de="([^"]*)" data-en="[^"]*">/);if(!m)return h;
 const k=key+' '+m[1],how=ONLY[k];if(!how)return h;used.add(k);
 const all=pieces(h),end=all[0].length,tail=h.slice(end),open=m[0];let n=0;const w=x=>(n++,open+x+'</g>');
 let c=pieces(all[0].slice(open.length,-4));
 const names=how.split(' '),fig=x=>x.includes('<!--torso-->');
 const only={last:[c.length-1],first:[0],sheet:[c.length-2,c.length-1],bubble:[c.length-2,c.length-1]}[how]||(names.includes('rest')?c.map((x,i)=>fig(x)?-1:i).filter(i=>i>=0):[]);
 c=c.map(x=>names.reduce((y,p)=>y.replace(new RegExp(`<!--${p}-->(.*?)<!--/${p}-->`,'gs'),(_,z)=>w(z)),x));
 let out='';for(let i=0;i<c.length;i++){if(!only.includes(i)){out+=c[i];continue}let run='';while(only.includes(i))run+=c[i++];i--;out+=w(run)}
 if(!n)throw Error('nothing left to mark: '+k);
 return '<g>'+out+'</g>'+tail}).join('');
// Floors and walls that span the whole width run on past the edges, so a narrow drawing has no cut edge on a wide screen.
const wide=b=>b.replace(/d="M0 (\d+)L400 \1L400 300L0 300Z"/g,'d="M-900 $1H1300V300H-900Z"').replace(/d="M0 (\d+)L400 \1"/g,'d="M-900 $1H1300"').replace(/d="M0 (\d+)H400V(\d+)H0Z"/g,'d="M-900 $1H1300V$2H-900Z"').replace(/d="M0 (\d+)H400"/g,'d="M-900 $1H1300"').replace(/d="M(\d+) (\d+)H400V(\d+)H\1Z"/g,'d="M$1 $2H1300V$3H$1Z"').replace(/d="M0 (\d+)H(\d+)V(\d+)H0Z"/g,'d="M-900 $1H$2V$3H-900Z"');
const tall=b=>wide(b).replace(/d="M(-?\d+) 0H1300V/g,'d="M$1 -900H1300V').replace(/d="M200 0V300"/g,'d="M200 -900V300"');
const wrap=(id,n,b)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" stroke-linecap="round" stroke-linejoin="round"><rect width="400" height="300" fill="${T}"/>${tall(b)}</svg>`;
const out=path.join(__dirname,'../site/art');
for(const [id,[t,d,sc]] of Object.entries(SETS)){T=t;D=d;fs.writeFileSync(`${out}/${id}.json`,JSON.stringify(Object.fromEntries(Object.entries(sc).map(([n,f])=>[n,wrap(id,n,parts(id+'.'+n,f()).replace(/<!--.*?-->/g,''))]))))}

for(const k in ONLY)if(!used.has(k))console.log('ONLY: no such word',k);
