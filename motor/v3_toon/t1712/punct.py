import json,sys,re,unicodedata
def norm(s):
    s=unicodedata.normalize('NFD',s.lower());s=''.join(c for c in s if unicodedata.category(c)!='Mn');return re.sub(r'[^a-z0-9ñ]','',s)
for n in sys.argv[1:]:
    toks=[t for t in open(f'g{n}.txt').read().replace('...','… ').split() if norm(t)]
    w=json.load(open(f'w{n}.json'));j=0
    for x in w:
        while j<len(toks) and norm(toks[j])!=norm(x['text']): j+=1
        if j<len(toks): x['text']=toks[j].replace('"','');j+=1
    json.dump(w,open(f'w{n}.json','w'),ensure_ascii=False)
    print(n,' '.join(x['text'] for x in w))
