import json,re,collections,simplemma
L=json.load(open('/tmp/fr/L.json'));F=json.load(open('/tmp/fr/F.json'))
P='/home/user/app/site/stories/'
# own map surface->headword from the gloss files
ids=[i['id'] for i in json.load(open(P+'index.json'))];ks=['k%02d'%i for i in range(1,31)]
def base(h):
    h=h.split(',')[0].split(' (')[0].split(' / ')[0].strip()
    h=re.sub(r'^(sich|der|die|das|etwas|jemanden|jemandem) (?=\S)','',h);return h.lower()
have=collections.defaultdict(set)
for i in ids+ks:
    for h,*_ in json.load(open(P+i+'.json'))['words']:
        b=base(h)
        for x in {b,b.split(' ')[0]} if ' ' in b else {b}: have[x].add(i)
deck=set()
for h,*_ in json.load(open(P+'new.json')):
    b=base(h);deck|=({b,b.split(' ')[0]})
def lem(w):
    m=simplemma.lemmatize(w,lang='de').lower()
    if m in L or m==w: return m
    return m
cand={}
for w in F:
    c={k.lower() for k,_ in L.get(w,[])}
    if not c: c={lem(w)}
    cand[w]=c
wt=collections.Counter()
for w,c in cand.items():
    if len(c)==1: wt[next(iter(c))]+=F[w]
    else:
        m=lem(w)
        if m in c: wt[m]+=F[w]
for _ in range(15):
    n=collections.Counter()
    for w,c in cand.items():
        s=sum(wt[x]+1e-9 for x in c)
        for x in c:n[x]+=F[w]*(wt[x]+1e-9)/s
    wt=n
nod={x for w,c in cand.items() if w not in L for x in c if x not in L}
json.dump([[k,v,k in nod] for k,v in wt.most_common(12000)],open('/tmp/fr/rank.json','w'))
json.dump({k:sorted(v) for k,v in have.items()},open('/tmp/fr/have.json','w'));json.dump(sorted(deck),open('/tmp/fr/deck.json','w'))
if __name__=='__main__':
    r=[k for k,_ in wt.most_common(9000)]
    print(len(have),len(deck));m=[k for k in r[:7500] if k not in have]
    print(len(m));raise SystemExit;print('NOD',' '.join(k for k in m if k in nod));print();print('DICT',' '.join(k for k in m[:] if k not in nod))
