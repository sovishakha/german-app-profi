// Wrong answers of the reading questions, rewritten so that the right one can't be guessed by its length.
// options/*.txt: "<story> <question 1-5> | wrong / wrong / wrong". Also puts the right answer in a fixed but varied place.
const fs=require('fs'),path=require('path'),D=path.join(__dirname,'options');const map={};
for(const f of fs.readdirSync(D).sort())for(const l of fs.readFileSync(path.join(D,f),'utf8').split('\n')){if(!l.trim())continue;
 const m=l.match(/^(\w+) (\d) \| (.+)$/);if(!m)throw Error(f+': '+l);const w=m[3].split(' / ').map(x=>x.trim());if(w.length!==3||new Set(w).size!==3||map[m[1]+m[2]])throw Error(f+': '+l);map[m[1]+m[2]]=w}
let n=0;
module.exports=(id,i,q)=>{const right=q.o[q.a],w=map[id+(i+1)]||q.o.filter((_,j)=>j!==q.a);if(w.includes(right))throw Error(id+' '+(i+1));
 const a=[...id].reduce((s,c)=>s*31+c.charCodeAt(0),7)+[0,2,1,3,2][i]*1+(i>3?1:0),p=a%4;const o=w.slice();o.splice(p,0,right);return{...q,o,a:p}};
module.exports.map=map;
