# Ordnet alten Sprechkarten (SK_ALT) vorhandene Bilder zu. Ausgabe JSON: {bereich:{stufe:[pfad|null,...]}}
import os,re,json,subprocess,sys
files={}
for d in ['bilder/wort-ki','bilder/wort','bilder/tabu','bilder/thema','bilder/dialog','bilder/wimmel']:
    for root,_,fs in os.walk(d):
        if '_to_delete' in root: continue
        for f in fs:
            if not re.search(r'\.(jpg|webp|png)$',f) or f.endswith('-s.jpg'): continue
            files.setdefault(re.sub(r'\.(jpg|webp|png)$','',f).lower(), os.path.join(root,f))
def norm(w):
    w=re.sub(r'&([aouAOU])uml;',lambda m:m.group(1)+'e',w).replace('&szlig;','ss')
    w=w.lower().replace('ä','ae').replace('ö','oe').replace('ü','ue').replace('ß','ss')
    w=re.sub(r'^(der|die|das|ein|eine|sich|zum|zur|am|im) ','',w.strip())
    return re.sub(r'[^a-z0-9 -]','',w).strip().replace(' ','-')
K=json.loads(subprocess.run(['node','-e',"global.window={};require('./sprechkarten-alt-daten.js');console.log(JSON.stringify(window.SK_ALT.karten))"],capture_output=True,text=True).stdout)
res={}
for b,lv in K.items():
    res[b]={}
    for l,cards in lv.items():
        out=[]
        for c in cards:
            ws=[norm(x) for x in re.split(r'\s*(?:&middot;|·)\s*',c[1] if len(c)>1 else '') if x.strip()]
            m=None
            for w in ws:
                if w in files: m=files[w]; break
            out.append({'frage':c[0],'woerter':c[1] if len(c)>1 else '','bild':m})
        res[b][l]=out
json.dump(res,open('_werkzeug/bild-zuordnung.json','w',encoding='utf-8'),ensure_ascii=False,indent=0)
t=sum(len(x) for v in res.values() for x in v.values()); h=sum(1 for v in res.values() for x in v.values() for y in x if y['bild'])
print('Karten',t,'mit Bild',h)
