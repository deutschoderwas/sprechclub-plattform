# Fuegt ein neues Sprechkarten-Thema (json) in sprechkarten-themen.js ein und haengt es in eine Bibliotheks-Gruppe.
import json,sys,re
datei, gruppe = sys.argv[1], sys.argv[2]
d=json.load(open(datei,encoding='utf-8'))
tid=d['thema']['id']
h='freie-sprechstunde-sprechkarten.html'; t0=open(h,encoding='utf-8').read()
if not re.search(r"\['%s',"%gruppe, t0): sys.exit('gruppe fehlt: '+gruppe)
p='sprechkarten-themen.js'; s=open(p,encoding='utf-8').read()
if '"id": "%s"'%tid in s: sys.exit('schon drin: '+tid)
def ins(s, marker, text):
    i=s.index(marker)+len(marker); return s[:i]+text+s[i:]
s=ins(s,'"themen": [\n', json.dumps(d['thema'],ensure_ascii=False,indent=0)+',\n')
s=ins(s,'"karten": {\n', json.dumps(tid)+': '+json.dumps(d['karten'],ensure_ascii=False,indent=0)+',\n')
g=json.dumps(d['glossar'],ensure_ascii=False,indent=0).strip()[1:-1].strip()
s=ins(s,'"glossar": {\n', g+',\n')
open(p,'w',encoding='utf-8').write(s)
h='freie-sprechstunde-sprechkarten.html'; t=open(h,encoding='utf-8').read()
m=re.search(r"\['%s',\s*'[^']*',\s*\[[^\]]*"%gruppe, t)
if not m: sys.exit('gruppe fehlt')
t=t[:m.end()]+",'%s'"%tid+t[m.end():]   # ans Ende der Gruppe
open(h,'w',encoding='utf-8').write(t)
print('eingebaut',tid,'in',gruppe)
