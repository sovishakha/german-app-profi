// Builds site/stories/new.json (words from beyond the stories) and grammar.json (topics) and checks both.
const fs=require('fs'),path=require('path');const out=path.join(__dirname,'../site/stories/');let bad=0;const fail=m=>{console.log('PROBLEM',m);bad++};
const seen=new Set(),vf=Object.fromEntries(fs.readFileSync(path.join(__dirname,'vocab/verbs.txt'),'utf8').trim().split('\n').map(l=>{const a=l.split(' | ');return[a[0],a.slice(1)]}));
const deck=['B1','B2','C1'].flatMap(lv=>fs.readFileSync(path.join(__dirname,'vocab',lv+'.txt'),'utf8').trim().split('\n').map(l=>{const a=l.split(' | ');if(a.length!==4)fail(l);if(seen.has(a[0]))fail('twice: '+a[0]);seen.add(a[0]);const v=/^to /.test(a[1]);if(v!==!!vf[a[0]])fail('verb forms: '+a[0]);return[a[0],a[1],lv,a[2],a[3]]}));
for(const k in vf)if(!seen.has(k))fail('no word for '+k);
const topics=[];
for(const l of ['a2','topics','b1','b1p','b2','c1','more'].flatMap(f=>fs.readFileSync(path.join(__dirname,'grammar',f+'.txt'),'utf8').trim().split('\n'))){if(l[0]==='#')continue;
 if(l[0]==='@'){const[id,story,title,what,how,why,en]=l.slice(2).split(' | ');if(!en)fail(l);topics.push({id,stories:/^[-+]/.test(story)?[]:story.split(','),...(story[0]==='+'?{lv:story.slice(1)}:{}),title,what,how,why,en,items:[]});continue}
 const[s,w,en,x]=l.split(' | '),m=s.match(/\{\{(.*?)\}\}/g);if(!x||m?.length!==1)fail(l);const ok=m[0].slice(2,-2),wrong=w.split(' ; ');if(wrong.length!==2||wrong.includes(ok))fail(l);topics.at(-1).items.push({s,wrong,en,x})}
for(const t of topics)if(t.items.length!==9)fail(t.id+' '+t.items.length);
// The same explanations in English: grammar/en.txt has the rule, grammar/x/*.txt the nine short ones under each topic
const eq=x=>x.replace(/„([^“]*)“/g,'“$1”'),byId=Object.fromEntries(topics.map(t=>[t.id,t])),count={};
for(const l of fs.readFileSync(path.join(__dirname,'grammar/en.txt'),'utf8').trim().split('\n')){if(l[0]==='#')continue;const f=l.split(' | '),t=byId[f[0]];if(!t||t.e||f.length!==5||f.some(x=>!x.trim()))fail('en '+l);else t.e=f.slice(1).map(eq)}
let cur;for(const f of fs.readdirSync(path.join(__dirname,'grammar/x')).sort())for(const l of fs.readFileSync(path.join(__dirname,'grammar/x',f),'utf8').trim().split('\n')){if(l[0]==='@'){cur=byId[l.slice(2)];if(!cur||count[cur.id]!=null)fail('x '+l);count[cur.id]=0;continue}const it=cur.items[count[cur.id]++];if(!it||!l.trim())fail('x '+l);else it.xe=eq(l)}
for(const t of topics)if(!t.e||count[t.id]!==9)fail('no English '+t.id);
// Every verb in the same short sentence through its forms. ['...','*bold*'] marks the verb parts.
const all={...Object.fromEntries(fs.readFileSync(path.join(__dirname,'gloss/verbs.txt'),'utf8').trim().split('\n').map(l=>{const a=l.split('|');return[a[0],a.slice(1)]})),...vf},ex={};
for(const l of fs.readFileSync(path.join(__dirname,'gloss/examples.txt'),'utf8').trim().split('\n')){if(l[0]==='#')continue;
 const[k,tail,en,sub='Er=He']=l.split(' | '),v=all[k];if(!v||ex[k]){fail('example '+k);continue}
 const[sd,se]=sub.split('='),[vs,rest='']=en.split(' + '),e=vs.split('/');if(e.length!==3)fail(l);
 const inf=k.replace(/ (auf|an|um|über|von|mit|für|zu|aus|bei)$/,'').replace(/^(etwas|jemanden) /,''),refl=/^sich /.test(inf);
 const fin=f=>{const w=f.split(' '),a=w.shift(),r=w[0]==='sich'?(w.shift(),'sich '):'';return`${sd} *${a}* ${r}${tail}${w.length?` *${w.join(' ')}*`:''}.`};
 const E=i=>`${se} ${e[i]}${rest?' '+rest:''}.`;
 ex[k]=[[(refl?'sich ':'')+tail+` *${inf.replace(/^sich /,'')}*`,(/^not /.test(e[0])?'not to '+e[0].slice(4):'to '+e[0])+(rest?' '+rest:'')],[fin(v[0]),E(1)],[fin(v[1]),E(2)],[fin(v[2]),E(2)]]}
for(const k in all)if(!ex[k])fail('no example for '+k);
if(process.argv[2])for(const k in ex)console.log(ex[k].map(x=>x[0]).join(' / '),'|',ex[k].map(x=>x[1]).slice(0,3).join(' / '));
fs.writeFileSync(out+'verbs.json',JSON.stringify(ex).replace(/\]\],/g,']],\n'));
fs.writeFileSync(out+'new.json',JSON.stringify(deck,null,0).replace(/\],\[/g,'],\n['));fs.writeFileSync(out+'grammar.json',JSON.stringify(topics,null,1));
// Texts of the level tests: level, kind, title, text, questions with the right answer first
const tests=[];for(const l of fs.readFileSync(path.join(__dirname,'tests/tests.txt'),'utf8').trim().split('\n')){if(l[0]==='#')continue;
 if(l[0]==='@'){const[lv,k,title]=l.slice(2).split(' | ');tests.push({lv,k,title,text:[],qs:[]})}
 else if(l[0]==='?'){const[q,o,x]=l.slice(2).split(' | '),a=o.split(' ; ');if(!x||a.length!==3)fail(l);tests.at(-1).qs.push({q,o:a,x})}else tests.at(-1).text.push(l)}
for(const t of tests)if(t.qs.length!==(t.k==='read'?4:3))fail('test '+t.title);
fs.writeFileSync(out+'tests.json',JSON.stringify(tests,null,1));
console.log(deck.length,'new words,',topics.length,'topics,',topics.reduce((a,t)=>a+t.items.length,0),'sentences');process.exitCode=bad?1:0;
