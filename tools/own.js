// Reads our own stories (own/<id>.txt) into the shape of the original ones. Format: see any file there.
const BD=require('./build.js').map,EN=require('./build.js').ownEn;
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'own');
module.exports=fs.readdirSync(dir).filter(f=>/^[nqw]\d+\.txt$/.test(f)).sort().map(f=>{
  const id=f.slice(0,-4),bad=m=>{throw Error(id+': '+m)},l={id,paragraphs:[],mcq:[],writing:[],build:[],glossary:[],core:[],distractors:[]};
  const cut=(s,c)=>s.split(c).map(x=>x.trim());let task=null;
  for(const r of fs.readFileSync(path.join(dir,f),'utf8').split('\n')){
    if(!r.trim())continue;
    if(/^[VNL] /.test(r)){const p=cut(r.slice(2),' | '),k=l.talk=l.talk||{ask:[]};if(p.length!==(r[0]==='N'?2:4))bad(r);
      if(r[0]==='V')Object.assign(k,{topic:p[0],points:cut(p[1],' ; '),phrases:cut(p[2],' ; '),model:p[3]});else if(r[0]==='N')k.ask.push({q:p[0],a:p[1]});else k.solve={q:p[0],say:p[1],phrases:cut(p[2],' ; '),model:p[3]};continue}
    if(task){task.text.push(r.trim().replace(/\{\{(.+?)\}\}/g,(_,g)=>{if(cut(g,';').length!==3)bad(r);return'{{'+cut(g,';').join(';')+'}}'}));continue}
    const k=r[0],b=r.slice(2).trim();
    if(r.startsWith('=='))l.paragraphs.push({de:[],enS:[]});
    else if(r.startsWith('# ')){const p=cut(b,' | ');if(p[0]!==id||p.length!==5)bad('head');Object.assign(l,{title:p[1],level:p[2],theme:p[3],blurb:p[4]})}
    else if(/^X /.test(r))l.distractors=cut(b,',');
    else if(/^G /.test(r))l.glossary=cut(b,' ; ').map(x=>{const p=cut(x,'=');if(p.length!==2)bad(x);return p});
    else if(/^C /.test(r))l.core=cut(b,' ; ').map(x=>{const p=cut(x,'=');if(p.length!==3)bad(x);return[p[0],p[1],null,p[2]]});
    else if(/^Q /.test(r)){const p=cut(b,' | '),o=cut(p[1],' ; ');if(o.length!==4||p.length!==4)bad(r);l.mcq.push({q:p[0],o,a:p[2]-1,e:p[3]})}
    else if(/^W /.test(r)){const p=cut(b,' | ');if(p.length!==3&&p.length!==4)bad(r);l.writing.push({q:p[0],model:p[1],kw:cut(p[2],' ; '),...(p[3]&&{ph:cut(p[3],' ; ')})})}
    else if(/^B /.test(r)){const p=cut(b,' | '),m=p[0].match(/^(\d) (\d) (.+)$/);if(p.length!==4)bad(r);l.build.push({pi:+m[1],si:+m[2],notes:[{t:p[2],d:p[3],en:EN()}],chunks:cut(m[3],' / ')})}
    else if(/^T /.test(r)){const p=cut(b,' | ');task={kind:p[0],title:p[1],[p[0]==='call'?'say':'head']:p[2],text:[]};l.task=task}
    else{const p=cut(r,' = ');if(p.length!==2||(r.match(/\{\{/g)||[]).length!==1)bad(r);const q=l.paragraphs.at(-1);q.de.push(p[0]);q.enS.push(p[1])}
  }
  if(id[0]==='n')for(const k in BD)if(k.startsWith(id+' ')){const[pi,si]=k.slice(4).split('.').map(Number);l.build.push({pi,si})} // n01…: B1 stories around everyday words, pieces in build/5.txt
  if(l.paragraphs.length!==6||l.mcq.length!==5||l.build.length!==6||l.writing.length!==2||l.talk&&(l.talk.ask.length!==2||!l.talk.solve||!l.talk.topic))bad('parts');
  return l});
