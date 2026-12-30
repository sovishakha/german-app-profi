// Reads the Krimi episodes (krimi/<id>.txt): "# id | title | level | blurb", "==" new scene, "sentence = English",
// "K p.s | question | right ; wrong ; wrong | why" with p.s = the sentence that holds the clue. Scenes before the last are read first, the clue opens the last one.
const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'krimi');
module.exports=fs.readdirSync(dir).filter(f=>/^k\d\d\.txt$/.test(f)).sort().map(f=>{const id=f.slice(0,-4),l={id,theme:'Krimi',paragraphs:[],distractors:[],glossary:[],mcq:[],writing:[],build:[],core:[]},bad=m=>{throw Error(id+': '+m)};
 for(const r of fs.readFileSync(path.join(dir,f),'utf8').split('\n')){if(!r.trim())continue;
  if(r.startsWith('# ')){const p=r.slice(2).split(' | ');if(p.length!==4||p[0]!==id)bad(r);[,l.title,l.level,l.blurb]=p}
  else if(r==='==')l.paragraphs.push({de:[],enS:[]});
  else if(r.startsWith('K ')){const[at,q,o,x]=r.slice(2).split(' | '),a=o.split(' ; '),[i,j]=at.split('.').map(Number);if(a.length!==3||!x||!l.paragraphs[i]?.de[j]||i>4)bad(r);l.clue={at:[i,j],q,o:a,x}}
  else{const p=r.split(' = ');if(p.length!==2)bad(r);l.paragraphs.at(-1).de.push(p[0]);l.paragraphs.at(-1).enS.push(p[1])}}
 if(l.paragraphs.length!==6||!l.clue)bad('parts');for(const p of l.paragraphs)p.en=p.enS.join(' ');return l});
