// node seen.js: for every MISSING word on stdin, prints the entry an earlier story used for it
const fs=require('fs'),d='/home/user/app/tools/gloss/',m={};for(const f of fs.readdirSync(d)){if(!/^([a-z]\d\d|common|b1p?|b2)\.txt$/.test(f))continue;for(const l of fs.readFileSync(d+f,'utf8').split('\n')){const i=l.indexOf('=');if(i<1||l[0]==='#')continue;const w=l.slice(0,i).split('@')[0].split(' ')[0];if(!l.slice(0,i).includes('@'))m[w]=m[w]||l.slice(i+1)}}
const o=new Set();for(const w of fs.readFileSync(0,'utf8').split(/\s+/)){if(w&&m[w]&&!o.has(w)){o.add(w);console.log(w+'='+m[w])}}
