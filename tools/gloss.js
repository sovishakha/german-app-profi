// Adds a meaning for every word to each story: site/stories/<id>.json gets `words` (one entry per word, in order).
// Source: gloss/common.txt, then gloss/<id>.txt. Line: form[@para.sentence[#nth]]=headword|meaning[*]   (* = new at this level, underlined once)
const fs=require('fs'),path=require('path');const dir=path.join(__dirname,'../site/stories');
const trim=w=>w.replace(/^[^\p{L}0-9]+|[^\p{L}0-9]+$/gu,'');
const parse=f=>Object.fromEntries(fs.readFileSync(path.join(__dirname,'gloss',f),'utf8').split('\n').filter(Boolean).map(l=>{const i=l.indexOf('='),[h,m]=l.slice(i+1).split('|');if(!m)throw Error(f+': '+l);return l.slice(0,i).split(' ').map(k=>[k,{h,m:m.replace(/\*$/,''),n:/\*$/.test(m)}])}).flat());
const common=parse('common.txt'),b1=parse('b1.txt'),b1p=parse('b1p.txt'),b2=parse('b2.txt'),kri=parse('k.txt'),told=new Set(),krUsed=new Set();let bad=0;const need=new Set();
// Verb forms: verbs.txt holds infinitive|er-form|Präteritum|Perfekt, forms.txt the exceptions and multi-word forms.
const verbs=new Map(fs.readFileSync(path.join(__dirname,'gloss/verbs.txt'),'utf8').trim().split('\n').map(l=>{const[inf,pr,pt,pf]=l.split('|');return[inf,{inf,pr,pt,pf}]}));
const alias={},chains=[],odd={},plural={},oddUsed=new Set();
for(const l of fs.readFileSync(path.join(__dirname,'gloss/forms.txt'),'utf8').split('\n')){if(!l||l[0]==='#')continue;
 if(l[0]==='!'){const[a,b]=l.slice(2).split('=');odd[a]=b.split('|');continue}
 if(l[0]==='+'){const[id,at,...ws]=l.slice(2).split(' ');ws.forEach(w=>plural[id+' '+at+' '+w]=1);continue}
 if(l[0]==='='){const[,h,i]=l.split('=');alias[h]=i;continue}
 const i=l.indexOf('='),[id,at,...ws]=l.slice(0,i).split(' '),[de,en,tr]=l.slice(i+1).split('|');chains.push({id,at,ws:new Set(ws),de,en,tr,text:ws.join(' ').replace(/#\d/g,''),hit:0})}
const KONJ={'könne':['können','Konjunktiv I','reported speech'],'besitze':['besitzen','Konjunktiv I','reported speech'],'wäre':['sein','Konjunktiv II','would be'],'hätte':['haben','Konjunktiv II','would have'],'sind':['sein','Präsens','present, plural'],
 ...Object.fromEntries('sei=sein seien=sein wisse=wissen wolle=wollen bestehe=bestehen nehme=nehmen erinnere=erinnern erkläre=erklären lasse=lassen abbiege=abbiegen solle=sollen putze=putzen müsse=müssen erhöhe=erhöhen'.split(' ').map(x=>x.split('=')).map(([w,i])=>[w,[i,'Konjunktiv I','reported speech']]))};
// Articles: the case and gender follow from the noun that comes next (looked up in the words of the sentence).
const ART={der:g=>g==='m'?['der','the (masculine)']:g==='f'?['die','the · feminine, dative or genitive']:['die','of the · genitive plural'],
 den:g=>g==='m'?['der','the · accusative masculine']:['die','the · dative plural'],die:g=>g==='f'?['die','the (feminine)']:['die','the (plural)']};
const NDEKL=/^(Menschen|Namen|Nachnamen|Bürgen|Kunden|Herrn|Nachbarn|Studenten|Kollegen)$/;
function article(w,ws,i,find){const f=ART[w.toLowerCase()];if(!f)return null;
 for(let j=i+1;j<ws.length&&j<i+6;j++){const n=/^[A-ZÄÖÜ]/.test(ws[j])&&find(j),m=n&&n.h.match(/^(der|die|das) (\p{L}+)/u);if(!m)continue;
  let g={der:'m',die:'f',das:'n'}[m[1]];const x=ws[j],pl=/plural$/.test(n.m)||(g!=='m'||!(w.toLowerCase()==='den'&&NDEKL.test(x)&&/^(ein|sein|ihr)/.test(ws[i-1]||'')))&&x!==m[2]&&!(g!=='f'&&x===m[2]+'s');if(pl)g='pl';return f(g)}return null}
const END=['','e','en','er','es','em'];
// Names the form of one word, or null when it is not the verb itself.
function form(w,h,chain,pos){
 if(odd[pos]){oddUsed.add(pos);return odd[pos]}
 if(plural[pos]){oddUsed.add(pos);const i=[h,...h.split(/[ ,]+/)].find(x=>verbs.has(x));if(!i){need.add(h);return null}return[i,'Präsens','present, plural']}
 if(KONJ[w])return KONJ[w];
 const inf=alias[h]?[alias[h]]:h.replace(/\(.*?\)/g,'').split(/[ ,]+/).filter(x=>verbs.has(x));
 for(const i of inf.reverse()){const f=one(w,h,chain,i);if(f)return f}return null}
function one(w,h,chain,inf){
 const v=verbs.get(inf),t=w.toLowerCase(),[pr,px]=v.pr.split(' '),pt=v.pt.split(' ')[0],p2=v.pf.split(' ')[1],base=px?inf.slice(px.length):inf;
 const two=t===p2,pcp=chain&&/perfekt|passiv|vergangenheit/i.test(chain.de);
 if(two&&pcp)return[inf,'Partizip II','past participle'];
 if(h==='passend'||h==='entscheidend')return[inf,'Partizip I','present participle, used as an adjective'];
 if((alias[h]&&!h.includes(' '))||(t!==pr&&t!==pt&&t!==inf&&END.slice(1).some(e=>t===p2+e)&&t!==p2&&![pt+'n',pt+'en'].includes(t)))return[inf,'Partizip II','past participle, used as an adjective'];
 if(px&&t===px+'zu'+base)return[inf,'Infinitiv mit zu','to + verb'];
 // In the stories only these stand as a plural present; every other word that equals the infinitive is one.
 if(t===inf)return chain&&['lassen + Infinitiv','Vorgangspassiv'].includes(chain.de)&&['lassen','werden'].includes(t)?[inf,'Präsens','present, plural']:[inf,'Infinitiv','base form'];
 if(px&&t===px+pr)return[inf,'Präsens','present, joined at the end of the clause'];
 if(px&&t===px+pt)return[inf,'Präteritum','simple past, joined at the end of the clause'];
 if(t===pt)return[inf,'Präteritum','simple past'];
 if(px&&[px+pt+'n',px+pt+'en'].includes(t))return[inf,'Präteritum','simple past, plural, joined at the end of the clause'];
 if([pt+'n',pt+'en'].includes(t))return[inf,'Präteritum','simple past, plural'];
 if(t===pr)return[inf,'Präsens','present'];
 if(t===base)return[inf,'Präsens','present, plural'];
 if(t===base.replace(/e?n$/,'')+'e')return[inf,'Präsens','present, ich'];
 if(t===p2)return[inf,'Partizip II','past participle'];
 if(px&&t===px)return[inf,'Verbteil','separable prefix'];
 return null}
const taught=new Set(); // underlined at a lower level, so not new at C1
for(const {id} of ['index','krimi'].flatMap(f=>JSON.parse(fs.readFileSync(dir+'/'+f+'.json')))){
 const f=dir+'/'+id+'.json',l=JSON.parse(fs.readFileSync(f)),own=parse(id+'.txt'),used=new Set(),marked=new Set(),count=[];
 const list=[],ix=new Map(),forms=[],fx=new Map(),vb={};
 l.paragraphs.forEach((p,i)=>{let n=0;p.f=[];p.w=p.de.map((s,j)=>{const seen={},fs_=p.f[j]={};let pos=0;const ws=s.replace(/\{\{|\}\}/g,'').split(/\s+/).map(trim).filter(Boolean),base=w=>own[`${w}@${i}.${j}`]||own[w]||(id[0]==='k'?kri[w]:0)||(['s21','s46'].includes(l.id)?0:l.level==='B2'||l.level==='C1'?b2[w]||b1p[w]||b1[w]:l.level==='B1+'?b1p[w]||b1[w]:(l.level==='B1'||l.level==='A2+')&&id!=='s01'?b1[w]:0)||common[w];return ws.map((w,wi)=>{
  const k=seen[w]=(seen[w]||0)+1,c=[`${w}@${i}.${j}#${k}`,`${w}@${i}.${j}`,w].find(x=>own[x]),g0=own[c]||base(w);let g=g0;if(id[0]==='k'&&!own[c]&&kri[w])krUsed.add(w);if(c)used.add(c);else if(g){const a=article(w,ws,wi,x=>base(ws[x]));if(a){g={h:a[0],m:a[1]};if(process.argv[2]==='art')console.log(id,i+'.'+j,ws.slice(wi,wi+4).join(' '),'=',a.join('|'))}}
  if(!g){console.log('MISSING',id,i+'.'+j,w);bad++;return 0}
  // a verb whose forms are not listed yet
  if(/^to /.test(g.m)&&process.argv[2]==='verbs'){const c=(alias[g.h]||g.h).replace(/\(.*?\)/g,'').split(/[ ,]+/);if(!c.some(x=>verbs.has(x)))need.add(g.h)}
  const ch=chains.find(c=>c.id===id&&c.at===i+'.'+j&&(c.ws.has(w+'#'+k)||c.ws.has(w))),fo=/^(his|its)\b/.test(g.m)?null:form(w,g.h,ch,id+' '+i+'.'+j+' '+w);if(ch&&fo)ch.hit++;
  if(fo&&!verbs.has(fo[0])){need.add(fo[0]);bad++}
  else if(fo){const v=verbs.get(fo[0]),row=[...fo,ch?[ch.text,ch.de,ch.en,ch.tr]:0],k=JSON.stringify(row);if(!fx.has(k)){fx.set(k,forms.length);forms.push(row)}fs_[pos]=fx.get(k);vb[fo[0]]=[v.pr,v.pt,v.pf];if(process.argv[2])console.log(id,i+'.'+j,w,'|',g.h,'|',fo.join(', '),ch?'| '+ch.de:'')}
  else if(process.argv[2]&&/^to |^had|^was|^is$|^could/.test(g.m))console.log('   --',id,i+'.'+j,w,'|',g.h);
  pos++;const e=[g.h,g.m],key=e.join('|');if(!ix.has(key)){ix.set(key,list.length);list.push(e)}
  const nw=g.n&&!marked.has(g.h)&&!(l.level==='C1'&&taught.has(g.h))&&!(id[0]==='k'&&told.has(g.h));if(nw){if(id[0]==='k')told.add(g.h);else if(l.level!=='C1')taught.add(g.h);marked.add(g.h);n++}return nw?-ix.get(key)-1:ix.get(key)})});count.push(n)});
 if(id==='k40')for(const k in kri)if(!krUsed.has(k)){console.log('UNUSED k',k);bad++}
 for(const k in own)if(!used.has(k)){console.log('UNUSED',id,k);bad++}
 l.words=list;l.forms=forms;delete l.verbs;fs.writeFileSync(f,JSON.stringify(l,null,1));console.log(id,list.length,'entries, underlined per scene',count.join(' '));
}
for(const c of chains)if(c.hit<c.ws.size){console.log('CHAIN',c.id,c.at,c.text,c.hit);bad++}
for(const k of [...Object.keys(odd),...Object.keys(plural)])if(!oddUsed.has(k)){console.log('FORM UNUSED',k);bad++}
if(need.size)console.log('NEED',[...need].join('; '));
process.exitCode=bad?1:0;
