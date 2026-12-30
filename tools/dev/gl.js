// Shows every word of a story with the meaning the learner will see. node dev/gl.js <ids>
const fs=require('fs');for(const id of process.argv.slice(2)){const l=JSON.parse(fs.readFileSync(__dirname+'/../../site/stories/'+id+'.json'));console.log('#####',id);
l.paragraphs.forEach((p,i)=>p.de.forEach((s,j)=>{const ws=s.replace(/[{}]/g,'').split(/\s+/).filter(w=>/[\p{L}\d]/u.test(w));console.log(i+'.'+j,ws.map((w,n)=>{const k=p.w[j][n],e=k===undefined?null:l.words[k<0?-k-1:k];return w.replace(/[„“",.!?:‚‘]/g,'')+(e?'['+(k<0?'*':'')+e[0]+'|'+e[1]+']':'[??]')}).join(' '))}))}
