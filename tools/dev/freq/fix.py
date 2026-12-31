import json,re
r=json.load(open('/tmp/fr/rank.json'));h=json.load(open('/tmp/fr/have.json'))
drop={w for w in open('/tmp/fr/drop.txt').read().split() if not w.endswith('?')}
skip=set('scheißen lüge_ ehren tu klappen_ king ausschuß exzellenz russ träge wade kate police nobel uno preuße shirt club_ hold admiral doll cup wochenend stärkere spätere längere kleinere jüngere frühere schlimmste letzter verwinden abscheiden aufwinden läng breiten horst jura apollo schnauze herrgott karren rippen gebühren kulisse_ massaker killen vergewaltigen vergewaltigung kommunist kommunistisch nonne prophet predigen pater gunst knabe orgasmus lutschen pennen koksen heroin kokain killen erschießen_ ermorden foltern hinrichten genosse häuptling indianer rasse admiral jude sklave prostituierte föderation apokalypse pr nato zdf mafia bmw kapelle nichte_ iris fies_ euer hall ehren wunder_ knacken not_ pissen mind basis_ abordnen vorsetzen pesen besorgen_ staunen_ beide_ reif_ zweier wochenend spitzname_ drohne_ nobel speed boxer monster_ gutschein_ seifen sahnen gummi kanten hocken_ garen langen vermissen_ kokain porno geilen wüten_ schwächen_ visier hauptquartier invasion patron messer_ hauptsächlich_ bescheißen versauen besaufen funk_ sultan heilig_'.split())
V=json.load(open('/tmp/fr/node_modules/german-verbs-dict/dist/verbs.json'))
pp={}
for k,v in V.items():
    for p in v.get('PA2',[]) if isinstance(v.get('PA2'),list) else [v.get('PA2')]:
        if p:pp.setdefault(p,k)
    if v.get('PA1'):pp.setdefault(v['PA1'],k)
W=dict((x[0],x[1]) for x in r)
sup=lambda w:next((b for b in [re.sub('(e?ste|e?r)$','',w)] if len(b)>3 and b!=w and (b in W or b.replace('ö','o').replace('ä','a').replace('ü','u') in W)),None)
out={}
keep=set('geboren verheiratet verboten geschlossen bekannt bedeutend anwesend verwandt verrückt berühmt'.split())
for k,v,n in r:
    t=k
    if 'ß' in k and k.replace('ß','ss') in W and k not in('spaß','groß','straße','weiß','maß','fuß'):t=k.replace('ß','ss')
    elif k in pp and k not in keep and k not in h:t=pp[k]
    elif re.search('(ste)$',k) and not n and k not in h and sup(k):t=sup(k)
    if 'ss' in t:
        for i in range(len(t)-1):
            if t[i:i+2]=='ss' and (t[:i]+'ß'+t[i+2:] in h or t in ('schiessen','schmeissen','reissen','beissen','stossen','giessen','bloss','süss','grüssen','ausschliesslich','fliessen','strauss')):t=t[:i]+'ß'+t[i+2:];break
    if t in drop or t in skip:continue
    out.setdefault(t,[0,n]);out[t][0]+=v;out[t][1]=out[t][1] and n
white=set(open('/tmp/fr/white.txt').read().split());names=set('deutschland_ you karl marie werner heinrich wilhelm penny wolfgang jonas lena rex viktor tobias rosa gregor sofia emil helene bernd carla albrecht popcorn per s'.split())
out={k:v for k,v in out.items() if k not in names and (not v[1] or k in h or k in white)}
L=sorted(((k,*v) for k,v in out.items()),key=lambda x:-x[1])
json.dump(L,open('/tmp/fr/L2.json','w'),ensure_ascii=False)

top=[k for k,v,n in L[:5000]];deck=set(json.load(open('/tmp/fr/deck.json')))
print('top5000 in stories',sum(k in h for k in top),'plus practice words',sum(k in h or k in deck for k in top))
for a in range(0,5000,1000):print(a,sum(k in h for k in top[a:a+1000]))
m=[k for k in top if k not in h];print(len(m));open('/tmp/fr/miss.txt','w').write(' '.join(m))
