// Splits the original Wortschatz HTML into one JSON file per story. Usage: node stories.js <original.html> [ids...]
const fs=require('fs'),path=require('path');
const BD=require('./build.js');
const OPT=require('./options.js');
const [,,src,...ids]=process.argv;
const line=fs.readFileSync(src,'utf8').split('\n').find(l=>l.startsWith('const LESSONS'));
const all=JSON.parse(line.slice(line.indexOf('=')+1).trim().replace(/;$/,'')).concat(require('./own.js'));
const pick=ids.length?ids:['s01','s02','s03','s04','s05','s06','s07','s08','s09','s10','b11','b12','p01','p02','p03','p04','p05','p06','p07','p08','p09','p10','p11','p12','d01','d03','d04','d05','e03','e07','e13','s17','w01','d02','s27','s30','q01','e15','w02','s37','s34','s22','s25','q02','e14','s20','w03','e08','q09','e10','s16','e06','s33','e04','e05','q05','w04','w06','s13','s11','q03','s19','s18','s14','s12','q06','w05','s23','s24','s31','q07','s26','s32','s28','w07','s15','q08','s29','s39','q04','s35','s36','q10','s38','e09','s40','e11','w08','s21','s46','s44','w09','s42','w10','s43','w11','s45','w12','s41','c12','w13','e01','w14','e12','w15','c11','w16','e02','s47','s48','s49','s50',
 // A2+, optional revision: last, because the path starts at B1
 'n01','n02','n03','n04','n05','n06','n07','n08','n09','n10'];
