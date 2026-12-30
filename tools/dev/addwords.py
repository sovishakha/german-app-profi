import re,glob
heads=set()
for f in glob.glob('gloss/*.txt'):
    if re.search(r'(verbs|forms|examples)',f):continue
    for l in open(f):
        if '=' in l:heads.add(l.split('=',1)[1].split('|')[0].strip())
b=lambda h:re.sub(r'^(sich|der|die|das) ','',re.sub(r' (auf|für|an|um|mit|von)$','',h.split(',')[0]))
H={b(h):h for h in heads};voc=set()
for f in('B1','B2','C1'):
    for l in open(f'vocab/{f}.txt'):voc.add(b(l.split(' | ')[0]))
cur=None;out={'B1':[],'B2':[],'C1':[]}
for l in open('/tmp/w.txt').read().strip().split('\n'):
    if l in out:cur=l;continue
    h=l.split(' | ')[0]
    if b(h) in voc or b(h) in H: print('SKIP',h);continue
    out[cur].append(l)
for c in out:
    if out[c]:
        p=f'vocab/{c}.txt';s=open(p).read().rstrip('\n');open(p,'w').write(s+'\n'+'\n'.join(out[c])+'\n')
print({c:len(v) for c,v in out.items()})
