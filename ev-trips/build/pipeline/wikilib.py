import json,time,urllib.request,urllib.error
UA='ev-trips-site-builder/1.0 (static travel page; generic client)'
def get(u):
    for i in range(8):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':UA}),timeout=30))
        except urllib.error.HTTPError as e:
            w=int(e.headers.get('retry-after') or 30); print(e.code,'wait',w,flush=True); time.sleep(min(w,90)+3)
    raise SystemExit('gave up')
A='https://en.wikipedia.org/w/api.php?format=json&action=query&'
