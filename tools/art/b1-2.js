const kid=o=>fig({s:.72,hair:'messy',top:D,face:'happy',...o}),dad=o=>fig({hair:'short',top:W,cap:L('M3 7Q10 3 17 7',4),face:'happy',...o});
const kern=o=>fig({hair:'bun',top:T,pants:K,face:'happy',extra:apron(W),...o});
const bauer=o=>fig({hair:'short',top:K,pants:W,glasses:1,extra:P('M-4 -58L4 -36L12 -58Z',W,2)+L('M4 -52V-38',3.4),...o});
const ride=(o={})=>kid({x:-6,y:-52,legs:[[[-6,0],[14,14],[2,54]],[[6,2],[32,14],[14,62]]],arms:[[[-14,-50],[6,-28],[36,-22]],[[14,-50],[30,-26],[50,-20]]],...o});
Object.assign(SETS,{
s06:['#ff8f80','#f06f60',{
1:()=>floor(250)+hot('das Fahrrad','bicycle',at(222,220,1.15,bike('#e5312b')))+hot('der Zettel','note',G('rotate(8 252 130)',R(232,112,46,40,W,1,2.6),L('M240 124H268M240 132H270M240 140H258',2.2),L('M255 112V102',2)))
 +R(316,40,64,210,K,2)+S('M322 46H374V250H322Z',W)+hot('das Kind','child',kid({x:88,y:198,s:.8,face:'oh',arms:[[[-14,-50],[-34,-48],[-28,-74]],[[14,-50],[34,-48],[30,-74]]]}))
 +hot('der Geburtstag','birthday',G('translate(88 104)',P('M-14 0L2 -34L16 0Z',D),C(2,-36,5)))+[[30,40,W],[138,36,D],[150,48,W]].map(([x,y,c])=>E(x,y,13,16,c)+L(`M${x} ${y+16}q5 12 -2 24`,2)).join(''),
2:()=>floor(250)+hot('die Klingel','bell',C(94,72,46)+C(94,78,20,D)+P('M74 78Q74 58 94 58Q114 58 114 78Z')+L('M112 70L124 64M94 58V52',4)+L('M138 48l12 -8M144 62h14',3))
 +hot('das Rad','bicycle',at(196,216,1.3,bike('#e5312b')))+hot('der Gepäckträger','luggage rack',L('M136 156H176M142 156L148 214M170 156L152 200',6))
 +hot('der Vater','father',dad({x:326,y:180,flip:-1,arms:[A0,[[14,-50],[34,-24],[62,-10]]]}))+hot('die Bremse','brake',L('M232 146Q244 154 238 166',4)+L('M250 126l10 -8M254 140h14',2.6))+kid({x:52,y:200,face:'flat',tilt:8}),
3:()=>S('M0 170H400V300H0Z',W)+L('M0 170H400')+L('M40 170L10 300M130 170L112 300M230 170L236 300M330 170L364 300',4,D)
 +hot('der Parkplatz','car park',L('M364 170V96',5)+R(342,48,44,48,K,4)+txt(364,86,36,'P',W))
 +at(214,232,1,bike('#e5312b'))+G('translate(214 232)',ride({face:'worry'}))+hot('der Sattel','saddle',P('M184 176Q196 170 212 178L198 184Z',K,2))
 +hot('der Vater','father',dad({x:128,y:202,legs:WALK,face:'oh',arms:[A0,[[14,-50],[34,-34],[60,-26]]]}))+bubble(20,20,116,36,1,txt(78,46,19,'Nach vorn!')),
4:()=>S('M0 150H400V300H0Z',W)+L('M0 150H400')+C(330,60,24,W)
 +hot('der Vater','father',dad({x:64,y:150,s:.6,arms:[[[-14,-50],[-34,-60],[-30,-88]],[[14,-50],[36,-60],[34,-88]]]}))
 +hot('die Freiheit','freedom',L('M104 214H164M90 232H152M112 250H160',4)+at(256,222,1.2,bike('#e5312b'))+G('translate(256 222) scale(1.2)',ride({face:'happy',arms:[[[-14,-50],[6,-28],[36,-22]],[[14,-50],[30,-26],[50,-20]]]})))
 +L('M96 160Q150 176 180 196',3).replace('/>',' stroke-dasharray="3 9"/>'),
5:()=>floor(252)+hot('die Hecke','hedge',P('M262 252V130Q262 106 286 112Q300 88 324 104Q348 88 364 108Q396 104 394 132V252Z',D)+L('M290 140l8 8l8 -8M330 128l8 8l8 -8M312 176l8 8l8 -8M356 164l8 8l8 -8M286 212l8 8l8 -8M344 212l8 8l8 -8',2.6))
 +G('translate(214 222) rotate(-8)',bike('#e5312b'),ride({face:'oh',tilt:14}))+hot('der Verband','bandage',G('translate(232 178) rotate(20)',R(-9,-6,18,12,W,2,2.2),L('M-3 -6V6M3 -6V6',1.8)))
 +L('M150 244H92M150 252H60M262 176l-14 -12M260 194l-18 -2',3.4)+hot('der Vater','father',dad({x:56,y:180,arms:[[[-14,-50],[-22,-24],[2,-14]],[[14,-50],[22,-20],[8,-10]]]})),
6:()=>S('M0 0H400V160H0Z')+S('M0 160H400V300H0Z',K)+L('M0 160H400',4)
 +hot('der Fluss','river',P('M250 160Q290 130 260 100Q240 80 280 60H310Q276 84 296 104Q326 130 300 160Z',W))+hot('die Schule','school',R(40,86,90,74)+P('M32 86L85 52L138 86Z',K)+R(76,124,20,36,K,0,1)+R(50,100,16,16,D,0,2)+R(104,100,16,16,D,0,2)+L('M85 52V34',3)+P('M85 34H102V46H85Z',D,2))
 +hot('der Kiosk','kiosk',R(176,108,54,52)+awn(172,84,62,6)+R(184,122,38,16,K,0,1))+at(356,160,1,tree(84,D))
 +hot('der Keller','cellar',R(30,178,340,106,T,4)+L('M30 210H370M30 246H370M110 178V210M230 178V210M320 178V210M70 210V246M170 210V246M280 210V246',1.6,D)+at(200,252,.95,bike('#e5312b'))+R(290,232,56,48,W,1)+L('M318 232V280M290 248H346',2.4))
 +hot('die Spinnwebe','cobweb',L('M30 178L70 218M30 178L46 224M30 178L78 192M42 210Q50 204 52 200Q58 194 64 188',2,W))
}],
s07:['#7fdcb9','#5cc79e',{
1:()=>floor(256)+hot('der Stand','stall',L('M64 256V60M336 256V60',6)+awn(44,42,312,10))
 +kern({x:196,y:178,s:.9,arms:[[[-14,-50],[-34,-40],[-30,-64]],[[14,-50],[34,-28],[40,-8]]]})+hot('die Theke','counter',R(48,178,304,14)+R(56,192,288,64))
 +hot('der Käse','cheese',[86,138,250,304].map((x,i)=>at(x,158,1,cheese(i%2?D:W))).join('')+[90,150,210,270].map((x,i)=>E(x,226,24,14,i%2?D:W)+L(`M${x-24} 226q24 14 48 0`,2)).join(''))
 +hot('der Kaffee','coffee',at(330,152,.7,cup)),
2:()=>S('M0 0H400V300H0Z','#2f6b57')+S(moon,W).replace('<path','<path transform="translate(28 24)"')+S('M0 240H400V300H0Z',D)+L('M0 240H400')
 +hot('vier Uhr','four o’clock',at(214,62,1,clock(4,0,28)))+hot('der Hof','farm',P('M20 170L62 134L104 170V240H20Z')+P('M12 172L62 128L112 172',"none",6)+R(48,194,28,46,K,0,1)+L('M48 194L76 240M76 194L48 240',2,W))
 +hot('der Wagen','van',P('M190 236V136H308V160H346L372 194V236Z')+P('M314 168H340L358 192H314Z',D)+C(230,238,19,K,1)+C(230,238,7)+C(338,238,19,K,1)+C(338,238,7)+L('M249 166v30M236 173l26 16M262 173l-26 16',4,D)+P('M374 206l26 -8v24l-26 -6Z',T,2))
 +kern({x:150,y:174,s:.86,front:G('translate(30 -22)',cheese(D)),arms:[[[-14,-50],[-4,-22],[14,-14]],[[14,-50],[34,-26],[44,-12]]]}),
3:()=>S('M200 0H400V300H200Z',D)+L('M200 0V300')
 +hot('die Tomate','tomato',C(66,218,26,'#e5312b')+C(118,220,26,'#e5312b')+C(92,180,26,'#e5312b')+[[66,194],[118,196],[92,156]].map(([x,y])=>P(`M${x} ${y}l-10 -4l6 8l-2 8l6 -6l6 6l-2 -8l6 -8Z`,K,1)).join(''))
 +hot('der August','August',C(100,70,28,W)+L('M100 30V20M100 110V120M60 70H50M140 70H150M72 42L64 34M128 42L136 34M72 98L64 106M128 98L136 106',4))
 +hot('der Januar','January',L('M300 24V112M262 46L338 92M338 46L262 92M288 30L300 40L312 30M288 106L300 96L312 106',5,W))
 +hot('die Erdbeere','strawberry',P('M264 176Q300 156 336 176Q340 216 300 244Q260 216 264 176Z')+P('M300 172l-22 -14l12 -2l10 -12l10 12l12 2Z',K,2)+[[284,190],[304,196],[320,186],[294,214],[310,218]].map(p=>E(p[0],p[1],2,3.4,K,0)).join('')+L('M256 252L346 150',7,'#e5312b'))
 +R(24,246,152,10,K,2,1)+R(224,256,152,10,K,2,1),
4:()=>floor(256)+hot('der Fischstand','fish stall',L('M268 256V70M388 256V70',5)+awn(258,52,136,6)+R(262,176,130,12)+R(268,188,118,68))+hot('der Fisch','fish',[[296,160],[350,160]].map(([x,y])=>P(`M${x-20} ${y}Q${x} ${y-18} ${x+16} ${y}L${x+28} ${y-10}V${y+10}L${x+16} ${y}Q${x} ${y+18} ${x-20} ${y}Z`,D)+C(x-10,y-2,2,K,1)).join(''))
 +hot('die Schlange','queue',fig({x:224,y:194,s:.84,hair:'tail',top:W,face:'flat'})+fig({x:178,y:194,s:.84,hair:'bald',top:K,pants:W,face:'flat'})+fig({x:134,y:194,s:.84,hair:'curly',top:D,face:'yawn'}))
 +hot('das Kind','child',kid({x:88,y:212,s:.58,top:T,hair:'bob',tilt:-8,arms:[[[-14,-50],[-36,-60],[-58,-72]],[[14,-50],[34,-48],[58,-56]]]}))+dad({x:36,y:194,s:.84,top:D,face:'worry',arms:[A0,[[14,-50],[22,-30],[36,-14]]]}),
5:()=>floor(256)+tab(120,184,260,256)+hot('der Gärtner','gardener',fig({x:290,y:184,flip:-1,hair:'messy',top:W,face:'happy',cap:P('M-34 -8Q0 -20 34 -8L20 -13Q16 -32 0 -32Q-16 -32 -20 -13Z',D),arms:[A0,[[14,-50],[36,-42],[62,-40]]]}))+R(120,184,260,11)
 +hot('das Rezept','recipe',G('translate(222 138) rotate(-8)',R(-16,-20,32,40,W,2,2.4),L('M-9 -10H9M-9 -2H9M-9 6H4',2)))
 +hot('die Möhre','carrot',P('M140 178L150 142Q160 134 168 144Z',D)+L('M160 140l-2 -18M160 140l8 -16M158 140l-12 -14',4)+P('M178 178L172 146Q180 134 190 142Z',W)+L('M180 140l-4 -18M180 140l8 -16',4))
 +hot('der Kürbis','pumpkin',E(346,164,30,20,D)+E(346,164,14,20,D)+L('M346 144V134',5))
 +fig({x:76,y:184,hair:'bob',top:D,face:'oh',arms:[A0,[[14,-50],[24,-22],[52,-24]]]})+hot('das Bargeld','cash',G('translate(134 164)',C(0,0,0))+G('translate(140 208)',R(-22,-12,44,24,W,2,2.6),C(0,0,7,D,2.2))),
6:()=>S('M0 0H400V300H0Z')+floor(200,W)+L('M60 200L20 300M150 200L132 300M250 200L268 300M340 200L380 300',4,D)
 +hot('der Karton','cardboard box',P('M250 236V176H336V236Z',D)+L('M250 176L234 160M336 176L352 160M293 176V200',3)+[[268,170],[292,166],[316,170]].map(([x,y])=>C(x,y,11,W)).join('')+P('M250 178H336V236H250Z',D))
 +hot('der Besen','broom',L('M120 96L170 226',6)+P('M156 222L184 214L200 246L160 254Z',K,2))+fig({x:88,y:170,hair:'short',top:D,face:'happy',arms:[[[-14,-50],[4,-30],[36,-38]],[[14,-50],[34,-24],[56,-6]]]})
 +hot('der Geruch','smell',L('M216 236q12 -8 0 -18t0 -18M204 60q12 -8 24 0t24 0t24 0M224 84q12 -8 24 0t24 0t24 0',3))+kern({x:362,y:172,flip:-1,arms:[A0,[[14,-50],[30,-24],[26,6]]]})
}],
s08:['#ffd84d','#f0c41e',{
1:()=>L('M200 0V300')+S('M200 0H400V300H200Z',D)+floor(262,D)+L('M200 0V300')
 +hot('der Umschlag','envelope',G('translate(144 240) rotate(-4)',R(-44,-22,88,48,W,1),L('M-44 -22L0 8L44 -22',2.6),L('M-20 16H6',3)))
 +hot('das Telefonat','phone call',bauer({x:66,y:176,face:'flat',arms:[[[-14,-50],[-4,-24],[28,-6]],[[14,-50],[36,-38],[24,-78]]],front:G('translate(22 -84)',phoneB)})+L('M140 80Q200 40 260 80',3).replace('/>',' stroke-dasharray="3 9"/>'))
 +hot('die Werkstatt','garage, workshop',fig({x:320,y:190,flip:-1,hair:'tail',top:T,face:'happy',arms:[A0,[[14,-50],[36,-38],[24,-78]]],front:G('translate(22 -84)',phoneB)})+G('translate(362 60) rotate(40)',P('M-6 -10V40Q0 48 6 40V-10Q18 -18 14 -32L6 -26L0 -30L-6 -26L-14 -32Q-18 -18 -6 -10Z',K,2)))
 +bubble(214,18,96,36,1,txt(262,44,20,'Um acht!')),
2:()=>floor(236)+hot('das Auto','car',at(150,198,1.5,car(W))+L('M30 160l-14 -12M24 178H4M50 146l-8 -16',4))+hot('das Geräusch','noise',P('M232 130l12 14l16 -10l-2 18l18 4l-14 12l10 14l-18 0l-4 18l-12 -14l-14 10l0 -18',D))
 +bauer({x:320,y:168,face:'worry',flip:-1,arms:[A0,[[14,-50],[36,-38],[24,-78]]],front:G('translate(22 -84)',phoneB)})
 +hot('der Termin','appointment',R(28,24,120,72,W,4)+S('M30 26H146V42H30Z',K)+[0,1,2,3].map(i=>[0,1].map(j=>R(38+i*27,50+j*21,20,14,(i+j)%2?D:W,1,2)).join('')).join('')),
3:()=>floor(256)+hot('die Werkstatt','garage, workshop',R(150,50,236,206)+R(174,110,188,146,D,2)+L('M174 138H362M174 166H362M174 194H362M174 222H362',2.6)+R(174,64,188,32,K,3)+txt(268,88,22,'WERKSTATT',W))
 +hot('geschlossen','closed',G('rotate(-5 268 160)',R(218,144,100,32,W,3),txt(268,166,17,'ZU')))+hot('acht Uhr','eight o’clock',at(34,44,1,clock(8,0,26)))
 +hot('die Wut','anger',bauer({x:90,y:184,face:'sad',arms:[A0,[[14,-50],[36,-38],[24,-78]]],front:G('translate(22 -84)',phoneB)+L('M-32 -110l-10 -10M-36 -94h-14',3.4)})),
4:()=>S('M200 0H400V300H200Z','#4b4a63')+L('M200 0V300')
 +hot('der Morgen','morning',P('M30 128A40 40 0 0 1 110 128Z')+L('M10 128H190M70 76V64M36 92L26 82M104 92L114 82',4)+at(152,60,1,clock(8,0,26)))+hot('der Abend','evening',S(moon,W).replace('<path','<path transform="translate(330 30)"')+at(250,60,1,clock(8,0,26))+C(306,104,2,W,0)+C(370,100,2,W,0))
 +S('M0 262H400V300H0Z',D)+L('M0 262H400')+bauer({x:90,y:192,face:'oh',arms:[A0,[[14,-50],[34,-30],[20,-60]]]})+fig({x:310,y:192,flip:-1,hair:'tail',top:T,face:'oh',arms:[A0,[[14,-50],[34,-30],[20,-60]]]})
 +hot('das Missverständnis','misunderstanding',P('M206 176L178 206H196L186 236L222 200H204L214 176Z','#e5312b')),
5:()=>S('M200 0H400V300H200Z',D)+L('M200 0V300')
 +hot('die Reaktion','reaction',C(100,120,52,K,2)+txt(100,142,62,'?',W)+P('M40 252Q46 182 100 182Q154 182 160 252Z',K,2))+hot('das Telefon','telephone',at(160,122,1.5,phoneB))
 +hot('das Gesicht','face',G('translate(292 120) scale(2.6)',C(0,0,20),FACE.happy,HAIR.tail)+P('M240 252Q244 184 296 182Q350 184 356 252Z',T))+hot('die Hand','hand',tube([[244,236],[222,220],[226,176]],10,T)+C(226,166,10)+L('M206 156l-8 -6M210 146l-6 -8',3))+floor(252,W),
6:()=>floor(262)+hot('die Bestätigung','confirmation',at(300,136,1,R(-54,-104,108,204,K,14)+R(-46,-86,92,168,W,3,1)+P('M-38 -66H34V-6H-22L-34 8V-6H-38Z',D,2.6)+txt(-2,-44,14,'Mi., 4.')+txt(-2,-24,14,'20 Uhr')+L('M-16 38L-2 54L26 18',8)))
 +bauer({x:96,y:190,face:'happy',arms:[A0,[[14,-50],[36,-38],[24,-78]]],front:G('translate(22 -84)',phoneB)})+hot('die Wiederholung','repetition',bubble(116,20,110,44,.2,txt(171,48,17,'acht abends')))
}]});
