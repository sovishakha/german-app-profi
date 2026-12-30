const kid=o=>fig({s:.72,hair:'messy',top:D,face:'happy',...o});
const nadia=o=>fig({hair:'bob',top:D,...o}),lok=o=>fig({hair:'none',top:K,pants:W,cap:cap+L('M3 8Q10 4 17 8',4.5),face:'happy',...o});
const stud=o=>fig({hair:'tail',top:D,face:'happy',...o}),haus=o=>fig({hair:'bald',top:T,pants:K,face:'flat',...o});
const selma=o=>fig({hair:'curly',top:D,...o}),ich=o=>fig({hair:'short',top:D,...o});
const train=(w,f=W)=>P(`M0 0H${w-40}Q${w-6} 4 ${w} 60V84H0Z`,f)+S(`M0 56H${w-2}L${w} 72H0Z`,K)+[...Array(Math.floor((w-60)/52))].map((_,i)=>R(12+i*52,14,38,28,T,3,2.6)).join('')+P(`M${w-44} 12H${w-34}Q${w-16} 18 ${w-10} 42H${w-44}Z`,K,2);
const rail=y=>L(`M0 ${y}H400M0 ${y+16}H400`,4)+L([...Array(14)].map((_,i)=>`M${8+i*30} ${y-5}V${y+22}`).join(''),6);
const kiste=(x,y,w,n=3,f=D)=>[...Array(n)].map((_,i)=>at(x+w*(i+.5)/n,y,.62,plant(46).split('<path d="M-15 0')[0])).join('')+G(`translate(${x} ${y})`,crate(w,36,f));
Object.assign(SETS,{
s09:['#8db4ff','#6c9af0',{
1:()=>floor(262)+hot('die Anzeigetafel','departure board',L('M200 0V20M340 0V20',5)+R(146,20,246,92,K,5)+txt(200,52,20,'Leipzig',W)+txt(350,52,20,'16:04',W)+txt(270,92,24,'Zug fällt aus',T))
 +hot('das Geschenk','present',R(170,216,50,46)+S('M190 218H200V260H190Z',D)+L('M190 216V262M200 216V262M170 236H220',2)+P('M195 216Q170 192 180 206ZM195 216Q220 192 210 206Z',K,4))
 +nadia({x:88,y:190,face:'worry',tilt:-12,arms:[A0,[[14,-50],[36,-40],[24,-66]]]})
 +hot('der Koffer','suitcase',R(258,190,60,68,D,6)+L('M276 190V170H300V190M274 200V248M288 200V248M302 200V248',3)+C(268,262,4,K,1)+C(308,262,4,K,1)),
2:()=>S('M0 0H400V60H0Z',D)+L('M0 60H400')+floor(262)+hot('der Lautsprecher','loudspeaker',L('M200 0V22',5)+P('M178 22H222L240 62H160Z',K,2)+L('M150 74q-10 8 -8 20M200 76v18M250 74q10 8 8 20',4))
 +hot('die Reisenden','travellers',fig({x:44,y:192,hair:'messy',top:W,face:'worry',arms:HOLD,front:G('translate(38 -34)',phone(T))})+fig({x:104,y:196,s:.95,hair:'short',top:K,pants:W,face:'worry',arms:[A0,[[14,-50],[36,-50],[26,-76]]]})+nadia({x:172,y:194,face:'flat'})+fig({x:238,y:192,hair:'bun',top:W,face:'oh',arms:[[[-14,-50],[-34,-46],[-32,-70]],[[14,-50],[34,-46],[32,-70]]]})+kid({x:276,y:214,s:.6,hair:'bob',top:T,face:'sad'}))
 +hot('der Schaffner','conductor',lok({x:344,y:192,flip:-1,arms:[A0,[[14,-50],[34,-34],[50,-46]]]})),
3:()=>floor(262)+hot('der Schalter','ticket counter',R(282,60,110,202)+R(296,84,82,70,D,2)+R(286,154,104,12,K,2,1)+txt(338,80,17,'TICKETS')+G('translate(338 140) scale(.8)',P('M-20 14Q-18 -10 0 -10Q18 -10 20 14Z',K),C(0,-24,17),FACE.flat,HAIR.bun))
 +fig({x:244,y:192,s:.95,hair:'curly',top:W,face:'flat'})+hot('die Nachricht','message',nadia({x:166,y:192,face:'happy',tilt:12,arms:[A0,[[14,-50],[28,-24],[36,-42]]],front:G('translate(36 -50)',phone(T))}))
 +hot('der ältere Herr','elderly gentleman',lok({x:88,y:192,cap:L('M3 8Q10 4 17 8',4.5),hair:'bald',arms:[A0,[[14,-50],[30,-36],[50,-44]]]}))+hot('der Koffer','suitcase',R(16,186,54,72,D,6)+L('M30 186V164H56V186M34 198V248M52 198V248',3)),
4:()=>S('M0 0H400V300H0Z',W)+S('M0 0H400V30H0Z',D)+S('M0 238H400V300H0Z',D)+L('M0 238H400')+hot('das Fenster','window',R(118,42,164,100,T,10)+S('M123 108Q160 86 200 104Q240 84 277 102V130Q277 137 270 137H130Q123 137 123 130Z',D)+at(238,106,.4,pine(90))+at(160,108,.4,pine(80)))
 +hot('der Sitz','seat',P('M20 238V136Q20 118 38 118Q54 118 54 136V206H128V238Z',D)+P('M380 238V136Q380 118 362 118Q346 118 346 136V206H272V238Z',D))
 +hot('die Zuhörerin','listener (f.)',nadia({x:76,y:210,face:'happy',legs:sit,arms:[[[-14,-50],[-6,-24],[22,-12]],[[14,-50],[36,-30],[26,-62]]],top:T}))+hot('der Lokführer','train driver',lok({x:324,y:210,flip:-1,legs:sit,arms:[[[-14,-50],[-6,-24],[22,-12]],[[14,-50],[36,-46],[56,-58]]]})),
5:()=>S('M0 0H400V300H0Z','#3f5c96')+S(moon,W).replace('<path','<path transform="translate(340 20) scale(.8)"')+at(30,150,1,R(0,-24,34,24,K,0)+P('M-4 -24L17 -40L38 -24Z',K,2)+R(12,-16,8,8,T,0,1))
 +S('M0 150H400V300H0Z',D)+L('M0 150H400')+hot('der Regionalzug','regional train',at(20,96,1,train(260)))+C(70,186,9,K,1)+C(110,186,9,K,1)+C(210,186,9,K,1)+C(248,186,9,K,1)+S('M0 196H400V300H0Z',W)+L('M0 196H400')
 +hot('sieben Minuten','seven minutes',at(316,96,1,clock(8,7,28)))
 +hot('das Umsteigen','changing trains',lok({x:262,y:222,s:.82,legs:WALK,tilt:6,arms:[[[-14,-50],[-34,-36],[-24,-18]],[[14,-50],[30,-30],[46,-46]]]})+nadia({x:160,y:222,s:.82,legs:WALK,face:'oh',arms:[[[-14,-50],[-34,-36],[-24,-18]],[[14,-50],[30,-30],[46,-46]]]})+L('M112 180H86M108 198H74M112 216H90',3.4)),
6:()=>floor(262)+L('M0 20Q100 60 200 24T400 20',2.6)+[30,80,130,180,230,280,330,375].map((x,i)=>P(`M${x-11} ${[34,42,42,32,22,14,14,18][i]}h22l-11 22Z`,i%2?W:D,2.4)).join('')
 +hot('die Feier','party',tab(130,196,150)+P('M178 196V170H236V196Z')+P('M178 176Q188 186 197 176Q207 186 216 176Q226 186 236 176V166H178Z',K,2)+L('M192 166V152M207 166V152M222 166V152',4)+[192,207,222].map(x=>S(`M${x} 150q-6 -6 0 -14q6 8 0 14Z`,W)).join(''))
 +hot('die Schwester','sister',fig({x:326,y:190,flip:-1,hair:'bob',top:W,face:'happy',cap:P('M-12 -20L0 -50L14 -20Z',D),arms:[[[-14,-50],[-34,-46],[-38,-70]],[[14,-50],[34,-46],[42,-70]]]}))+nadia({x:78,y:190,face:'happy',arms:[A0,[[14,-50],[36,-46],[52,-62]]]})+hot('Viertel nach neun','quarter past nine',at(200,96,1,clock(9,15,26)))
}],
s10:['#b8dd6a','#9cc24a',{
1:()=>S('M0 0H400V210H0Z','#d9d9d2')+S('M0 210H400V300H0Z','#b9b9b0')+L('M0 210H400')+[30,150,270].map(x=>at(x,26,1,window_(56,64,W))).join('')
 +hot('die Mülltonne','rubbish bin',[24,84].map(x=>P(`M${x} 160H${x+50}L${x+45} 236H${x+5}Z`)+P(`M${x-5} 160Q${x+25} 142 ${x+55} 160Z`,K,2)).join(''))
 +hot('das kaputte Fahrrad','broken bicycle',G('translate(194 224) rotate(6)',L('M-38 0L-18 -40L20 -40L-2 0ZM-18 -40L-2 0M38 0L16 -56',4),C(-38,0,26,'none',4),P('M16 -18Q44 -34 60 -10Q58 24 30 22Q32 4 16 -18Z','none',4),L('M8 -58L30 -62',5)))
 +hot('der Hausmeister','caretaker',haus({x:352,y:196,flip:-1,arms:[[[-14,-50],[-34,-38],[-42,-58]],[[14,-50],[34,-38],[42,-58]]]}))+hot('die Studentin','student (f.)',stud({x:276,y:196,face:'oh',arms:[A0,[[14,-50],[30,-30],[34,-52]]]}))+at(314,238,.7,plant(40)),
2:()=>S('M0 0H400V200H0Z')+floor(200,'#b9b9b0')+P('M0 300V236Q80 210 170 236Q210 262 190 300Z',D)
 +hot('die Handschuhe','gloves',stud({x:90,y:192,s:.95,gloves:'#c9955c',legs:[[[-8,0],[-14,34],[-16,66]],[[8,0],[16,34],[18,66]]],arms:[[[-14,-50],[6,-30],[34,-30]],[[14,-50],[36,-30],[46,-10]]]})+fig({x:180,y:196,s:.95,gloves:'#c9955c',hair:'curly',top:W,face:'happy',arms:[A0,[[14,-50],[34,-46],[30,-70]]]}))
 +hot('der Spaten','spade',L('M118 144L148 226',5)+P('M138 222L160 214L170 244Q160 256 150 250Z',K,2))
 +hot('die Schaufel','shovel',L('M276 120V232',5)+P('M262 226H290L286 262Q276 270 266 262Z')+L('M266 120H286',6))+haus({x:318,y:192,flip:-1,face:'happy',arms:[A0,[[14,-50],[30,-40],[42,-26]]]}),
3:()=>S('M0 0H400V160H0Z',W)+floor(200)+[20,150,280].map((x,i)=>at(x,14,1,window_(76,58,K))).join('')+[58,318].map((x,i)=>G(`translate(${x} 48) scale(.8)`,C(0,0,18),FACE.happy.replace('<circle',i?'<circle':'<circle'),HAIR[i?'bun':'short'])).join('')
 +hot('der Salat','lettuce',[0,1].map(i=>at(56+i*44,196,1,P('M-18 6Q-28 -10 -12 -14Q-8 -28 4 -20Q20 -24 18 -8Q28 4 14 8Z',T)+L('M0 6V-10M-8 0L-12 -8M8 0L12 -8',2))).join('')+G('translate(30 200)',crate(100,44)))
 +hot('die Tomatenpflanze','tomato plant',at(188,200,1,plant(70).split('<path d="M-15 0')[0])+C(170,160,8,'#e5312b')+C(208,150,8,'#e5312b')+C(200,176,8,'#e5312b')+G('translate(146 200)',crate(84,44)))
 +hot('die Kiste','box, crate',kiste(248,200,96,3,W))+stud({x:366,y:206,s:.8,flip:-1,face:'happy'}),
4:()=>C(350,48,28)+L('M350 8V0M390 48H400M310 48H300M322 20L314 12M378 20L386 12M322 76L314 84',4)+floor(224)
 +hot('die Gießkanne','watering can',G('translate(170 142) rotate(16)',P('M-22 -16H20L24 24H-24Z'),L('M20 10L52 -16M-22 -12Q-46 -6 -26 18',5),P('M44 -22L58 -8L62 -14L48 -28Z',K,2)))+L('M232 156l4 14M242 154l6 16M222 156l0 16M236 184l4 12M252 184l4 12',3)
 +hot('der Rentner','pensioner',fig({x:92,y:172,hair:'bald',glasses:1,top:W,face:'happy',arms:[A0,[[14,-50],[36,-44],[52,-34]]]}))+kiste(200,224,90,3,W)
 +hot('das Kind','child',kid({x:352,y:200,flip:-1,s:.68,hair:'tail',arms:[A0,[[14,-50],[30,-40],[24,-66]]]}))+hot('die Erdbeere','strawberry',G('translate(300 236)',crate(64,30),[12,32,52].map(x=>P(`M${x-8} -4Q${x} -12 ${x+8} -4Q${x+6} 6 ${x} 10Q${x-6} 6 ${x-8} -4Z`,'#e5312b',2)).join(''))),
5:()=>floor(214)+hot('der Streit','argument',fig({x:60,y:172,s:.95,hair:'messy',top:W,face:'worry',arms:[[[-14,-50],[-34,-38],[-40,-58]],[[14,-50],[34,-38],[40,-58]]]})+fig({x:178,y:172,s:.95,flip:-1,hair:'bun',top:K,pants:W,face:'sad',arms:[A0,POINT]})+L('M118 46l-8 14h14l-8 16',4))
 +hot('das Schild','sign',[[40,'Mia'],[150,'Ali'],[260,'Kaya']].map(([x,t],i)=>kiste(x,232,90,3,i%2?W:D)+R(x+24,240,42,22,W,2,2.4)+txt(x+45,256,14,t)).join(''))
 +hot('der Gießplan','watering plan',R(268,40,104,120,W,2)+C(320,46,4,K,1)+L('M268 66H372M268 90H372M268 114H372M268 138H372M302 66V160M336 66V160',2.2)+[[284,78],[319,102],[354,78],[284,126],[354,150]].map(([x,y])=>S(`M${x} ${y-9}q9 11 0 16q-9 -5 0 -16Z`,D)).join('')),
6:()=>floor(214)+hot('der Apfelbaum','apple tree',at(200,214,1.5,tree(120,D)+[[-20,-72],[8,-96],[22,-70],[-4,-62]].map(p=>C(p[0],p[1],6,'#e5312b',2)).join('')))
 +hot('das Blatt','leaf',[[30,256],[60,274],[110,262],[290,268],[330,282],[250,284],[160,280]].map(([x,y],i)=>G(`translate(${x} ${y}) rotate(${i*50})`,P('M-10 0Q0 -12 12 0Q0 10 -10 0Z',i%2?W:K,1.6))).join('')+G('translate(20 214)',P('M4 4Q20 -18 44 -10Q70 -20 88 4Z',K,2),crate(92,36,W)))
 +stud({x:134,y:172,s:.9,face:'happy',arms:[A0,[[14,-50],[34,-46],[36,-70]]]})+hot('der Hausmeister','caretaker',haus({x:286,y:172,s:.95,flip:-1,face:'happy',arms:[A0,[[14,-50],[30,-30],[34,-10]]]}))+hot('die Gießkanne','watering can',G('translate(236 178) scale(.7)',P('M-22 -16H20L24 24H-24Z'),L('M-22 0L-52 -20M20 -12Q44 -6 26 18',5)))
 +hot('die Schulklasse','school class',[[332,'bob',W],[356,'messy',K],[382,'curly',T]].map(([x,h,c])=>kid({x,y:184,s:.52,hair:h,top:c,flip:-1})).join(''))
}],
b11:['#ffa3c4','#ee84ad',{
1:()=>floor(256)+hot('die Fahrschule','driving school',R(170,40,216,216)+R(186,56,184,38,K,3)+txt(278,82,22,'FAHRSCHULE',W)+R(186,110,96,84,D,2)+R(300,110,66,146,T,2)+C(312,186,4,K,1)+at(234,166,.5,car(W))+P('M218 124h34l-17 28Z',W,3))
 +selma({x:96,y:186,face:'happy',legs:WALK,arms:[A0,POINT]})+hot('die Bushaltestelle','bus stop',L('M30 256V96',5)+C(30,78,20)+txt(30,87,26,'H')),
2:()=>floor(262)+selma({x:88,y:216,face:'flat',tilt:10,legs:sit,arms:[[[-14,-50],[-6,-22],[34,-24]],[[14,-50],[36,-24],[56,-36]]],front:G('translate(58 -44)',phone(T))})+tab(120,190,70)+R(50,230,60,9,K,2,1)+L('M56 238V262M104 238V262',5)
 +hot('die Kreuzung','crossroads',R(208,40,176,176,W,4)+P('M270 40H322V102H384V154H322V216H270V154H208V102H270Z',K,1)+L('M296 46V98M296 158V212M214 128H266M326 128H380',3,W).replace('/>',' stroke-dasharray="8 7"/>'))
 +hot('das Auto','car',[[284,62,0],[356,140,90],[308,194,180]].map(([x,y,r],i)=>G(`translate(${x} ${y}) rotate(${r})`,R(-9,-16,18,32,[T,W,D][i],5,2),R(-6,-1,12,8,K,1,1))).join(''))
 +hot('die Vorfahrt','right of way',P('M234 58l16 16l-16 16l-16 -16Z',T,2.6)+P('M344 176h28l-14 24Z',T,3)),
3:()=>S('M0 0H400V300H0Z',D)+P('M10 262V150Q14 128 40 124L110 118L160 40H300Q340 44 356 124Q392 130 392 160V262Z')+P('M130 118L172 54H292Q322 60 334 118Z',T)+L('M236 54V118',4)+hot('die Fahrschülerin','learner driver (f.)',G('translate(196 118)',C(0,-20,24),G('translate(0 -20) scale(1.2)',FACE.sad,HAIR.curly),L('M6 -8q-3 10 0 14M18 -8q-3 10 0 14',3,'#4a7fe0'),P('M-26 32Q-24 2 0 2Q24 2 26 32Z',D)))
 +hot('der Fahrlehrer','driving instructor',G('translate(286 118)',C(0,-20,24),G('translate(0 -20) scale(1.2)',FACE.flat,HAIR.bald),P('M-26 32Q-24 2 0 2Q24 2 26 32Z',K)))+P('M12 150Q14 128 40 124L110 118H340Q388 128 390 160V258H12Z')+L('M236 122V256M246 156H270M150 156H174',4)
 +hot('das Lenkrad','steering wheel',E(130,116,8,22,'none',5))+C(84,258,34,K,1)+C(84,258,14)+C(320,258,34,K,1)+C(320,258,14)+R(14,164,20,14,T,3)+at(200,20,1,P('M-30 14L-24 -8H24L30 14Z',T)+txt(0,10,16,'FAHR')),
4:()=>S('M0 0H400V300H0Z')+hot('der Kreisverkehr','roundabout',R(168,-10,64,320,K,0,1)+R(-10,118,420,64,K,0,1)+C(200,150,122,K,1)+C(200,150,50,D,4)+`<circle cx="200" cy="150" r="86" fill="none" stroke="${W}" stroke-width="3" stroke-dasharray="14 12"/>`+at(200,166,.7,tree(70)))
 +hot('das Auto','car',G('translate(268 222) rotate(48)',R(-17,-30,34,60,T,9),R(-11,-14,22,14,K,2,1),R(-11,14,22,8,K,2,1)))+hot('der Radfahrer','cyclist',G('translate(304 158) rotate(8)',L('M0 -26V26',6,W),E(0,0,11,8,W),C(0,-2,7,D,2),L('M-12 -10H12',4,W)))
 +hot('die Gefahr','danger',P('M348 44L376 92H320Z',W,5)+txt(348,86,30,'!'))+hot('der Blinker','indicator',L('M240 256l-10 10M236 246l-14 4M250 264l-6 12',4,'#ffb300')),
5:()=>S('M0 0H400V300H0Z')+hot('fünfzig Runden','fifty laps',`<ellipse cx="258" cy="196" rx="124" ry="70" fill="${K}"/><ellipse cx="258" cy="190" rx="60" ry="28" fill="${D}" stroke="${K}" stroke-width="3"/><ellipse cx="258" cy="193" rx="92" ry="49" fill="none" stroke="${W}" stroke-width="3" stroke-dasharray="12 10"/>`)+at(258,196,.8,tree(84))
 +at(258,248,.62,car(T))+hot('das Schild','traffic sign',L('M92 262V150',6)+C(92,116,40,'#2f62c9',4)+[0,120,240].map(r=>G(`translate(92 116) rotate(${r})`,L('M-20 -12A24 24 0 0 1 14 -19',6,W),P('M10 -28L24 -14L6 -10Z',W,1))).join(''))
 +hot('das Zählen','counting',bubble(190,20,176,44,.2,txt(278,49,17,'schauen, blinken …')))+L('M170 96Q258 70 346 96',4)+P('M338 84L354 100L334 104Z',K,2),
6:()=>C(330,56,26)+S('M0 200H400V300H0Z',D)+L('M0 200H400')+P('M0 172Q90 130 180 170T400 160V200H0Z',W)+hot('das Dorf','village',[[40,150],[74,144],[104,152]].map(([x,y])=>R(x,y,24,20,D,0,2.4)+P(`M${x-4} ${y}l16 -14l16 14Z`,K,2)).join(''))
 +S('M0 222H400V278H0Z',K)+L('M10 250H400',3,W).replace('/>',' stroke-dasharray="22 16"/>')+hot('das Auto','car',at(210,208,1.7,car(T)))+G('translate(232 170) scale(.86)',C(0,0,16),FACE.happy,HAIR.curly)
 +hot('der Führerschein','driving licence',G('rotate(-6 100 70)',R(40,34,126,78,W,6),R(50,46,38,48,D,2,2.4),C(69,64,9),P('M54 94Q56 76 69 76Q82 76 84 94Z',K,1),L('M98 54H154M98 68H146M98 82H150',3)))
}],
b12:['#e8bf8f','#d0a470',{
1:()=>S('M0 0H400V300H0Z')+hot('die Schublade','drawer',R(40,120,320,166,W,4)+P('M20 196H380V276H20Z',D)+R(20,196,360,84,W,4)+E(200,240,30,8,K,1)+S('M42 150H358V194H42Z',K))
 +hot('die Kamera','camera',G('translate(200 146) rotate(-6) scale(1.7)',cam()))+R(20,196,360,84,W,4)+E(200,238,28,8,K,1)+hot('der Film','film',G('translate(318 160)',R(-15,-22,30,40,D,3),R(-9,-30,18,8,K,1,1),L('M-15 -8H15',2.4))+G('translate(84 176)',R(-24,-16,48,30,W,1),L('M-24 -10H24M-24 8H24',2)))
 +hot('der Auslöser','shutter release',P('M172 92h16v10h-16Z',W,2.4)+L('M180 84V66M174 74L180 84L186 74',3)),
2:()=>floor(262)+hot('das Fotolabor','photo lab',R(210,24,176,84)+L('M210 52H386M210 80H386',2.6)+[222,254,286,318,350].map((x,i)=>R(x,30+(i%2)*2,20,18,i%2?K:D,2,2)+R(x+6,60,20,18,i%2?D:K,2,2)).join(''))
 +fig({x:300,y:178,flip:-1,hair:'bald',glasses:1,top:K,pants:W,face:'happy',arms:[A0,[[14,-50],[34,-30],[62,-26]]]})+hot('der Tresen','counter',R(170,176,220,86)+R(162,166,236,14,K,3,1))
 +hot('die Kamera','camera',at(214,142,.8,cam()))+ich({x:92,y:190,face:'oh',arms:[A0,[[14,-50],[36,-34],[62,-36]]]})+hot('die Filmrolle','roll of film',R(262,142,18,24,D,2,2.4)+R(284,142,18,24,W,2,2.4)),
3:()=>floor(256)+hot('das Motiv','motif, subject',at(332,256,1.5,tree(110,D))+L('M264 74V58H280M384 58H400M264 170V186H280',4))
 +ich({x:110,y:184,face:'flat',arms:[[[-14,-50],[4,-40],[40,-78]],[[14,-50],[40,-46],[54,-76]]],front:G('translate(42 -86) scale(.62)',cam())})
 +hot('acht Bilder','eight pictures',[...Array(8)].map((_,i)=>R(140+(i%4)*22,24+(i>3?24:0),18,18,i?W:K,1,2.2)).join(''))+hot('zwanzig Minuten','twenty minutes',at(44,48,1,clock(4,20,26))),
4:()=>floor(262)+hot('der Kalender','calendar',R(30,30,120,96,W,4)+S('M32 32H148V50H32Z',K)+[...Array(14)].map((_,i)=>L(`M${40+(i%7)*15} ${64+(i>6?26:0)}l9 12m0 -12l-9 12`,2.4)).join(''))
 +hot('die Lampe','lamp',L('M250 0V24',4)+P('M218 56Q220 24 250 24Q280 24 282 56Z',K))+S('M222 58L176 190H324L278 58Z',W)+tab(150,190,220)
 +hot('der Umschlag','envelope',P('M184 188V152H252V188Z',D)+P('M184 152L218 128L252 152Z',W))+hot('das dunkle Bild','dark picture',[[268,160,-8],[300,156,4],[332,162,12]].map(([x,y,r],i)=>G(`rotate(${r} ${x} ${y})`,R(x-15,y-20,30,34,W,1,2.4),R(x-11,y-16,22,22,K,0,1))).join(''))
 +ich({x:104,y:216,face:'worry',legs:sit,arms:[[[-14,-50],[-6,-20],[46,-26]],[[14,-50],[40,-26],[84,-36]]]})+R(66,230,60,9,K,2,1)+L('M72 238V262M120 238V262',5),
5:()=>S('M0 262H400V300H0Z')+L('M0 262H400')+hot('die Mutter','mother',R(36,34,150,184,K,3)+R(50,48,122,156,W,1,2)+at(108,64,1,window_(52,76,D))+G('translate(88 172) scale(.9)',C(0,-50,22),G('translate(0 -50)',FACE.flat,HAIR.bun),P('M-30 36Q-28 -26 0 -26Q28 -26 30 36Z',D)))
 +hot('der Hof','courtyard',R(218,34,146,122,K,3)+R(230,46,122,98,W,1,2)+S('M231 108H351V143H231Z',D)+rain(246,52,110,7)+P('M326 108V70H351V108Z',K,1)+E(272,124,20,5,W,2))
 +hot('der Regenschirm','umbrella',P('M330 196Q334 168 362 168Q390 168 394 196Q386 190 378 196Q370 190 362 196Q354 190 346 196Q338 190 330 196Z',K,2)+L('M362 196V222',3.4))+fig({x:352,y:234,s:.62,hair:'bob',top:D,legs:[[[-8,0],[-14,20],[-24,40]],[[8,0],[16,20],[16,42]]],arms:[A0,[[14,-50],[26,-34],[16,-22]]]})+L('M242 246H310M252 238l-10 8l10 8',3),
6:()=>floor(262)+hot('die Entscheidung','decision',L('M200 90V240M160 246H240M96 100L304 80',7)+C(200,88,7,K,1)+L('M96 100L66 160M96 100L126 160M304 80L274 150M304 80L334 150',2.6)+P('M56 160H136Q130 186 96 186Q62 186 56 160Z')+P('M264 150H344Q338 176 304 176Q270 176 264 150Z'))
 +hot('die Kamera','camera',at(96,142,.8,cam()))+hot('das Handy','mobile phone',at(304,126,1.7,phone(W))+[...Array(8)].map((_,i)=>R(342+(i%2)*22,20+Math.floor(i/2)*24,18,18,i%3?W:D,1,2)).join(''))
 +hot('acht Bilder','eight pictures',[...Array(8)].map((_,i)=>R(56+(i%4)*21,20+(i>3?22:0),17,17,W,1,2)).join(''))
 +ich({x:366,y:206,s:.8,flip:-1,face:'happy',arms:[A0,[[14,-50],[34,-34],[22,-62]]]})
}]});
