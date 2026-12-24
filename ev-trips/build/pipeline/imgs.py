import json,time,urllib.parse,urllib.request,urllib.error,os,re,html
from wikilib import get,A,UA
P=json.load(open('wiki.json')); F=json.load(open('files.json')) if os.path.exists('files.json') else {}
want=json.load(open('need.json'))
if os.path.exists('more.txt'): want+= [l.strip() for l in open('more.txt') if l.strip()]
need=[f for f in want if f not in F]
for i in range(0,len(need),50):
    b=need[i:i+50]
    d=get(A+urllib.parse.urlencode(dict(prop='imageinfo',iiprop='url|size|extmetadata',iiurlwidth=1280,iiextmetadatafilter='Artist|LicenseShortName|LicenseUrl|ImageDescription',titles='|'.join('File:'+x for x in b))))['query']
    m={k['from']:k['to'] for k in d.get('normalized',[])}
    pg={p['title']:p for p in d['pages'].values()}
    for f in b:
        t='File:'+f; ii=(pg.get(m.get(t,t),{}).get('imageinfo') or [None])[0]
        if not ii: F[f]=None; continue
        e=ii.get('extmetadata',{}); g=lambda k:re.sub(r'\s+',' ',html.unescape(re.sub('<[^>]+>','',e.get(k,{}).get('value','')))).strip()
        F[f]=dict(w=ii['width'],h=ii['height'],thumb=ii.get('thumburl'),page=ii['descriptionurl'],by=g('Artist')[:80],lic=g('LicenseShortName'),licurl=g('LicenseUrl'),desc=g('ImageDescription')[:160])
    json.dump(F,open('files.json','w'),ensure_ascii=False); print('info',len(F),flush=True); time.sleep(4)
import sys
for f in want:
    x=F.get(f); 
    if not x: print('none',f); continue
    p='photos/'+re.sub(r'[^A-Za-z0-9]+','_',f)[:80]+'.img'
    if os.path.exists(p): continue
    for k in range(6):
        try:
            r=urllib.request.urlopen(urllib.request.Request(x['thumb'],headers={'User-Agent':UA}),timeout=60).read(); open(p,'wb').write(r); break
        except urllib.error.HTTPError as e:
            w=int(e.headers.get('retry-after') or 20); print(e.code,'wait',w,f,flush=True); time.sleep(w+5)
    time.sleep(5)
print('ALL DONE',len(os.listdir('photos')))
