"""Writes ../data.js, ../terrain.png and ../maps/*.kml|gpx from routes.json, the charger export and content.py."""
import json, math, os, re, sys, html, io, urllib.request
import numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from content import T, ALIAS
from finds import F as FINDS, ON, OWN, FIX
from chargers_extra import L as EXTRA
from prices import price, number, station, BANNER, NET
money = lambda c: f'about ₹{c[11]:g} per kWh, ' if c[11] else ''
W = os.environ.get('EV_WORK', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'work'))   # routes.json, ocm.json, wiki.json (see README.md)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
R = json.load(open(f'{W}/routes.json')); OCM = json.load(open(f'{W}/ocm.json')); WIKI = json.load(open(f'{W}/wiki.json')); DET = json.load(open(f'{W}/detours.json')); SP = json.load(open(f'{W}/statiq_price.json'))
OPS = {3780:'ChargeMOD',3875:'GO EC',3539:'Zeon',3436:'Tata Power',3779:'Statiq',3818:'ChargeZone',3817:'Jio-bp pulse',3777:'Relux',3778:'Shell Recharge',3821:'EESL / ANERT',3850:'Bolt.Earth',3972:'Mahindra Charge_iN',3849:'Wheels Drive',3858:'Adani TotalEnergies',3860:'Joulepoint',3851:'Rebolt',3363:'Midgard',3838:'Vijaya Power',3848:'Renoch',3929:'Hydra Charging'}
POS = {'Om Beach':(14.5489,74.3233),'Namakkal Fort':(11.2224,78.1654),'Chandramouleshwara Temple, Hubli':(15.3769,75.1164),'Mirjan Fort':(14.4893,74.4176),'Channapatna toys':(12.6518,77.2067),'Dindigul Fort':(10.3619,77.9644),'Top Station':(10.1234,77.2451),'Shettihalli Rosary Church':(12.8696,76.0181),'Vattakottai Fort':(8.1258,77.5649),'White Town, Puducherry':(11.9312,79.8330),'Magod Falls':(14.8497,74.7517),'Fontainhas, Goa':(15.4954,73.8313),'Jog Falls':(14.2282,74.8116),'Palolem Beach':(15.0083,74.0251),'Chitradurga Fort':(14.2160,76.3989),'Sankagiri Fort':(11.4797,77.8642),'Nilgiri Mountain Railway':(11.4053,76.6961),'Eravikulam National Park':(10.0784,77.0629),'Promenade Beach':(11.9299,79.8350),
 'Kolaramma Temple':(13.1384,78.1394),'Kurudumale':(13.2099,78.3698),'Kanipakam':(13.2771,79.0353),'Chandragiri Fort':(13.5829,79.3051),'Kadiri':(14.1097,78.1552),'Talakadu':(12.2000,77.0280),'Shivanasamudra Falls':(12.2879,77.1850),'Bhadra Dam':(13.7000,75.6400),'Sakrebailu Elephant Camp':(13.8408,75.5135),'Kavaledurga Fort':(13.7189,75.1218),'Agumbe':(13.4965,75.0808),'Sringeri':(13.4161,75.2515),
 'Manjarabad Fort':(12.9163,75.7580),'Panambur Beach':(12.9370,74.8040),'Udupi Sri Krishna Matha':(13.3409,74.7520),'Manipal':(13.3430,74.7898),'Mahadeva Temple (Itagi)':(15.4445,75.9675),'Silver Cascade Falls':(10.2420,77.5107),'Coaker\'s Walk':(10.2324,77.4936),'Pillar Rocks, Kodaikanal':(10.2103,77.4653),'Kallanai Dam':(10.8322,78.8190),'Thanjavur Maratha Palace':(10.7918,79.1366),'Airavatesvara Temple':(10.9484,79.3566),
 'Sittanavasal Cave':(10.4544,78.7247),'Thirumayam Fort':(10.2476,78.7510),'Kanadukathan Palace':(10.1744,78.7813),'Gooty Fort':(15.1149,77.6422),'Konda Reddy Fort':(15.8337,78.0486),'Pillalamarri':(16.7751,78.0131)}
