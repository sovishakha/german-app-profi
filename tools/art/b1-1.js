const bak=o=>fig({cap:chef,hair:'none',extra:apron(W),top:T,...o});
const marie=o=>fig({hair:'tail',top:W,extra:'',...o}),sofia=o=>fig({hair:'curly',top:D,...o});
const pack=P('M-17 -54Q-38 -56 -38 -34V-8Q-36 2 -17 0Z',K,2);
Object.assign(SETS,{
s02:['#ffb067','#f0954a',{
1:()=>floor(214)+R(20,214,360,14)
 +hot('das Mehl','flour',P('M44 214Q32 150 52 122H112Q132 150 120 214Z')+P('M50 122Q82 134 114 122L108 106H56Z',D)+L('M66 160H98M70 174H94',3)+E(82,216,54,7,W,2))
 +hot('das Wasser','water',P('M156 108H206L200 214H162Z')+S('M160 150H203L199 212H163Z',D)+L('M160 150H203',2.4)+L('M206 122Q230 124 226 154Q222 176 203 178',5))
 +hot('das Salz','salt',P('M246 158H278L284 214H240Z')+P('M246 158Q246 140 262 140Q278 140 278 158Z',K,2)+C(256,150,1.6,W,0)+C(262,147,1.6,W,0)+C(268,150,1.6,W,0))
 +hot('die Hefe','yeast',P('M306 186L322 172H368V200L352 214H306Z')+L('M306 186H352V214M352 186L368 172',2.6))
 +R(120,84,160,9,K,2,1)+hot('das Brot','bread',at(200,66,1.4,loaf(D)))+L('M176 30q-6 -8 0 -16M200 28q-6 -8 0 -16M224 30q-6 -8 0 -16',2.6),
2:()=>S('M200 0H400V300H200Z')+L('M200 0V300')
 +hot('das helle Mehl','light flour',P('M40 60Q32 110 44 128H146Q160 108 150 60Z')+P('M46 62Q96 20 146 62Z',W)+L('M78 100H114',3))
 +hot('das dunkle Mehl','dark flour',P('M250 60Q242 110 254 128H356Q370 108 360 60Z',W)+P('M256 62Q306 20 356 62Z',K)+L('M288 100H324',3))
 +hot('das Loch','hole',P('M36 264V194Q18 184 30 166Q96 138 164 166Q178 184 158 194V264Z')+[[64,186,11],[104,180,8],[136,198,12],[88,218,14],[60,242,8],[122,240,11]].map(c=>E(c[0],c[1],c[2],c[2]*.75,T,2.4)).join(''))
 +hot('die Krume','crumb (inside of bread)',P('M244 264V194Q226 184 238 166Q304 138 372 166Q386 184 366 194V264Z',D)+[...Array(16)].map((_,i)=>C(262+(i*29)%94,182+(i*17)%70,2,K,1)).join(''))
 +L('M96 134V146M90 140L96 148L102 140M304 134V146M298 140L304 148L310 140',3),
3:()=>S('M0 0H400V300H0Z',D)+floor(262,T)+hot('die Nacht','night',R(24,30,86,86,K,1)+S(moon,W).replace('<path','<path transform="translate(44 46) scale(.9)"')+C(94,46,2,W,0)+C(86,100,2,W,0))
 +hot('halb drei','half past two',at(196,44,1,clock(2,30,30)))
 +hot('der Kühlraum','cold room',R(248,44,132,218)+L('M248 116H380M248 188H380',4)+[[282,100],[342,100],[282,172],[342,172]].map(([x,y])=>P(`M${x-22} ${y}q22 -30 44 0Z`)+P(`M${x-26} ${y}h52l-6 16h-40Z`,K,2)).join('')+L('M268 212l8 8m0 -8l-8 8M308 228l8 8m0 -8l-8 8M350 208l8 8m0 -8l-8 8',2.4))
 +hot('der Bäcker','baker',bak({x:140,y:190,face:'happy',arms:[[[-14,-50],[-30,-26],[-14,-10]],[[14,-50],[36,-36],[58,-44]]]})),
4:()=>floor(262)+hot('der Ofen','oven',R(250,40,136,222,K,4)+R(268,62,100,60,T,3)+at(318,110,.95,loaf())+R(268,140,100,60,T,3)+at(318,188,.95,loaf())+L('M276 132H360M276 210H360',4,W)+txt(318,244,22,'200°',W))
 +bak({x:104,y:186,face:'happy',tilt:12,arms:[[[-14,-50],[-6,-22],[22,-10]],[[14,-50],[34,-28],[52,-8]]]})
 +hot('der Laib','loaf',at(154,164,.9,loaf()))+hot('der Tisch','table',tab(24,178,206))+at(56,166,.6,loaf(D)),
5:()=>S('M0 0H400V300H0Z',D)+hot('die Hitze','heat',L('M176 40q-12 -12 0 -24M216 34q-12 -12 0 -24M256 40q-12 -12 0 -24',4))
 +R(140,54,240,200,K,8)+R(160,74,200,130,T,4)+hot('die Kruste','crust',at(262,180,2.1,loaf(D)))+L('M160 200H360',5)+[182,226,270,314].map(x=>S(`M${x} 244q-8 -14 6 -26q0 10 8 12q6 6 0 14Z`,T)).join('')
 +hot('das Auge','eye',G('translate(8 0)',bak({x:62,y:226,s:1.15,face:'flat',tilt:8,arms:[A0,[[14,-50],[30,-32],[24,-58]]]})))+L('M100 124L148 128',2.6).replace('/>',' stroke-dasharray="2 8"/>'),
6:()=>floor(262)+hot('der Kunde','customer',fig({x:70,y:190,hair:'messy',top:D,face:'oh',arms:[A0,[[14,-50],[36,-34],[62,-28]]]}))
 +bak({x:320,y:190,flip:-1,face:'happy',arms:[A0,[[14,-50],[36,-44],[44,-70]]]})
 +at(196,160,1,loaf(D))+L('M180 130q-6 -8 0 -16M198 126q-6 -8 0 -16M216 130q-6 -8 0 -16',2.6)+tab(130,174,132)
 +hot('eine Stunde','one hour',at(200,54,1,clock(1,0,30)))+L('M238 40A42 42 0 0 1 226 88M220 82L225 90L234 85',3)
}],
s03:['#8fd3f4','#6cbfe6',{
1:()=>mount(150,260,190,W,236)+mount(40,180,120,D,236)+floor(236,W)+P('M150 300Q190 270 170 250Q180 240 210 236H226Q206 250 214 262Q230 280 220 300Z',D)
 +hot('der Wald','forest',[[18,250,90],[52,244,76],[346,246,96],[384,252,80]].map(([x,y,h])=>at(x,y,1,pine(h))).join(''))
 +hot('der Rucksack','backpack',marie({x:120,y:212,s:.85,legs:WALK,extra:pack,face:'happy',arms:[A0,[[14,-50],[30,-32],[42,-40]]]}))
 +sofia({x:250,y:212,s:.85,legs:WALK,extra:pack,face:'happy',arms:[A0,[[14,-50],[30,-32],[42,-40]]]})+C(340,44,20,W),
2:()=>floor(262)+hot('die Karte','map',P('M112 134L156 122L200 134L244 122L288 134V196L244 184L200 196L156 184L112 196Z')+L('M156 122V184M200 134V196M244 122V184',2)+L('M126 180Q150 150 176 168T230 150T272 146',3).replace('/>',' stroke-dasharray="7 6"/>')+L('M266 140l12 12M278 140l-12 12',3.4))
 +marie({x:60,y:196,face:'happy',tilt:8,arms:[A0,[[14,-50],[30,-28],[56,-34]]]})+sofia({x:340,y:196,flip:-1,face:'happy',tilt:8,arms:[A0,[[14,-50],[30,-28],[56,-34]]]})
 +tab(100,200,200)+hot('die Wetter-App','weather app',at(200,66,1,R(-26,-44,52,88,K,7)+R(-20,-34,40,66,W,2,1)+C(-2,-14,9,T,2.4)+P('M-14 6Q-14 -4 -3 -3Q4 -12 11 -2Q18 6 10 10H-10Z',W,2.2)+L('M-8 16l-3 8M2 16l-3 8M12 16l-3 8',2.2)))
 +hot('die Schuhe','shoes',P('M150 262V242H166L168 250L184 254Q188 262 184 262Z',K,2)+P('M200 262V242H216L218 250L234 254Q238 262 234 262Z',K,2)),
3:()=>mount(-60,240,170,W,190)+mount(180,280,190,W,190)+S('M0 190H400V300H0Z',D)+L('M0 190H400')
 +hot('das Tal','valley',P('M96 190Q200 214 300 190L250 236Q200 250 150 236Z',W)+L('M196 200Q186 216 206 240',3))
 +hot('das Dorf','village',[[168,206],[190,204],[214,208],[204,222]].map(([x,y])=>R(x,y,12,9,W,0,2)+P(`M${x-2} ${y}l8 -8l8 8Z`,K,1)).join('')+L('M184 206V188',3))
 +P('M0 300V240Q90 226 170 262Q200 280 210 300Z')
 +marie({x:44,y:236,s:.85,face:'oh',legs:sit,arms:[A0,[[14,-50],[28,-30],[46,-34]]]})+sofia({x:112,y:250,s:.85,face:'happy',legs:sit,arms:[A0,[[14,-50],[24,-28],[34,-46]]]})
 +hot('der Wanderer','hiker',fig({x:330,y:226,s:.95,flip:-1,hair:'bald',top:K,pants:W,face:'worry',cap:P('M-32 -8Q0 -18 32 -8L20 -12Q18 -30 0 -30Q-18 -30 -20 -12Z',D),arms:[[[-14,-50],[-26,-30],[-30,-10]],UP]})+L('M364 206V300',4)),
4:()=>S('M0 0H400V300H0Z','#4c6f86')+hot('das Gewitter','thunderstorm',P('M20 62Q14 30 52 32Q70 6 108 22Q146 14 150 46Q172 60 150 72H36Q22 72 20 62Z',K,2)+P('M92 72L70 112H88L74 146L112 100H94L108 72Z',T))+rain(20,90,150,9)+rain(10,180,150,9)
 +hot('die Hütte','hut',P('M168 116L284 34L400 116V300H188V116Z')+P('M156 122L284 28L412 122L404 134L284 48L164 134Z',K,2))+S('M190 262H400V300H190Z',T)+L('M190 262H400')
 +hot('der Tee','tea',at(276,184,.8,cup))+tab(236,204,96)
 +marie({x:218,y:226,s:.8,face:'happy',legs:sit,arms:HOLD})+sofia({x:362,y:226,s:.8,flip:-1,face:'happy',legs:sit,arms:HOLD}),
5:()=>S('M0 0H400V300H0Z','#3f5f76')+S('M0 256H400V300H0Z',D)+L('M0 256H400')+at(286,26,1,window_(82,80,K))+rain(300,34,70,6).replaceAll(K,W)
 +hot('die Matratze','mattress',[0,1,2].map(i=>R(8+i*132,214,122,28,W,8)+P(`M${12+i*132} 214Q${14+i*132} 198 ${36+i*132} 200L${44+i*132} 214Z`)).join(''))
 +[[0,'tail',W,'sleep'],[1,'curly',T,'sleep'],[2,'monk',D,'oh']].map(([i,h,c,f])=>G(`translate(${34+i*132} 196) rotate(-84)`,C(0,0,18),FACE[f],HAIR[h])+P(`M${50+i*132} 216Q${54+i*132} 184 ${90+i*132} 190Q${128+i*132} 192 ${128+i*132} 216Z`,c)).join('')
 +z3(62,150).replaceAll(K,W)+hot('das Licht','light',L('M190 0V34',3)+P('M172 58Q172 34 190 34Q208 34 208 58Z',K)+C(190,62,7,W))+hot('neun Uhr','nine o’clock',at(60,60,1,clock(9,0,28))),
6:()=>mount(-30,170,130,D,210)+mount(270,190,150,D,210)+S('M0 210H400V300H0Z',W)+S('M0 210H400V228H0Z',D)+C(60,44,22)
 +hot('der Grat','ridge',P('M-10 300L60 230Q110 196 160 206Q210 190 260 196Q320 184 340 200L420 300Z',W)+L('M80 300L120 236M170 300L176 232M240 300L236 226M310 300L290 224',2.4))
 +marie({x:234,y:148,s:.75,legs:WALK,extra:pack,face:'happy',arms:[A0,POINT]})+sofia({x:134,y:154,s:.75,legs:WALK,extra:pack,face:'worry',arms:[[[-14,-50],[-34,-46],[-46,-58]],[[14,-50],[34,-46],[46,-58]]]})
 +hot('der Adler','eagle',P('M300 60Q318 44 332 58Q346 42 366 56Q346 56 334 70Q320 58 300 60Z',K,2))
}],
s04:['#a6dc8a','#86c766',{
1:()=>S('M0 0H400V300H0Z')+S('M0 0H400V120H0Z',D)+L('M0 120H400')+R(0,114,400,12,K,0,1)
 +hot('der Hund','dog',at(116,90,1,dog()))+L('M190 40l18 -8M194 54h20M190 68l18 8',4)+txt(278,64,30,'WUFF!')
 +hot('der Zettel','note',G('rotate(-4 200 180)',R(170,150,60,72,W,1)+L('M180 166H220M180 178H220M180 190H206',3)+C(200,154,4,T,2))).replace('','')
 +R(146,138,0,0,'none',0,0)+floor(284,T)
 +hot('die Bewohner','residents',fig({x:70,y:220,s:.85,hair:'bob',top:D,face:'worry',arms:[[[-14,-50],[-34,-60],[-16,-82]],[[14,-50],[38,-60],[20,-82]]]})+fig({x:330,y:220,s:.85,flip:-1,hair:'bald',top:K,pants:W,face:'sad',arms:[[[-14,-50],[-34,-60],[-16,-82]],[[14,-50],[38,-60],[20,-82]]]})),
2:()=>floor(262)+S('M0 0H400V40H0Z',D)+L('M0 40H400')+L('M150 12l-8 14M200 10v16M250 12l8 14',4)
 +hot('die Videokonferenz','video call',R(188,120,92,62,K,4)+R(194,126,38,24,W,1,1)+R(236,126,38,24,T,1,1)+R(194,153,38,24,T,1,1)+R(236,153,38,24,W,1,1)+[[213,140],[255,140],[213,167],[255,167]].map(([x,y])=>C(x,y,6,K,1)).join('')+P('M178 182H290L296 190H172Z'))
 +fig({x:112,y:216,hair:'short',top:D,face:'worry',legs:sit,arms:[[[-14,-50],[-6,-22],[40,-24]],[[14,-50],[36,-22],[62,-26]]]})+hot('das Homeoffice','home office',tab(150,190,160)+R(76,230,60,9,K,2,1)+L('M82 238V262M130 238V262',5))
 +hot('das Baby','baby',R(322,206,66,40,W,4)+L('M336 206V246M350 206V246M364 206V246',2.4)+C(330,254,7,K,1)+C(380,254,7,K,1)+C(354,188,17)+FACE.oh.replace(/^/,'<g transform="translate(344 186)">')+'</g>'+L('M354 171q8 -8 2 -12',2.6)),
3:()=>floor(262)+hot('die Tür','door',R(246,46,136,216,K,1)+S('M252 52H376V262H252Z',W)+P('M252 52L222 66V276L252 262Z',D)+C(230,168,4,K,1))
 +hot('die Nachbarin','neighbour (f.)',fig({x:314,y:190,flip:-1,hair:'tail',top:T,face:'yawn',arms:[A0,[[14,-50],[36,-52],[20,-78]]]}))
 +hot('der Rentner','pensioner',fig({x:92,y:190,hair:'bald',glasses:1,top:W,face:'happy',arms:[[[-14,-50],[-6,-20],[34,-18]],[[14,-50],[28,-18],[62,-18]]]}))
 +hot('der Kuchen','cake',P('M118 166V146Q144 134 170 146V166Z')+P('M118 150Q124 160 131 150Q138 162 145 150Q152 160 158 150Q164 160 170 150V144Q144 132 118 144Z',K,2)+C(144,134,6,D)+R(110,166,68,6,K,2,1)),
4:()=>floor(250)+hot('der Park','park',at(54,250,1.5,tree(100))+at(352,250,1.2,tree(110,D)))+R(128,190,70,0,'none',0,0)
 +hot('der Rentner','pensioner',fig({x:150,y:180,hair:'bald',glasses:1,top:W,face:'happy',legs:WALK,arms:[A0,[[14,-50],[30,-34],[50,-30]]]}))
 +hot('die Leine','lead',L('M200 152Q236 180 272 184',4))+at(262,226,1,dog(W,L('M26 -28L42 -20',6,D)))+C(262,48,22,W),
5:()=>floor(236)+S('M150 236L110 300H290L250 236Z',W)+[0,1,2].map(i=>S(`M${166+i*28} 240l-14 52h20l8 -52Z`,K)).join('')
 +hot('die Kreuzung','crossroads',L('M340 236V60',6)+R(324,34,32,76,K,6)+C(340,54,9,'#e5312b',1)+C(340,88,9,W,1))
 +fig({x:78,y:170,hair:'bald',glasses:1,top:W,face:'happy',arms:[A0,[[14,-50],[34,-48],[40,-76]]]})
 +hot('der Hund','dog',G('translate(196 210)',C(0,-54,0,K,0),P('M-20 22Q-30 -18 0 -32Q20 -30 18 22Z'),tube([[12,-10],[16,6],[16,20]],6,W),C(10,-46,16),P('M18 -50Q34 -52 34 -42Q32 -34 18 -36Z'),C(33,-46,3,K,1),C(14,-50,2,K,1),P('M2 -60Q-10 -58 -6 -36Q4 -36 6 -54Z',K,2),L('M-20 18Q-40 20 -42 6',6)))
 +hot('das Kommando','command',bubble(120,18,96,42,0,txt(168,46,22,'Sitz!'))),
6:()=>floor(262)+hot('die Liste','list',R(136,30,128,150,W,2)+C(200,38,5,T)+[62,86,110,134,158].map((y,i)=>L(`M150 ${y}h${i>3?70:[60,78,52,70][i]}`,i>3?2:4)+R(236,y-10,14,14,W,2,2.2)+(i<4?L(`M239 ${y-4}l4 5l8 -12`,3):'')).join(''))
 +fig({x:66,y:190,hair:'bald',glasses:1,top:W,face:'happy'})+hot('die Nachbarn','neighbours',fig({x:316,y:190,flip:-1,hair:'tail',top:T,face:'happy',arms:[A0,[[14,-50],[36,-44],[50,-58]]]})+fig({x:372,y:196,s:.94,flip:-1,hair:'short',top:K,pants:W,face:'happy'}))
 +at(182,240,.9,dog(W))
}],
s05:['#b9a7f5','#9c86e0',{
1:()=>S('M0 0H400V300H0Z','#4b3f86')+S(moon,W).replace('<path','<path transform="translate(330 24)"')+[[40,40],[90,90],[290,60],[250,24]].map(p=>C(p[0],p[1],2.4,W,0)).join('')
 +hot('das Gehirn','brain',P('M150 34Q170 14 192 24Q214 10 232 28Q256 32 252 54Q266 74 246 90Q236 112 212 104Q194 116 178 102Q152 104 150 82Q130 62 150 34Z',W)+L('M200 24Q192 44 202 58Q192 78 200 106M150 60Q168 52 176 64M168 34Q176 42 170 50M252 54Q236 50 230 62M224 36Q218 46 226 52M160 84Q172 78 180 86M244 88Q232 78 220 86',2.6))+C(170,132,6)+C(158,150,4)
 +hot('das Bett','bed',R(40,176,12,100,K,2)+R(352,206,12,70,K,2)+R(50,226,304,30,W,4)+P('M56 226Q54 196 84 198H124Q136 200 134 226Z'))
 +G('translate(112 190) rotate(-80)',C(0,0,20),FACE.sleep,HAIR.short)+P('M134 228Q140 188 190 192Q300 186 352 214V240H134Z',D),
2:()=>floor(262)+hot('das Schlaflabor','sleep laboratory',R(16,216,214,24,W,4)+L('M26 240V262M220 240V262',6)+P('M20 216Q18 192 44 194H74Q86 196 84 216Z'))
 +G('translate(66 184) rotate(-80)',C(0,0,20),FACE.sleep,HAIR.none)+P('M88 218Q94 182 138 186Q210 182 230 206V224H88Z',D)
 +hot('die Elektrode','electrode',L('M50 172Q60 120 150 112M64 164Q76 128 150 122M82 170Q100 140 150 132',2.4)+C(50,174,4,K,1)+C(64,164,4,K,1)+C(82,170,4,K,1))
 +hot('die Messung','measurement',R(150,56,124,92,K,5)+R(158,64,108,76,W,2,1)+L('M160 80q5 -12 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0M160 102h26l5 -14l7 24l6 -10h20l5 -14l7 24l6 -10h18M160 126q14 -10 26 0t26 0t26 0t26 0',2.2)+L('M212 148V160M186 162H240',5))
 +hot('die Forscherin','researcher (f.)',fig({x:330,y:190,flip:-1,coat:1,hair:'bun',glasses:1,face:'happy',arms:[[[-14,-50],[-8,-22],[24,-26]],[[14,-50],[36,-30],[34,-34]]],front:G('translate(34 -28) rotate(-8)',R(-14,-18,28,34,T,2,2.4))})),
3:()=>S('M200 0H400V300H200Z',D)+L('M200 0V300')
 +hot('der Tiefschlaf','deep sleep',L('M20 70q20 -44 40 0t40 0t40 0t40 0',4))+hot('der Traum','dream',P('M226 90Q214 56 248 52Q262 22 298 36Q336 20 350 52Q384 60 370 92Q360 108 336 102H250Q232 108 226 90Z')+at(276,84,.42,bike(D))+P('M328 60l5 10l11 2l-8 8l2 11l-10 -5l-10 5l2 -11l-8 -8l11 -2Z',T,2)+C(262,120,6)+C(252,136,4))
 +[0,200].map(x=>R(x+14,236,172,22,W,4)+P(`M${x+18} 236Q${x+16} 214 ${x+40} 216H${x+60}Q${x+72} 218 ${x+70} 236Z`)+G(`translate(${x+56} 200) rotate(-80)`,C(0,0,19),FACE.sleep,HAIR[x?'curly':'monk'])+P(`M${x+74} 238Q${x+80} 206 ${x+110} 208Q${x+170} 204 ${x+186} 226V244H${x+74}Z`,x?K:T)).join('')
 +hot('der Muskel','muscle',P('M74 176Q66 148 88 144Q104 140 114 146L112 120Q106 104 122 102Q138 102 138 116L138 160Q136 178 116 178Q96 182 74 176Z')+L('M90 146Q104 136 114 148M114 114H128',2.6)),
4:()=>floor(262)+hot('die Müdigkeit','tiredness',fig({x:112,y:216,hair:'messy',top:D,face:'yawn',tilt:22,head:[12,-80],legs:sit,arms:[[[-14,-50],[-4,-22],[40,-24]],[[14,-50],[44,-26],[32,-62]]]}))+at(196,166,.9,cup)+tab(140,190,120)+R(74,230,60,9,K,2,1)+L('M80 238V262M128 238V262',5)
 +hot('die Konzentration','concentration',R(282,40,96,150,W,2)+L('M296 60V172H366',4)+L('M302 78L322 90L340 130L362 162',5)+P('M366 168L350 160L362 150Z',K,1))
 +hot('das Vergessen','forgetting',txt(66,66,40,'?')+txt(166,54,30,'?')+txt(214,96,22,'?')),
5:()=>S('M0 0H200V300H0Z','#4b3f86')+L('M200 0V300')
 +hot('die Nachtarbeit','night work',S(moon,W).replace('<path','<path transform="translate(24 24) scale(.8)"')+fig({x:104,y:200,hair:'bun',top:T,pants:T,face:'worry',arms:[[[-14,-50],[-6,-22],[24,-22]],[[14,-50],[30,-24],[34,-26]]],front:G('translate(32 -26)',R(-14,-18,30,30,W,2,2.4)+L('M-6 -8H8M-6 0H8',2)),extra:R(-12,-46,12,8,W,1,1.8)})+L('M0 274H200',3,W))
 +hot('der Tag','day',C(352,48,22,W)+L('M352 14V6M386 48H394M328 24L322 18M376 24L382 18M376 72L382 78',4))
 +hot('der Vorhang','curtain',P('M222 40H316V170H222Z',W)+P('M222 40H262Q250 110 262 170H222Z',K,2)+P('M316 40H276Q288 110 276 170H316Z',K,2)+L('M214 38H324',6))
 +R(214,240,176,22,W,4)+G('translate(250 206) rotate(-80)',C(0,0,19),FACE.flat,HAIR.bun)+P('M268 242Q274 210 304 212Q370 208 388 230V248H268Z',D),
6:()=>S('M0 0H400V300H0Z','#4b3f86')+S('M0 256H400V300H0Z',D)+L('M0 256H400')+hot('die Uhrzeit','time of day',at(200,60,1.1,clock(10,30,32)))
 +hot('der Bildschirm','screen',at(66,92,1.6,phone(T))+L('M36 60L98 126',7,'#e5312b'))
 +hot('das kühle Zimmer','cool room',R(300,34,74,86,K,1)+S(moon,W).replace('<path','<path transform="translate(320 48) scale(.8)"')+P('M300 34L278 46V132L300 120Z'))
 +R(70,176,12,96,K,2)+R(80,222,270,28,W,4)+P('M86 222Q84 196 112 198H142Q156 200 154 222Z')+G('translate(130 186) rotate(-80)',C(0,0,20),FACE.sleep,HAIR.tail)+hot('die Decke','blanket',P('M154 224Q160 186 210 190Q300 184 350 210V236H154Z',T))+z3(176,166).replaceAll(K,W)
}]});
