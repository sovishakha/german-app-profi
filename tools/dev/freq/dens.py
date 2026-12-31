import json,re
from lvl import R
hi=set(R['oben']+R['B2']);lo=set(R['A1']+R['A2']+R['B1'])
L=json.load(open('L.json')) if 0 else None
def heads(id):
    d=json.load(open(f'/home/user/app/site/stories/{id}.json'));o=set()
    for w in d['words']:
        h=re.sub(r'^(sich|der|die|das|jemandem|etwas) ','',w[0].split(',')[0]).split(' (')[0].strip().lower();o|={h}
        o|=set(h.split())
    return o
tot=set()
for i in ['n%02d'%i for i in range(1,11)]+['k%d'%i for i in range(21,31)]:
    h=heads(i);a=(h&hi)-tot;b=(h&lo)-tot;tot|=a|b;print(i,len(a),len(b),' '.join(sorted(a)))
print(len(tot&hi),len(tot&lo))