POS.update({   # the thirteen trips of December 2026
 'Mallikarjunar Temple, Dharmapuri':(12.1429, 78.1664), 'Theerthamalai':(12.0944, 78.6007), 'Hogenakkal Falls':(12.1197, 77.7775), 'Rayakottai':(12.5167, 78.033), 'Yercaud':(11.7837, 78.21), 'Yercaud Ladys Seat':(11.7707, 78.1985), 'Yercaud Pagoda Point':(11.7663, 78.239), 'Ardhanareeswarar temple, Tiruchengode':(11.3726, 77.8979), 'Kolli Hills':(11.27, 78.3), 'Kolli Arapaleeswarar Temple':(11.2647, 78.3899), 'Kolli Masila Aruvi':(11.3025, 78.3939), 'Lakshmi Devi Temple, Doddagaddavalli':(13.0963, 76.0038), 'Sakleshpur Abbe Gundi':(13.0109, 75.6705), 'Sakleshpur Betta Byraveshwara':(12.9847, 75.6372), 'Kabini safari gate':(12.0137, 76.2567),'Kabini River':(11.9736, 76.3528), 'Biligiriranga Hills':(11.9997, 77.1386), 'BRT K Gudi':(11.9041, 77.1215), 'BRT Dodda Sampige':(12.0312, 77.2467), 'Gaurishvara Temple, Yelandur':(12.047, 77.0298), 'Male Mahadeshwara Hills':(12.0314, 77.5938), 'Sigandur Bridge':(14.09, 74.89), 'Kali Tiger Reserve':(15.0841, 74.5242), 'Dandeli Wildlife Sanctuary':(15.17, 74.65), 'Dandeli':(15.2565, 74.619), 'Periyar National Park':(9.579, 77.178), 'Suruli Falls':(9.6644, 77.3033), 'Kumily Chellarkovil':(9.6735, 77.1879), 'Ramakkalmedu':(9.8094, 77.237), 'Anaimalai Masani Amman':(10.5759, 76.9349), 'Anaimalai Tiger Reserve':(10.47, 76.845), 'Valparai Monkey Falls':(10.4577, 76.9688), 'Valparai Loams View':(10.4494, 76.984), 'Sholayar Dam':(10.3006, 76.8806), 'Malik-E-Maidan':(16.8318, 75.7089), 'Basavana Bagevadi':(16.5729, 75.9761), 'Fort Dansborg':(11.0246, 79.8557), 'Kudremukh':(13.129, 75.268), 'Kudremukh National Park':(13.249, 75.156), 'Kalasa, Karnataka':(13.2323, 75.3633), 'Horanadu':(13.275, 75.3439), 'Charmadi Ghat':(13.095, 75.4848), 'Ballalarayana Durga Fort':(13.1323, 75.4148)})
