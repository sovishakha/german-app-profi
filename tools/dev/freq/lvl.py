import re,sys
T={l:set(re.findall(r'[a-zäöüß]+',open(l+'.lst').read().lower())) for l in('A1','A2','B1','B2')}
miss=re.sub(r'\d','',open('miss.txt').read()).split()
def f(w):
    c={w,w.replace('ss','ß')}
    if w.endswith('n'):c|={w[:-1]}
    return c|{w+'e',w+'er',w+'en'} if len(w)>4 and False else c
R={'A1':[],'A2':[],'B1':[],'B2':[],'oben':[]}
for w in miss:
    for l in('A1','A2','B1','B2'):
        if f(w)&T[l]:R[l].append(w);break
    else:R['oben'].append(w)
if __name__=='__main__':
    print(len(miss),{k:len(v) for k,v in R.items()});print('B2:',' '.join(R['B2']));print('>:',' '.join(R['oben']))
