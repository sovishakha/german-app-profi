// Which verb a word belongs to and in which meaning: the same rules as verbKey and senseOf in site/app.js.
// A match is =headword, =headword&meaning, a piece of the meaning, ^its beginning or ~any part, notes included.
const key=(V,de)=>{if(/^(der|die|das) /.test(de))return;if(V[de])return de;return de.replace(/\(.*?\)/g,'').split(/[ ,]+/).reverse().find(w=>V[w])};
// Only the main meaning counts: what follows "here:", else what stands before the first comma.
const main=en=>/\bhere: /.test(en)?en.split(/\bhere: /)[1]:en.split(/[,;·]/)[0];
const has=(en,m)=>m[0]==='~'?en.includes(m.slice(1)):m[0]==='^'?en.startsWith(m.slice(1)):[' ','('].some(c=>(' '+main(en)).includes(c+m));
const met=(m,de,en,k)=>m[0]==='='?m.slice(1).split('&').every((x,i)=>i?has(en,x):x===de):de===k&&has(en,m);
module.exports=(V,S,de,en)=>{const k=key(V,de);if(k)return{k,s:(S[k]||[]).find(s=>s[0].some(m=>met(m,de,en,k)))}};
