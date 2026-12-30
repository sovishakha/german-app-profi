// Lists tappable objects that contain a whole figure (a head) although their word does not name a person. hots.js [out.json]
const fs=require('fs'),dir=__dirname+'/../../site/art/';let n=0,r=[];
for(const f of fs.readdirSync(dir)){const a=JSON.parse(fs.readFileSync(dir+f));for(const[k,s]of Object.entries(a)){const re=/<g class="hot"[^>]*data-de="([^"]*)"[^>]*data-en="([^"]*)"[^>]*>/g;let m;while(m=re.exec(s)){let d=1,i=re.lastIndex;const t=/<(\/?)g\b[^>]*?(\/?)>/g;t.lastIndex=i;let q;while(d&&(q=t.exec(s)))d+=q[1]?-1:q[2]?0:1;const c=s.slice(i,q?.index);n++;r.push({id:f.slice(0,-5),k,de:m[1],en:m[2],len:c.length,c})}}}
console.log(n);if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(r));
module.exports=r;