TOWNS = {'Bidadi':(12.797,77.387),'Channapatna':(12.651,77.206),'Mandya':(12.524,76.897),'Mysuru':(12.3052,76.6552),'Hunsur':(12.306,76.290),'Kushalnagar':(12.457,75.962),'Madikeri':(12.4244,75.7382),'Nanjangud':(12.118,76.683),'Gundlupet':(11.808,76.690),'Gudalur':(11.503,76.495),'Ooty':(11.4102,76.695),'Sulthan Bathery':(11.6656,76.2627),'Kalpetta':(11.6103,76.083),'Devanahalli':(13.247,77.712),'Chikkaballapur':(13.435,77.727),'Bagepalli':(13.784,77.796),'Lepakshi':(13.8036,77.6096),
 'Nelamangala':(13.098,77.392),'Kunigal':(13.023,77.025),'Yediyur':(12.985,76.865),'Channarayapatna':(12.905,76.390),'Hassan':(13.005,76.100),'Belur':(13.1629,75.860),'Chikkamagaluru':(13.3161,75.772),'Hosur':(12.735,77.830),'Krishnagiri':(12.527,78.215),'Uthangarai':(12.266,78.535),'Tiruvannamalai':(12.231,79.067),'Gingee':(12.252,79.417),'Tindivanam':(12.236,79.650),'Puducherry':(11.934,79.8306),
 'Tumakuru':(13.341,77.101),'Sira':(13.742,76.905),'Hiriyur':(13.944,76.617),'Chitradurga':(14.226,76.400),'Hosapete':(15.269,76.387),'Hampi':(15.335,76.460),'Davanagere':(14.464,75.922),'Ranebennur':(14.623,75.629),'Haveri':(14.795,75.400),'Hubballi':(15.349,75.124),'Dharwad':(15.459,75.008),'Yellapur':(14.965,74.712),'Gokarna':(14.543,74.319),'Ramnagar':(15.437,74.494),'Mollem':(15.375,74.228),'Ponda':(15.403,74.015),'Panaji':(15.498,73.830),
 'Dharmapuri':(12.125,78.157),'Omalur':(11.742,78.045),'Salem':(11.664,78.146),'Sankagiri':(11.474,77.868),'Erode':(11.341,77.717),'Perundurai':(11.276,77.583),'Avinashi':(11.193,77.268),'Coimbatore':(11.017,76.970),'Udumalpet':(10.585,77.247),'Marayur':(10.276,77.161),'Munnar':(10.0889,77.0595),'Palakkad':(10.776,76.654),'Thrissur':(10.527,76.214),'Angamaly':(10.196,76.386),'Kochi':(9.985,76.300),'Alappuzha':(9.498,76.339),'Kayamkulam':(9.173,76.501),'Kollam':(8.891,76.603),'Varkala':(8.733,76.711),
 'Namakkal':(11.221,78.167),'Karur':(10.960,78.077),'Dindigul':(10.367,77.980),'Madurai':(9.925,78.120),'Paramakudi':(9.547,78.590),'Ramanathapuram':(9.364,78.840),'Rameswaram':(9.288,79.317),'Virudhunagar':(9.568,77.962),'Kovilpatti':(9.174,77.869),'Tirunelveli':(8.713,77.757),'Nagercoil':(8.183,77.412),'Kanyakumari':(8.080,77.550),
 'Kanakapura':(12.546,77.420),'Malavalli':(12.386,77.054),'Hoskote':(13.071,77.798),'Kolar':(13.137,78.129),'Mulbagal':(13.164,78.394),'Palamaner':(13.200,78.747),'Chittoor':(13.217,79.100),'Tirupati':(13.628,79.419),'Kadiri':(14.112,78.160),'Pulivendula':(14.422,78.226),'Muddanur':(14.669,78.404),
 'Tiptur':(13.259,76.478),'Arsikere':(13.314,76.257),'Tarikere':(13.710,75.813),'Bhadravati':(13.848,75.705),'Shivamogga':(13.930,75.568),'Thirthahalli':(13.689,75.243),'Vaniyambadi':(12.683,78.620),'Ambur':(12.791,78.717),'Vellore':(12.916,79.132),'Kanchipuram':(12.834,79.703),'Chengalpattu':(12.692,79.977),
 'Sakleshpur':(12.942,75.785),'Uppinangady':(12.839,75.249),'Mangaluru':(12.870,74.843),'Mulki':(13.091,74.793),'Udupi':(13.341,74.747),'Koppal':(15.350,76.155),'Kushtagi':(15.756,76.193),'Batlagundu':(10.163,77.758),'Tiruchirappalli':(10.805,78.686),'Thanjavur':(10.787,79.138),'Pudukkottai':(10.380,78.820),'Thirumayam':(10.244,78.750),'Karaikudi':(10.074,78.773),
 'Penukonda':(14.085,77.595),'Anantapur':(14.682,77.600),'Gooty':(15.121,77.634),'Dhone':(15.396,77.872),'Kurnool':(15.828,78.037),'Kothakota':(16.376,77.941),'Jadcherla':(16.763,78.142),'Shadnagar':(17.069,78.205),'Shamshabad':(17.260,78.397)}
