"""Prepara los datos de subtítulos de un video toon.
Uso: python3 prep.py DIR N TEMPO TAIL  (lee DIR/wN.json de creative_transcribe_audio; escribe DIR/dataN.js)
Las sustituciones de pantalla (números en cifras, nombres con su ortografía real) se leen de DIR/repl.json."""
import json, sys, re, unicodedata

def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9ñ ]', '', s)

d, n, tempo, tail = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
words = json.load(open(f'{d}/w{n}.json'))
repl = json.load(open(f'{d}/repl.json')).get(n, [])
repl.sort(key=lambda r: -len(r[0].split()))
out = []
i = 0
while i < len(words):
    done = False
    for src, dst in repl:
        sw = src.split()
        k = len(sw)
        if i + k <= len(words) and [norm(w['text']) for w in words[i:i+k]] == [norm(x) for x in sw]:
            last = words[i+k-1]['text']
            punct = re.sub(r'^.*?([\.,;:…\?!»]*)$', r'\1', last)
            lead = '¿' if words[i]['text'].startswith('¿') else ''
            out.append(dict(raw=' '.join(w['text'] for w in words[i:i+k]), d=lead + dst + punct,
                            s=words[i]['start'], e=words[i+k-1]['end']))
            i += k; done = True; break
    if not done:
        w = words[i]
        out.append(dict(raw=w['text'], d=w['text'], s=w['start'], e=w['end'])); i += 1
for w in out:
    w['s'] = round(w['s'] / tempo, 3); w['e'] = round(w['e'] / tempo, 3)
# trozos
chunks = []; cur = []; ln = 0
for j, w in enumerate(out):
    if cur and (ln + len(w['d']) > 26 or (j > 0 and w['s'] - out[j-1]['e'] > 0.55)):
        chunks.append(cur); cur = []; ln = 0
    cur.append(w); ln += len(w['d']) + 1
    if re.search(r'[\.\?…:!]$', w['d']) or (w['d'].endswith(',') and len(cur) >= 3):
        chunks.append(cur); cur = []; ln = 0
if cur: chunks.append(cur)
C = []
for k, c in enumerate(chunks):
    s = c[0]['s'] - 0.04
    e = chunks[k+1][0]['s'] - 0.04 if k + 1 < len(chunks) else c[-1]['e'] + 0.4
    e = min(e, c[-1]['e'] + 0.5)
    C.append(dict(s=round(s, 3), e=round(e, 3), w=c))
dur = round(out[-1]['e'] + 0.25 + tail, 2)
js = f"const WORDS={json.dumps(out, ensure_ascii=False)};\nconst CHUNKS={json.dumps(C, ensure_ascii=False)};\nconst DUR={dur};const TEMPO={tempo};\n"
open(f'{d}/data{n}.js', 'w').write(js)
print(n, 'palabras', len(out), 'trozos', len(C), 'duración', dur)
