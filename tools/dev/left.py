# Frequency candidates from vocab/todo.tsv that neither the stories nor the word lists contain yet.
import re,glob
have=set()
b=lambda h:re.sub(r'^(sich|der|die|das) ','',h.split(',')[0]).split(' (')[0].strip().lower()
for f in glob.glob('gloss/*.txt')+glob.glob('vocab/[BC]?.txt'):
    if re.search(r'(verbs|forms|examples)',f):continue
    for l in open(f):
        if ' | ' in l:have.add(b(l.split(' | ')[0]))
        elif '=' in l:
            h=l.split('=',1)[1].split('|')[0];have.add(b(h));have.update(w.lower() for w in h.split())
print(' '.join(w for w in (l.split('\t')[1] for l in open('vocab/todo.tsv') if l.count('\t')>2) if w.lower() not in have))