TOWNS.update({'Pennagaram':(12.134, 77.898), 'Rasipuram':(11.461, 78.181), 'Yercaud':(11.78, 78.209), 'Kollegal':(12.154, 77.11), 'H.D. Kote':(12.088, 76.328), 'Sagara':(14.167, 75.033), 'Haliyal':(15.331, 74.765), 'Theni':(10.012, 77.478), 'Cumbum':(9.737, 77.283), 'Kumily':(9.61, 77.165), 'Pollachi':(10.659, 77.008), 'Srirangapatna':(12.418, 76.694), 'Hungund':(16.063, 76.058), 'Villupuram':(11.94, 79.486), 'Chidambaram':(11.399, 79.693), 'Mudigere':(13.137, 75.641), 'Kalasa':(13.234, 75.356)})
M = np.array([108.4, 110.6])

# ---------------------------------------------------------------- chargers
C = []
def add(c):
    p = np.array([c['lon'], c['lat']]) * M
    for o in C:
        d = math.hypot(*(np.array([o['lon'], o['lat']]) * M - p))
        if d < .06 and (o['op'] == c['op'] or o.get('via') == c['op'] or not o['op'] or not c['op']) or (d < .35 and c['op'] in (o['op'], o.get('via')) and c['op'] in ('Zeon', 'Statiq') and not c.get('own')):
            if (c['kw'] or 0) > (o['kw'] or 0): o['kw'] = c['kw']
            o['g'] = max(o['g'] or 0, c['g'] or 0) or None; o['ac'] = max(o['ac'], c['ac'])
            if c.get('pl') and not o.get('pl'): o['pl'], o['pd'] = c['pl'], c['pd']
            o['v'] = max(o['v'], c['v']); return
    C.append(c)
def clean(s):
    s = re.sub(r'\s*-\s*(ChargeMOD|GO EC|Tata Power|Zeon|Relux Charging Station|ChargeZone)\s*$', '', re.sub(r'\s+', ' ', s.strip()), flags=re.I)
    s = re.sub(r'\((EVOK)\)\s*', '', s); return re.sub(r'\s*\|\s*', ', ', s).strip(' ,')
# the operators' own station pages, read in December 2026 (pipeline/statiq.py, zeon.json): exact position and power
def nice(s):
    s = html.unescape(s.replace('\\u0026', '&').replace('\\', '')).strip(' ~'); s = re.sub(r'^(?:[A-Z]{2} \|\s*)?|^\d{5,}[ -]+|ID\([^)]*\)\s*|\b(?:Ad ?hoc|ADHOC)\b\s*|^M/s\.?\s*|(?<=\s)M/[Ss]\.?\s*', '', s)
    s = re.sub(r'^\d{5,}\s*-\s*', '', s); s = re.sub(r'\s*\((?:Charge_iN[^)]*|Mahindra Dealership)\)\s*', '', s); s = re.sub(r'^Statiq (?:[xX] TATA\.ev )?|\s+(?:Station|Charging Station)$', '', s)
    s = re.sub(r'\s+', ' ', re.sub(r'\s*\|+\s*', ', ', s)).strip(' ,-~')
    if sum(c.isupper() for c in s) > .6 * max(1, sum(c.isalpha() for c in s)) and len(s) > 4: s = re.sub(r"[A-Za-z']+", lambda m: m[0] if len(m[0]) < 4 and m[0].lower() not in ('sri', 'fuel', 'raj') else m[0].capitalize(), s)
    return s[:52]
for z in json.load(open(f'{W}/zeon.json')):
    kw = float(z['fast'].split()[0]) if z['fast'] else 0
    if not z['la'] or 'DC' not in (z['fast'] or '') or kw < 24: continue
    a = [x.strip() for x in z['n'].split('|')]; a = [x for x in a if not re.fullmatch(r'(?i)zeon x tata\.ev|zeon', x)] or a
    t = a[0] if len(a) > 1 else re.sub(r'(?i)zeon x tata\.ev', '', a[0]).strip(); n = re.sub(r'\s*\[.*?\]', '', ', '.join(a[1:])) or t; g = re.search(r'(\d+) CCS2', z['ev'] or '')
    add(dict(n=n[:52], op='Zeon', kw=round(kw), g=int(g[1]) if g else 1, ac=0, lat=round(z['la'], 5), lon=round(z['lo'], 5), t=t, v='2026-12', src='web', u=z['u'], own=1))
