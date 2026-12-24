import json,urllib.request,urllib.parse,time
T="""Shivanasamudra Falls|Talakadu|Talakad|Somanathapura|Chennakeshava Temple, Somanathapura|Mekedatu|Sathanur|Vaidyeshvara Temple, Talakad|Srikalahasti|Srikalahasteeswara temple|Venkateswara Temple, Tirumala|Kanipakam|Varasidhi Vinayaka Swamy Temple|Chandragiri Fort|Kapila Theertham|Talakona|Padmavathi Temple, Tiruchanur|Padmavathi Temple|Avani, Kolar district|Avani, Kolar|Kurudumale|Kolaramma temple, Kolar|Kolaramma Temple|Kotilingeshwara Temple|Gandikota|Gandikota Fort|Belum Caves|Tadipatri|Bugga Ramalingeswara Swamy temple|Bugga Ramalingeswara Temple|Chintala Venkataramana Temple|Thimmamma Marrimanu|Kadiri Lakshmi Narasimha Temple|Kadiri|Kodandarama Temple, Vontimitta|Horsley Hills|Agumbe|Sringeri|Vidyashankara Temple|Sringeri Sharada Peetham|Kundadri|Kavaledurga Fort|Kavaledurga|Sakrebailu Elephant Camp|Sakrebyle Elephant Camp|Tyavarekoppa|Tyavarekoppa Lion and Tiger Safari|Amrutesvara Temple, Amruthapura|Amruthapura|Onake Abbi Falls|Kuppalli|Mandagadde Bird Sanctuary|Bhadra Dam|Shore Temple|Pancha Rathas|Descent of the Ganges (Mahabalipuram)|Krishna's Butterball|Tiger Cave, Mahabalipuram|Kailasanathar Temple, Kanchipuram|Ekambareswarar Temple, Kanchipuram|Ekambareswarar Temple (Kanchipuram)|Varadharaja Perumal Temple, Kanchipuram|Vaikunta Perumal Temple, Kanchipuram|Vellore Fort|Sripuram|Sripuram Golden Temple|Golden Temple, Sripuram|Madras Crocodile Bank Trust|DakshinaChitra|Dakshinachitra|Yelagiri|Sadras|Udupi Sri Krishna Matha|Malpe|St. Mary's Islands|St Mary's Islands|Kaup, Karnataka|Kapu, Karnataka|Karkala|Gommateshwara statue, Karkala|Chaturmukha Basadi|Saavira Kambada Basadi|Moodabidri|Varanga|Varanga Jain temple|Manjarabad Fort|Hasta Shilpa Heritage Village|Manipal|Mangaladevi Temple|Panambur Beach|Dharmasthala|Badami cave temples|Agastya Lake|Bhutanatha group of temples, Badami|Pattadakal|Aihole|Durga temple, Aihole|Mahakuta group of temples|Banashankari Temple|Banashankari Amma Temple|Kudalasangama|Ilkal|Tungabhadra Dam|Kuknur|Mahadeva Temple (Itagi)|Kodaikanal|Kodaikanal Lake|Pillar Rocks, Kodaikanal|Coaker's Walk|Bryant Park, Kodaikanal|Berijam Lake|Guna Caves|Bear Shola Falls|Silver Cascade Falls|Poombarai|Mannavanur|Kurinji Andavar Murugan temple|Dindigul Fort|Brihadisvara Temple, Thanjavur|Thanjavur Maratha Palace|Thanjavur Palace|Saraswathi Mahal Library|Airavatesvara Temple|Gangaikonda Cholapuram|Brihadisvara Temple, Gangaikonda Cholapuram|Kallanai Dam|Ranganathaswamy Temple, Srirangam|Tiruchirappalli Rock Fort|Thirumayam Fort|Karaikudi|Chettinad Palace|Kanadukathan|Kanadukathan Palace|Athangudi|Athangudi tiles|Pillaiyarpatti|Pillayarpatti Pillaiyar Temple|Karpaka Vinayakar Temple|Sittanavasal Cave|Chettinad|Charminar|Golconda Fort|Golconda|Qutb Shahi tombs|Chowmahalla Palace|Salar Jung Museum|Ramoji Film City|Statue of Equality (Ramanuja)|Alampur Navabrahma Temples|Konda Reddy Fort|Orvakal Rock Garden|Yaganti|Pillalamarri, Mahabubnagar|Pillalamarri|Gooty Fort|Penna Ahobilam|Belur, Karnataka|Lepakshi|Hussain Sagar|Tirumala|Tirupati|Mylavaram Reservoir|Yaganti temple|Peddapasupula|Kailasagiri|Talakaveri|Mekedatu Dam""".split('|')
import urllib.error
def get(u):
    for i in range(9):
        try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'ev-trips-site-builder/1.0 (static travel page; generic client)'}),timeout=30))
        except urllib.error.HTTPError as e:
            w=int(e.headers.get('retry-after') or 30); print(e.code,'wait',w,flush=True); time.sleep(w+3)
out={}
for i in range(0,len(T),45):
    q=urllib.parse.urlencode(dict(action='query',format='json',redirects=1,prop='coordinates|pageimages|description',piprop='original|name',titles='|'.join(T[i:i+45]),colimit=50,pilimit=50))
    d=get('https://en.wikipedia.org/w/api.php?'+q); Q=d['query']
    m={x['from']:x['to'] for x in Q.get('redirects',[])+Q.get('normalized',[])}
    P={p['title']:p for p in Q['pages'].values()}
    for t in T[i:i+45]:
        a=t
        for _ in range(3): a=m.get(a,a)
        p=P.get(a); 
        if not p or 'missing' in p: print('MISSING',t); continue
        c=(p.get('coordinates') or [{}])[0]; print(t,'->',a if a!=t else '=',c.get('lat') and round(c['lat'],4),c.get('lon') and round(c['lon'],4),p.get('pageimage'))
        out[t]=dict(title=a,lat=c.get('lat'),lon=c.get('lon'),img=p.get('pageimage'))
    time.sleep(6)
json.dump(out,open('/tmp/claude-0/s/531535771305/scratchpad/newwiki.json','w'))
