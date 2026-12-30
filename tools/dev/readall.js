// Dumps every story compactly for reading (German / English / questions / model texts) and runs automatic checks.
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'../../site/stories/'),out=process.argv[2]||'/tmp/rv/';
const ids=fs.readdirSync(D).filter(f=>/^[a-z]\d\d\.json$/.test(f)&&f[0]!=='k').map(f=>f.slice(0,-5));
const P=[],pos=[0,0,0,0];let long=0,n=0;const txt=[];const strip=s=>s.replace(/\{\{(.*?)\}\}/g,'*$1');
for(const id of ids){const s=JSON.parse(fs.readFileSync(D+id+'.json','utf8'));let t=`## ${id} ${s.level} ${s.title} [${s.distractors.join(', ')}]\n`;
 s.paragraphs.forEach((p,i)=>{if(!p.enS||p.enS.length!==p.de.length||p.enS.some(x=>!x))P.push(id+' p'+i+' translations '+(p.enS||[]).filter(Boolean).length+'/'+p.de.length+' keys '+Object.keys(p));
  p.de.forEach((d,j)=>{t+=strip(d)+' = '+((p.enS||[])[j]||'-')+'\n';if(/  | [.,!?;]|\.\.(?!\.)|"|\s$/.test(d))P.push(id+' typo? '+d)})});
 const gaps=s.paragraphs.flatMap(p=>p.de.flatMap(d=>[...d.matchAll(/\{\{(.*?)\}\}/g)].map(m=>m[1])));
 for(const x of s.distractors)if(gaps.includes(x))P.push(id+' distractor is a solution '+x);
 s.mcq.forEach(q=>{t+='Q '+q.q+' :: '+q.o.map((o,i)=>(i===q.a?'✔':'')+o).join(' / ')+' >> '+q.e+'\n';pos[q.a]++;n++;
  if(new Set(q.o).size!==q.o.length)P.push(id+' same option '+q.q);if(!q.o[q.a])P.push(id+' no answer '+q.q);
  const L=q.o.map(o=>o.length);if(L[q.a]===Math.max(...L)&&L.filter(x=>x===L[q.a]).length===1)long++});
 s.writing.forEach(w=>{t+='M '+w.q+' >> '+w.model+'\n';for(const k of w.kw)if(!w.model.toLowerCase().includes(k.toLowerCase().slice(0,Math.max(4,k.length-3))))P.push(id+' keyword not in the model: '+k)});
 txt.push(t)}
console.log(ids.length,'stories',n,'questions, positions',pos,'longest is right',long);console.log(P.join('\n'));
const size=60000;let k=0,b='';for(const t of txt){if(b.length+t.length>size){fs.writeFileSync(out+'s'+k+++'.txt',b);b=''}b+=t}fs.writeFileSync(out+'s'+k+'.txt',b);console.log(k+1,'files');