print('Zeon', len(C))
for s in json.load(open(f'{W}/statiq.json')).values():
    dc = [c for c in s['ch'] if c[0] == 'DC' and (c[1] or 0) >= 24 and 'CCS' in c[3]]; last = max([c[4][6:] + '-' + c[4][3:5] for c in dc if c[4]] or [''])
    if not dc or s['acc'] != 'public' or last < '2026-10': continue        # nobody charged there in three months, or never
    b = s['n']; o = 'GLIDA' if 'GLIDA' in b else 'ChargeMOD' if 'chargemod' in b.lower() else 'Mahindra Charge_iN' if 'Charge_iN' in b or 'Mahindra' in b else 'Shell Recharge' if b.startswith('Shell') else 'Hydra Charging' if 'Hydra' in b else 'Tata Power' if b.startswith('Tata Power') else 'Statiq'
    q = SP.get(s['id']) or {}
    if o == 'Statiq': o = BANNER.get(q.get('bn'), o)      # many stations in the Statiq app belong to someone else
    add(dict(via='Statiq', pg=station(o, q.get('ch', [])), rt=float(q.get('rate') or s['rate'] or 0), nr=int(q.get('nrev') or s['nrev'] or 0), n=nice(re.sub(r'(?i)^GLIDA |^chargeMOD \|? ?|^Shell Recharge |^Hydra Charging (Station )?', '', b)) or b, op=o, kw=round(max(c[1] for c in dc)), g=sum(c[2] for c in dc), ac=0, lat=round(s['la'], 5), lon=round(s['lo'], 5), t=s['city'] or '', v=last, src='web', u=f"https://www.statiq.in/x-ev-charging-station-id-{s['id']}", own=1))
print('Zeon and Statiq', len(C))
for d in OCM:
    if d['StatusTypeID'] in (30, 100, 150, 200, 210): continue
    a = d['AddressInfo']; cn = d['Connections']
    dc = [x for x in cn if x.get('ConnectionTypeID') == 33 and (x.get('PowerKW') or 0) >= 24]
    if not dc: continue
    ac = max([x.get('PowerKW') or 0 for x in cn if x.get('ConnectionTypeID') in (25, 1036)] or [0])
    add(dict(n=clean(a['Title']), op=OPS.get(d['OperatorID'], ''), kw=round(max(x['PowerKW'] for x in dc)), g=sum(x.get('Quantity') or 1 for x in dc), ac=round(ac),
             lat=round(a['Latitude'], 5), lon=round(a['Longitude'], 5), t=(a.get('Town') or '').strip(), v=(d.get('DateLastVerified') or d.get('DateLastStatusUpdate') or '')[:7], pl=number(d.get('UsageCost')), pd=(d.get('DateLastVerified') or '')[:7],
             src='ocm', u=f"https://openchargemap.org/site/poi/details/{d['ID']}"))
for n, op, t, kw, g, (la, lo), u in EXTRA:
    add(dict(n=n, op=op, kw=kw, g=g, ac=0, lat=la, lon=lo, t=t, v='2026-12', src='web', u=u))
print('chargers', len(C))
CP = np.array([[c['lon'], c['lat']] for c in C]) * M