// Paragraphs that stood out of order in the original (0-based new order).
const ORDER={s21:[0,1,2,4,3,5],s27:[0,2,1,3,4,5]};
const COLOR={q01:'#f7a8c4',q02:'#a9b8f7',q03:'#e9c46a',q04:'#8fd3f4',q05:'#b5d67a',q06:'#86b8d6',q07:'#7fd8c8',q08:'#ffb067',q09:'#c3a6f3',q10:'#ff9a84',n01:'#a9d86e',n02:'#8fb0f5',n03:'#ff9d8a',n04:'#7fd0c0',n05:'#ffc75f',n06:'#8cc4e8',n07:'#ffd84d',n08:'#f2a0cf',n09:'#b5a4f2',n10:'#ffb36b',w09:'#f3c26b',w10:'#8fc7ee',w11:'#e6a5d0',w12:'#a8d39a',w13:'#f59a86',w14:'#9fd8dc',w15:'#ffd05c',w16:'#c5b5f0',s47:'#9fc0d4',s48:'#b5d67a',s49:'#ffc27a',s50:'#cbb0ee',c11:'#ffe08a',c12:'#8fd6d0',e01:'#f7a58f',e02:'#8fb4f7',e12:'#e3c79a',s41:'#f2a7c3',s42:'#d8c08a',s43:'#9bd5c5',s44:'#b3b8f5',s45:'#f5b87e',w05:'#a5c98b',w06:'#ffb27a',w07:'#8fb8f0',w08:'#f0a6a6',w01:'#f7b267',w02:'#8fd0c8',w03:'#c3b1f0',w04:'#ffd166',s01:'#ffcb2e',s02:'#ffb067',s03:'#8fd3f4',s04:'#a6dc8a',s05:'#b9a7f5',s06:'#ff8f80',s07:'#7fdcb9',s08:'#ffd84d',s09:'#8db4ff',s10:'#b8dd6a',b11:'#ffa3c4',b12:'#e8bf8f',p01:'#ffb347',p02:'#7ccf9b',p03:'#ffd84d',p04:'#c9a4f2',p05:'#7cc4f5',p06:'#f2b38a',p07:'#ff9fb0',p08:'#a9d86e',p09:'#8fd0a0',p10:'#ffc46b',p11:'#93a8f0',p12:'#ff9a84',d01:'#ffd45e',d03:'#a4a8f5',d04:'#86d3c0',d05:'#f6a8c0',e03:'#8cc6f2',e07:'#9ad46a',e13:'#7fc8e8',s21:'#9fb1ff',s46:'#ff9a76',s17:'#8cc9f0',d02:'#ffc85c',s27:'#ff97a8',s30:'#ffb27a',e15:'#a9b8f7',s37:'#86d6b4',s34:'#ffcf5e',s22:'#c3a6f3',s25:'#8fd6e8',e14:'#ffa98f',s20:'#e9c46a',e08:'#9ccf86',e10:'#ffd076',s16:'#a7b4fb',e06:'#ff9f8f',s33:'#93d3b8',e04:'#f4b3d0',e05:'#a9c4d8',s13:'#e9b7f0',s11:'#ffb14a',s19:'#ff8d7a',s18:'#93c9ff',s14:'#8fdcc8',s12:'#a5dc7c',s23:'#ffd98a',s24:'#d9b48f',s31:'#9cc8f5',s26:'#f7b0a0',s32:'#b5d67a',s28:'#84d3e0',s15:'#dcc48a',s29:'#f4a98c',s39:'#ffc071',s35:'#f2c6d3',s36:'#c9b6f2',s38:'#8fc9ea',e09:'#c4c9d4',s40:'#9ad1b0',e11:'#ffb8c6'};
const COVER={q01:2,q02:3,q03:2,q04:2,q05:3,q06:3,q07:3,q08:3,q09:1,q10:1,n01:2,n02:2,n03:1,n04:4,n05:3,n06:3,n07:2,n08:5,n09:2,n10:5,w09:1,w10:1,w11:3,w12:1,w13:1,w14:1,w15:2,w16:1,s47:1,s48:5,s49:1,s50:6,c11:6,c12:1,e01:5,e02:1,e12:5,s41:1,s42:1,s43:3,s44:1,s45:1,w05:1,w06:1,w07:2,w08:4,w01:3,w02:3,w03:4,w04:1,s01:4,s02:3,s03:5,s04:5,s05:3,s06:3,s07:3,s08:2,s09:3,s10:3,b11:3,b12:1,p01:5,p02:1,p03:1,p04:3,p05:2,p06:5,p07:1,p08:3,p09:1,p10:3,p11:1,p12:4,d01:2,d03:2,d04:1,d05:2,e03:2,e07:5,e13:1,s21:5,s46:4,s17:3,d02:2,s27:1,s30:3,e15:2,s37:1,s34:1,s22:3,s25:1,e14:2,s20:3,e08:1,e10:1,s16:3,e06:3,s33:2,e04:1,e05:3,s13:1,s11:2,s19:1,s18:3,s14:1,s12:1,s23:1,s24:3,s31:3,s26:2,s32:3,s28:1,s15:1,s29:1,s39:3,s35:1,s36:2,s38:1,e09:5,s40:2,e11:2};
// Sentences that were wrong or contradicted the rest of the story: [old, new]; the original file stays as it is.
const FIX={
 s47:[['wird der Bedarf regelmäßig in Milliardenbeträgen','wird der Bedarf in Milliardenbeträgen'],['is regularly stated in billions','is stated in billions'],['die in einem Bundesland als Warnsignal gilt','die in einem Land als Warnsignal gilt'],['bedeutet anderswo Routine{{prüfung}}.','bedeutet anderswo bloße {{Routine}}.'],['means a routine inspection elsewhere','means mere routine elsewhere']],
 s50:[['geht auf einen {{Physiker}} zurück.','stammt aus den sechziger {{Jahren}}.'],['goes back to a physicist','dates from the sixties'],['Er verwendete den Ausdruck ursprünglich','Verwendet wurde der Ausdruck ursprünglich'],['He originally used the expression','The expression was originally used']],
 e01:[['aber nicht selbst herstellen {{kann}}','aber nicht selbst in ausreichender Menge herstellen {{kann}}'],['cannot produce itself','cannot itself produce in sufficient quantity']],
 e02:[['ohne je gemessen zu haben','ohne sie je gemessen zu haben'],['durch ihre Frequenz vollständig {{beschreiben}}','vor allem durch ihre Frequenz {{beschreiben}}'],['can be described completely by its frequency','can be described above all by its frequency'],['Licht, Schall und Radiowellen unterscheiden sich physikalisch fast nur in','Licht, Mikrowellen und Radiowellen unterscheiden sich physikalisch nur in'],['Light, sound and radio waves differ physically almost only in','Light, microwaves and radio waves differ physically only in'],['unterscheiden sich Licht, Schall und Radiowellen physikalisch','unterscheiden sich Licht, Mikrowellen und Radiowellen physikalisch'],['Fast nur durch Frequenz','Nur durch Frequenz'],['Der Unterschied zwischen zwei Messwerten heißt','Der Unterschied zwischen berechnetem und gemessenem Wert heißt'],['The difference between two measured values','The gap between the calculated and the measured value']],
 e12:[['Etwa die Hälfte der','Knapp die Hälfte der'],['About half the people','Just under half the people'],['ist der deutsche Staat nicht neutral, sondern zur Zusammenarbeit {{verpflichtet}}','ist der deutsche Staat zwar neutral, arbeitet aber eng mit den Kirchen {{zusammen}}'],['Legally the German state is not neutral but obliged to cooperate','Legally the German state is neutral, but it works closely with the churches'],['Nicht neutral, sondern zur Zusammenarbeit verpflichtet.','Neutral, aber mit enger Zusammenarbeit.'],['bei rund fünf {{Prozent}}','bei schätzungsweise sechs bis sieben {{Prozent}}'],['is now around five per cent','is now an estimated six to seven per cent']],
 e11:[['entsteht kein Auftreten von Spannung, sondern nur','entsteht keine Spannung, sondern nur']],
 s28:[['In Europa wird über Rechte für die Mar Menor in Spanien seit 2022 {{diskutiert}}.','Seit dem Gesetz für die Mar Menor in Spanien 2022 wird auch in Europa darüber {{diskutiert}}.'],[/In Europe, rights for the Mar Menor[^.]*\./,'Since the 2022 law for the Mar Menor in Spain, this has been discussed in Europe too.']],
 s14:[['allerdings das späteren {{Sortieren}}','allerdings das spätere {{Sortieren}}']],
 s12:[['Wer heute pflanzt, überlässt die Ernte also einer anderen {{Generation}}.','Den Schatten genießt erst eine andere {{Generation}}.'],['Anyone who plants today thus leaves the harvest to another generation.','The shade will only be enjoyed by another generation.']],
 s33:[['Diese Öffentlichkeit existiert also rechtlich, aber praktisch kaum {{genutzt}}.','Diese Öffentlichkeit existiert also rechtlich, wird aber praktisch kaum {{genutzt}}.']],
 e06:[['Beziehungsweise: sie geben','Genauer gesagt: Sie geben'],['Or rather: they pass','More precisely: they pass'],['Deswegen liegen manche Krisen jahrelang vor, ohne je berichtet zu','Deswegen dauern manche Krisen jahrelang an, ohne je erwähnt zu'],['some crises sit there for years without ever being reported','some crises go on for years without ever being mentioned'],['weniger als ein {{Promille}}','nur etwa zwei {{Promille}}'],['it amounts to less than a thousandth','it amounts to only about two thousandths'],['Eine Milliarde ist im Bundeshaushalt weniger als ein Promille.','Eine Milliarde sind im Bundeshaushalt nur etwa zwei Promille.']],
 s16:[['oft genau die Falschen {{nicht}}','oft genau die Richtigen {{nicht}}'],['often fail to reach precisely the wrong people','often fail to reach precisely the right people']],
 s34:[['Ihr Anliegen war','Das Anliegen der Journalistin war'],['Her concern was','The journalist’s concern was'],['Wer ein fremdes Gerät reparieren lässt','Wer sein Gerät dort reparieren lässt'],['Anyone who has someone else’s device repaired','Anyone who has their device repaired there']],
 s05:[['ein Bild der Nacht, das der Schläfer selbst nicht {{erinnert}}.','ein Bild der Nacht, an das sich der Schläfer selbst nicht {{erinnert}}.']],
 s06:[['Am Abend vorher stand ich','Am Abend stand ich'],['The evening before I stood','In the evening I stood'],['Am Nachmittag gingen wir zusammen','Am nächsten Nachmittag gingen wir zusammen'],['In the afternoon we went','The next afternoon we went']],
 s07:[['Um Viertel vor sieben stellt sie','Um halb acht stellt sie'],[/At (a )?quarter to seven/,'At half past seven']],
 s10:[['selbst einen Schlüssel für die {{Gießkanne}}','selbst eine eigene {{Gießkanne}}'],['his own key for the watering can','a watering can of his own']],
 e10:[['Nach etwa fünf Jahren zahlen anerkannte Geflüchtete im Durchschnitt mehr ein, als sie {{beziehen}}.','Nach etwa acht Jahren haben rund zwei Drittel der Geflüchteten eine bezahlte {{Arbeit}}.'],[/After about five years recogni[sz]ed refugees[^.]*\./,'After about eight years around two thirds of refugees have paid work.']],
 s36:[['oft an mehr als er {{erwartet}}','oft an mehr, als er {{erwartet}}']],
 p03:[['Warum wetteten die beiden Kollegen?','Worum wetteten die beiden Kollegen?'],['überraschend {{gleich}}.','überraschend {{gleichauf}}.']],
 d01:[['schlug Marie {{vor}}','schlug Yannick {{vor}}'],['Yannick schüttelte den {{Kopf}}','Marie schüttelte den {{Kopf}}'],['„Ach so“, sagte Marie','„Ach so“, sagte Yannick'],['Marie suggested','Yannick suggested'],['Yannick shook his head','Marie shook her head'],[/(I see,["”]) said Marie/,'$1 said Yannick'],['Was war Yannicks Einwand gegen','Was war Maries Einwand gegen'],['und er sieht die Cousine','und sie sieht die Cousine']],
 e07:[['Von da an bekam der Verein im Schnitt nur noch ein Tor pro Spiel {{ab}}.','Von da an kassierte der Verein im Schnitt nur noch ein Tor pro {{Spiel}}.'],['auf Position {{achtzehn}}','auf Platz {{achtzehn}}']],
 b12:[['Ich brachte den Film in','Ich brachte die Kamera in'],['I took the film to','I took the camera to']]};
// Sentences that stood in the wrong place: [paragraph, sentence, new paragraph, new position], one after the other.
const MOVE={e01:[[4,4,2,4],[4,4,2,5]],e02:[[5,4,0,4],[5,4,0,5]],e12:[[2,4,2,3],[2,5,2,4]]};
// Translations per sentence for paragraphs that only had one for the whole paragraph.
const ENS=JSON.parse(fs.readFileSync(path.join(__dirname,'ens.json')));
const out=path.join(__dirname,'../site/stories');
const index=pick.map(id=>{
  const l=all.find(x=>x.id===id);let left=(FIX[id]||[]).map(f=>f[0]);
  const fix=t=>(FIX[id]||[]).reduce((t,[a,b])=>{const n=t.replace(a,b);if(n!==t)left=left.filter(x=>x!==a);return n},t);
  l.paragraphs.forEach((p,i)=>{p.enS=p.enS||ENS[id]?.[i];if(p.enS&&p.enS.length!==p.de.length)throw Error(id+' '+i+' translations');p.de=p.de.map(fix);if(p.en)p.en=fix(p.en);if(p.enS)p.enS=p.enS.map(fix)});for(const q of l.mcq){q.q=fix(q.q);q.o=q.o.map(fix);q.e=fix(q.e)}l.mcq=l.mcq.map((q,i)=>OPT(id,i,q));if(left.length)throw Error(id+' not found: '+left);
  for(const [p,i,q,k] of MOVE[id]||[]){
    for(const f of ['de','enS'])l.paragraphs[q][f].splice(k,0,l.paragraphs[p][f].splice(i,1)[0]);
    for(const b of l.build){if(b.pi===p&&b.si===i){b.pi=q;b.si=k}else{if(b.pi===p&&b.si>i)b.si--;if(b.pi===q&&b.si>=k)b.si++}}
    for(const x of [p,q])l.paragraphs[x].en=l.paragraphs[x].enS.join(' ');
  }
  const o=ORDER[id]||l.paragraphs.map((_,i)=>i);
  const paragraphs=o.map(i=>l.paragraphs[i]);
  const build=l.build.map(b=>({...b,pi:o.indexOf(b.pi)})).sort((a,b)=>a.pi-b.pi);
  if(!'wq'.includes(id[0]))for(const b of build){const n=BD.map[id+' '+b.pi+'.'+b.si];if(!n)throw Error('no pieces for '+id+' '+b.pi+'.'+b.si);b.chunks=n.chunks;b.notes=n.notes;n.used=1}
  for(const b of build)if(paragraphs[b.pi].de[b.si].replace(/[{}]/g,'')!==b.chunks.join(' '))console.error('PIECES '+id+' '+b.pi+'.'+b.si+': '+paragraphs[b.pi].de[b.si]+' <> '+b.chunks.join(' '));
  const level=l.plus?'B1+':l.level;
  const words=paragraphs.flatMap(p=>p.de).join(' ').split(/\s+/).length;
  const {title,theme,blurb,distractors,glossary,mcq,writing,core,task,talk}=l;
  fs.writeFileSync(`${out}/${id}.json`,JSON.stringify({id,title,level,theme,blurb,paragraphs,distractors,glossary,mcq,writing,build,core:core.map(c=>c.slice(0,2).concat(c[3]||'')),task,talk},null,1));
  return {id,title,level,theme,blurb,words,color:COLOR[id],cover:COVER[id]};
});
fs.writeFileSync(`${out}/index.json`,JSON.stringify(index,null,1));
console.log(index);
// The Krimi, a series of its own beside the stories
const kr=require('./krimi.js');for(const l of kr)fs.writeFileSync(`${out}/${l.id}.json`,JSON.stringify(l,null,1));
fs.writeFileSync(`${out}/krimi.json`,JSON.stringify(kr.map(({id,title,level,blurb},i)=>({id,title,level,theme:['Krimi','Drama','Romanze','Übernahme'][i/10|0],blurb,s:(i/10|0)+1,color:['#f0503c','#2fa99b','#ec6a94','#6b9bf0'][i/10|0],cover:1})),null,1));
