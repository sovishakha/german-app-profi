import json
r=json.load(open('/tmp/fr/rank.json'));h=json.load(open('/tmp/fr/have.json'))
g=lambda k,o:[x for i,x in enumerate(r[:9000]) if (x[0] in h)==k]
print('HAVE top5000 raw',sum(x[0] in h for x in r[:5000]))
nod=[x[0] for x in r[:7500] if x[2] and x[0] not in h];di=[x[0] for x in r[:7500] if not x[2] and x[0] not in h]
print(len(nod),len(di)); print(' '.join(di[:1500]))
