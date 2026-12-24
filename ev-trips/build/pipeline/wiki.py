import json,time,urllib.request,urllib.parse,urllib.error,sys,os
UA='ev-trips-site-builder/1.0 (static travel page; generic client)'
T="""Ramanagara|Channapatna toys|Channapatna|Ranganathaswamy Temple, Srirangapatna|Ranganathittu Bird Sanctuary|Mysore Palace|Chamundi Hills|Chamundeshwari Temple|Brindavan Gardens|Chennakeshava Temple, Somanathapura|St. Philomena's Cathedral, Mysore|Nandi Hills, India|Bhoga Nandeeshwara Temple|Veerabhadra Temple, Lepakshi|Lepakshi|Skandagiri|Penukonda|Shravanabelagola|Gommateshwara statue|Hoysaleswara Temple|Chennakeshava Temple, Belur|Mullayanagiri|Hebbe Falls|Kemmannugundi|Shettihalli Rosary Church|Baba Budangiri|Namdroling Monastery|Dubare|Abbey Falls|Madikeri Fort|Madikeri|Talakaveri|Nagarhole National Park|Bandipur National Park|Himavad Gopalaswamy Betta|Srikanteshwara Temple, Nanjangud|Edakkal caves|Banasura Sagar Dam|Pookode Lake|Chembra Peak|Soochipara Falls|Wayanad Wildlife Sanctuary|Mudumalai National Park|Pykara|Ooty Lake|Doddabetta|Government Botanical Gardens, Udagamandalam|Nilgiri Mountain Railway|Sim's Park|Coonoor|Ooty|Krishnagiri Fort|Arunachalesvara Temple|Gingee Fort|Auroville|Matrimandir|Promenade Beach|Arikamedu|White Town, Puducherry|Chitradurga Fort|Vanivilasa Sagara|Tungabhadra Dam|Virupaksha Temple, Hampi|Vitthala Temple, Hampi|Hampi|Anegundi|Daroji Sloth Bear Sanctuary|Magod Falls|Yana, India|Mirjan Fort|Om Beach|Gokarna, Karnataka|Mahabaleshwar Temple, Gokarna|Murdeshwara|Murudeshwar|Jog Falls|Unchalli Falls|Chandramouleshwara Temple, Hubli|Dudhsagar Falls|Mahadev Temple, Tambdi Surla|Basilica of Bom Jesus|Fontainhas, Goa|Fort Aguada|Palolem Beach|Chapora Fort|Dandeli|Hogenakkal Falls|Chinnar Wildlife Sanctuary|Marayur|Eravikulam National Park|Mattupetty Dam|Top Station|Munnar|Anamudi|Namakkal Fort|Meenakshi Temple|Meenakshi Temple, Madurai|Thirumalai Nayakkar Mahal|Pamban Bridge|Ramanathaswamy Temple|Dhanushkodi|Dindigul Fort|Nellaiappar Temple|Thanumalayan Temple|Padmanabhapuram Palace|Vivekananda Rock Memorial|Thiruvalluvar Statue|Vattakottai Fort|Kanyakumari|Palakkad Fort|Athirappilly Falls|Fort Kochi|Chinese fishing nets|Alappuzha|Vembanad|Jatayu Earth's Center Nature Park|Varkala|Varkala Beach|Ashtamudi Lake|Marari Beach|Yercaud|Sankagiri Fort|Hoysala Empire|Tata Curvv""".split('|')
def get(u):
    for i in range(8):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':UA}),timeout=30))
        except urllib.error.HTTPError as e:
            w=int(e.headers.get('retry-after') or 30); print(e.code,'wait',w,flush=True); time.sleep(min(w,90)+3)
    raise SystemExit('gave up')
A='https://en.wikipedia.org/w/api.php?format=json&action=query&'
P=json.load(open('wiki.json')) if os.path.exists('wiki.json') else {}
L=[t for t in T if t not in P]
for i in range(0,len(L),40):
    b=L[i:i+40]
    d=get(A+urllib.parse.urlencode(dict(redirects=1,prop='coordinates|pageimages',piprop='name|original',pilimit=50,colimit=50,titles='|'.join(b))))['query']
    m={t:t for t in b}
    for k in d.get('normalized',[])+d.get('redirects',[]):
        for t in m:
            if m[t]==k['from']: m[t]=k['to']
    pg={p['title']:p for p in d['pages'].values()}
    for t in b:
        p=pg.get(m[t],{}); c=(p.get('coordinates') or [{}])[0]
        P[t]=dict(title=m[t],missing='missing' in p or not p,lat=c.get('lat'),lon=c.get('lon'),img=p.get('pageimage'),url=(p.get('original') or {}).get('source'))
    json.dump(P,open('wiki.json','w'),ensure_ascii=False); time.sleep(3)
print('done',len(P)); print('missing',[t for t in P if P[t]['missing']]); print('noimg',[t for t in P if not P[t]['img'] and not P[t]['missing']])
