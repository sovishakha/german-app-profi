import json,re,collections,math
from wordfreq import get_frequency_dict,word_frequency
N='/tmp/fr/node_modules/'
def ld(p):return json.load(open(N+p))
L=collections.defaultdict(set) # form -> {(lemma,pos)}
FUN=set()
for k,v in ld('german-words-dict/dist/words.json').items():
    L[k.lower()].add((k,'n'))
    for c in v.values():
        if isinstance(c,dict):
            for f in c.values(): L[f.lower()].add((k,'n'))
def leaves(o):
    if isinstance(o,str): yield o
    elif isinstance(o,list): yield ('#',o)
    elif isinstance(o,dict):
        for x in o.values(): yield from leaves(x)
for k,v in ld('german-verbs-dict/dist/verbs.json').items():
    L[k].add((k,'v'))
    for a,x in v.items():
        if a in('hasPrefix','INF','aux','AUX'):continue
        for f in leaves(x):
            if isinstance(f,tuple):
                if a in('PA2',):
                    for g in f[1]:L[g.lower()].add((k,'v'))
                elif len(f[1])==1:L[f[1][0].lower()].add((k,'v'))
                elif len(f[1])==2:L[(f[1][1]+f[1][0]).lower()].add((k,'v'))
            else:L[f.lower()].add((k,'v'))
for k,v in ld('german-adjectives-dict/dist/adjectives.json').items():
    L[k.lower()].add((k.lower(),'a'))
    for f in leaves(v):
        if isinstance(f,str):L[f.lower()].add((k.lower(),'a'))
json.dump({k:sorted(v) for k,v in L.items()},open('/tmp/fr/L.json','w'))
sub={};
for l in open('/tmp/fr/de.txt'):
    w,c=l.split();sub[w]=int(c)
T=sum(sub.values())
wf=get_frequency_dict('de',wordlist='large')
F={}
for w in set(sub)|{w for w,f in wf.items() if f>1e-6}:
    if not re.fullmatch(r"[a-zäöüß]+",w):continue
    a=sub.get(w,0.3*min(sub.values()))/T;b=wf.get(w,0) or wf.get(w.replace('ß','ss'),1e-8)
    F[w]=.5*a+.5*b if 0 else math.sqrt(a*b)
json.dump(F,open('/tmp/fr/F.json','w'))
print(len(F),len(L))
print([w for w in sorted(F,key=F.get,reverse=True)[:6000] if w not in L][:500])