# ---------------------------------------------------------------- trips
END = {'shivanasamudra': 'Talakadu', 'mahabalipuram': 'Mahabalipuram', 'thanjavur': 'Karaikudi', 'kudremukh': 'Kalasa'}     # where the road ends, if it is not the first name in the title
used = {}; trips = {}; side = set()
def extra(v, d): return round(v[0]) if v and v[0] < 1e6 else round(2.6 * d)     # too far for detours.py: there and back, 1.3 x the straight line
def ref(i): return used.setdefault(i, len(used))
for k, t in sorted(T.items(), key=lambda x: R[x[0]]['km']):
    r = R[k]; xy = np.array(r['xy']); p = xy * M; z = np.array(r['z']); km = r['km']; end = p[-1]
    def proj(q):
        dd = np.hypot(*(p - q).T); j = int(dd.argmin()); a, b = max(j - 2, 0), min(j + 2, len(p) - 1)
        v, u = p[b] - p[a], q - p[j]; return round(j * .25, 1), round(float(dd[j]), 2), 'L' if v[0] * u[1] - v[1] * u[0] > 0 else 'R'
    near = []; dest = []
    for i, q in enumerate(CP):
        a, d, s = proj(q); e = math.hypot(*(q - end))
        if d <= 3 and a > 4: near.append([a, d, s, i])
        elif e < 45 and (d > 3): dest.append([round(e, 1), i])
    # Kerala and Bengaluru are dense: inside any 6 km keep the six most useful sites
    for i, q in enumerate(CP):                          # off the road but close enough to be a backup
        if C[i]['kw'] and np.hypot(*(p - q).T).min() < 35: side.add(i)
    near.sort(); keep = []
    for x in near:
        grp = [y for y in near if abs(y[0] - x[0]) <= 3]
        rank = sorted(grp, key=lambda y: (-(min(C[y[3]]['kw'] or 20, 70)) - 4 * min(C[y[3]]['g'] or 1, 4) + 14 * y[1] + 3 * ((price(C[y[3]])[0] or 23) - 16)))
        if x in rank[:6]: keep.append(x)
    near = keep; dest = sorted(dest)[:14]
    pl = []
    for pid, name, art, hrs, txt, tip in t['places']:
        w = WIKI[ALIAS.get(art, art)]; la, lo = POS.get(art) or (w['lat'], w['lon']); a, d, s = proj(np.array([lo, la]) * M)
        pl.append(dict(id=pid, n=name, lat=round(la, 5), lon=round(lo, 5), km=a, off=round(d, 1), s=s, h=hrs, t=txt, tip=tip, w=w['title'].replace(' ', '_'), x=FIX.get(f'{k}:{pid}', extra(DET.get(k, {}).get('p:' + pid), d))))
    pl.sort(key=lambda x: x['km'])
    tw = [[a, n] for n, (la, lo) in TOWNS.items() for a, d, s in [proj(np.array([lo, la]) * M)] if d < 6 and a > 5]
    idx = np.r_[np.arange(0, len(xy), 2), len(xy) - 1] if (len(xy) - 1) % 2 else np.arange(0, len(xy), 2)
    q = np.round(xy[idx] * 1e4).astype(int); dq = np.diff(q, axis=0, prepend=[[0, 0]])
    trips[k] = dict(id=k, name=t['name'], to=END.get(k) or re.split(' with | and |, ', t['name'])[0], tag=t['tag'], days=t['days'], season=t['season'], line=t['line'], why=t['why'], km=round(float((len(idx) - 1) * .5), 1),
        g=dq.ravel().tolist(), z=z[idx].astype(int).tolist(), towns=sorted(tw), near=[[a, d, s, ref(i)] for a, d, s, i in near], dest=[[e, ref(i)] for e, i in dest],
        places=pl, stay=t['stay'], plan=t['plan'], warn=t['warn'], own=OWN[k], finds=[])
    for f in ON[k]:       # stops and small detours: [id, km on the route, km off the road, side, extra km to drive]
        a, d, s = proj(np.array([FINDS[f][3], FINDS[f][2]]) * M); x, lv, rj = DET[k][f]; x = FIX.get(f, extra((x,), d)); a = min(max(a, lv), rj)
        trips[k]['finds'].append([f, round(a, 1), d, s, x])
    trips[k]['finds'].sort(key=lambda x: x[1])
    print(f"{k:15} {km:5.0f} km  near {len(near):3}  dest {len(dest):2}  places " + ' '.join(f"{x['id']}@{x['km']:.0f}+{x['off']:.0f}" for x in pl))
for i in sorted(side): ref(i)
inv = sorted(used, key=used.get)
CH = [[C[i]['n'], C[i]['op'], C[i]['kw'] or 0, C[i]['g'] or 0, C[i]['ac'], C[i]['lat'], C[i]['lon'], C[i]['t'], C[i]['v'], C[i]['src'], C[i]['u'], *price(C[i]), C[i].get('rt') or 0, C[i].get('nr') or 0] for i in inv]

# ---------------------------------------------------------------- terrain
BOX = dict(x0=73.3, x1=80.7, y0=7.5, y1=17.7); GW, GH = 520, 725
Z = 8; n = 2 ** Z * 256
fx = lambda lo: (lo + 180) / 360 * n
fy = lambda la: (1 - math.log(math.tan(math.radians(la)) + 1 / math.cos(math.radians(la))) / math.pi) / 2 * n
tx = range(int(fx(BOX['x0']) // 256), int(fx(BOX['x1']) // 256) + 1); ty = range(int(fy(BOX['y1']) // 256), int(fy(BOX['y0']) // 256) + 1)
def tile(a):
    f = f'{W}/dem/z8_{a[0]}_{a[1]}.png'
    if not os.path.exists(f): os.makedirs(f'{W}/dem', exist_ok=True); open(f, 'wb').write(urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{a[0]}/{a[1]}.png', timeout=30).read())
    m = np.asarray(Image.open(f).convert('RGB')).astype(float); return a, m[..., 0] * 256 + m[..., 1] + m[..., 2] / 256 - 32768
big = np.zeros((len(ty) * 256, len(tx) * 256))
with ThreadPoolExecutor(12) as ex:
    for (a, b), m in ex.map(tile, [(a, b) for a in tx for b in ty]): big[(b - ty[0]) * 256:(b - ty[0] + 1) * 256, (a - tx[0]) * 256:(a - tx[0] + 1) * 256] = m
from scipy.ndimage import map_coordinates, gaussian_filter
lo = np.linspace(BOX['x0'], BOX['x1'], GW); la = np.linspace(BOX['y1'], BOX['y0'], GH)
yy = np.array([fy(a) for a in la]) - ty[0] * 256; xx = fx(lo) - tx[0] * 256
sm = gaussian_filter(np.maximum(big, -60), 1.0); hh = map_coordinates(sm, np.meshgrid(yy, xx, indexing='ij'), order=1)
v = np.where(hh > .5, np.clip(np.sqrt(np.maximum(hh, 0) / 2700) * 250 + 5, 6, 255), 0).round().astype(np.uint8)
Image.fromarray(v, 'L').save(f'{OUT}/terrain.png', optimize=True)

json.dump(dict(C=CH, T=trips), open(f'{W}/data.json', 'w'), ensure_ascii=False)
js = '// Generated by build/build_data.py. Edit build/content.py, build/chargers_extra.py or build/prices.py, then rebuild.\nexport const BOX=' + json.dumps(BOX) + ';\nexport const CH=' + json.dumps(CH, ensure_ascii=False, separators=(',', ':')) + ';\n// usual price of each network, from build/prices.py: rupees per kWh, when read, what to know\nexport const NET=' + json.dumps(NET, ensure_ascii=False, separators=(',', ':'))+ ';\n// id: name, kind, lat, lon, minutes, hours, closed weekdays, why, do, tip\nexport const FINDS=' + json.dumps({k: v for k, v in FINDS.items() if any(k in l for l in ON.values())}, ensure_ascii=False, separators=(',', ':')) + ';\nexport const TRIPS=' + json.dumps(trips, ensure_ascii=False, separators=(',', ':')) + ';\n'
open(f'{OUT}/data.js', 'w').write(js)

# ---------------------------------------------------------------- KML and GPX
def rdp(p, e):
    keep = np.zeros(len(p), bool); keep[[0, -1]] = True; st = [(0, len(p) - 1)]
    while st:
        a, b = st.pop()
        if b - a < 2: continue
        d = p[b] - p[a]; q = p[a + 1:b] - p[a]; L = math.hypot(*d)
        h = np.abs(d[0] * q[:, 1] - d[1] * q[:, 0]) / L if L else np.hypot(*q.T); i = int(h.argmax())
        if h[i] > e: keep[a + 1 + i] = True; st += [(a, a + 1 + i), (a + 1 + i, b)]
    return keep
os.makedirs(f'{OUT}/maps', exist_ok=True); X = html.escape
for k, t in trips.items():
    xy = np.array(R[k]['xy']); xy = xy[rdp(xy * M, .06)]
    pts = []
    for a, d, s, i in t['near']:
        c = CH[i]; pts.append(('charge', f"{a:.0f} km: {c[0]}" + (f" ({c[1]})" if c[1] else ''), f"{'%d kW' % c[2] if c[2] else 'power not listed'}, {c[3] or '?'} CCS2 gun(s), {money(c)}{'left' if s == 'L' else 'right'} side going out. Check the operator app before you rely on it.", c[5], c[6]))
    for e, i in t['dest']:
        c = CH[i]; pts.append(('charge2', f"Near the destination: {c[0]}" + (f" ({c[1]})" if c[1] else ''), f"{'%d kW' % c[2] if c[2] else 'power not listed'}, {c[3] or '?'} CCS2 gun(s), {money(c)}check the operator app before you rely on it.", c[5], c[6]))
    for p in t['places']: pts.append(('place', p['n'], p['t'] + ' ' + p['tip'], p['lat'], p['lon']))
    for f, a, d, s, x in t['finds']: v = FINDS[f]; pts.append(('find', v[0], f"{v[7]} {v[8]} {v[9]} About {v[4]} minutes, {x} km extra driving.", v[2], v[3]))
    pm = lambda s, n, d, la, lo: f'<Placemark><name>{X(n)}</name><description>{X(d)}</description><styleUrl>#{s}</styleUrl><Point><coordinates>{lo},{la}</coordinates></Point></Placemark>'
    st = lambda i, c, ic: f'<Style id="{i}"><IconStyle><color>{c}</color><Icon><href>https://maps.google.com/mapfiles/kml/{ic}.png</href></Icon></IconStyle></Style>'
    fold = lambda n, ss: f'<Folder><name>{n}</name>' + ''.join(pm(*p) for p in pts if p[0] in ss) + '</Folder>'
    open(f'{OUT}/maps/{k}.kml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>' + X('EV trip: Bengaluru to ' + t['name']) + '</name>'
        + st('charge', 'ff50af4c', 'paddle/grn-circle') + st('charge2', 'ff50af4c', 'paddle/grn-blank') + st('place', 'ff2f2fd3', 'paddle/red-stars') + st('find', 'ff00a5ff', 'paddle/orange-diamond') + '<Style id="road"><LineStyle><color>ff00b5f7</color><width>5</width></LineStyle></Style>'
        + '<Folder><name>Route</name><Placemark><name>Road</name><styleUrl>#road</styleUrl><LineString><tessellate>1</tessellate><coordinates>' + ' '.join(f'{a:.5f},{b:.5f}' for a, b in xy) + '</coordinates></LineString></Placemark></Folder>'
        + fold('Fast chargers', ('charge', 'charge2')) + fold('Places', ('place',)) + fold('Worth a stop', ('find',)) + '</Document></kml>\n')
    open(f'{OUT}/maps/{k}.gpx', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="ev-trips" xmlns="http://www.topografix.com/GPX/1/1">'
        + ''.join(f'<wpt lat="{la}" lon="{lo}"><name>{X(n)}</name><desc>{X(d)}</desc></wpt>' for s, n, d, la, lo in pts)
        + '<trk><name>' + X(t['name']) + '</name><trkseg>' + ''.join(f'<trkpt lat="{b:.5f}" lon="{a:.5f}"/>' for a, b in xy) + '</trkseg></trk></gpx>\n')
