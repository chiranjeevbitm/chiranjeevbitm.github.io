"""Writes ../data.js, ../terrain.png and ../maps/*.kml|gpx from routes.json, the charger export and content.py."""
import json, math, os, re, sys, html, io, urllib.request
import numpy as np
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from content import T
from chargers_extra import L as EXTRA
W = os.environ.get('EV_WORK', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'work'))   # routes.json, ocm.json, wiki.json (see README.md)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
R = json.load(open(f'{W}/routes.json')); OCM = json.load(open(f'{W}/ocm.json')); WIKI = json.load(open(f'{W}/wiki.json'))
OPS = {3780:'ChargeMOD',3875:'GO EC',3539:'Zeon',3436:'Tata Power',3779:'Statiq',3818:'ChargeZone',3817:'Jio-bp pulse',3777:'Relux',3778:'Shell Recharge',3821:'EESL / ANERT',3850:'Bolt.Earth',3972:'Mahindra Charge_iN',3849:'Wheels Drive',3858:'Adani TotalEnergies',3860:'Joulepoint',3851:'Rebolt',3363:'Midgard',3838:'Vijaya Power',3848:'Renoch',3929:'Hydra Charging'}
POS = {'Om Beach':(14.5489,74.3233),'Namakkal Fort':(11.2224,78.1654),'Chandramouleshwara Temple, Hubli':(15.3769,75.1164),'Mirjan Fort':(14.4893,74.4176),'Channapatna toys':(12.6518,77.2067),'Dindigul Fort':(10.3619,77.9644),'Top Station':(10.1234,77.2451),'Shettihalli Rosary Church':(12.8696,76.0181),'Vattakottai Fort':(8.1258,77.5649),'White Town, Puducherry':(11.9312,79.8330),'Magod Falls':(14.8497,74.7517),'Fontainhas, Goa':(15.4954,73.8313),'Jog Falls':(14.2282,74.8116),'Palolem Beach':(15.0083,74.0251),'Chitradurga Fort':(14.2160,76.3989),'Sankagiri Fort':(11.4797,77.8642),'Nilgiri Mountain Railway':(11.4053,76.6961),'Eravikulam National Park':(10.0784,77.0629),'Promenade Beach':(11.9299,79.8350)}
TOWNS = {'Bidadi':(12.797,77.387),'Channapatna':(12.651,77.206),'Mandya':(12.524,76.897),'Mysuru':(12.3052,76.6552),'Hunsur':(12.306,76.290),'Kushalnagar':(12.457,75.962),'Madikeri':(12.4244,75.7382),'Nanjangud':(12.118,76.683),'Gundlupet':(11.808,76.690),'Gudalur':(11.503,76.495),'Ooty':(11.4102,76.695),'Sulthan Bathery':(11.6656,76.2627),'Kalpetta':(11.6103,76.083),'Devanahalli':(13.247,77.712),'Chikkaballapur':(13.435,77.727),'Bagepalli':(13.784,77.796),'Lepakshi':(13.8036,77.6096),
 'Nelamangala':(13.098,77.392),'Kunigal':(13.023,77.025),'Yediyur':(12.985,76.865),'Channarayapatna':(12.905,76.390),'Hassan':(13.005,76.100),'Belur':(13.1629,75.860),'Chikkamagaluru':(13.3161,75.772),'Hosur':(12.735,77.830),'Krishnagiri':(12.527,78.215),'Uthangarai':(12.266,78.535),'Tiruvannamalai':(12.231,79.067),'Gingee':(12.252,79.417),'Tindivanam':(12.236,79.650),'Puducherry':(11.934,79.8306),
 'Tumakuru':(13.341,77.101),'Sira':(13.742,76.905),'Hiriyur':(13.944,76.617),'Chitradurga':(14.226,76.400),'Hosapete':(15.269,76.387),'Hampi':(15.335,76.460),'Davanagere':(14.464,75.922),'Ranebennur':(14.623,75.629),'Haveri':(14.795,75.400),'Hubballi':(15.349,75.124),'Dharwad':(15.459,75.008),'Yellapur':(14.965,74.712),'Gokarna':(14.543,74.319),'Ramnagar':(15.437,74.494),'Mollem':(15.375,74.228),'Ponda':(15.403,74.015),'Panaji':(15.498,73.830),
 'Dharmapuri':(12.125,78.157),'Omalur':(11.742,78.045),'Salem':(11.664,78.146),'Sankagiri':(11.474,77.868),'Erode':(11.341,77.717),'Perundurai':(11.276,77.583),'Avinashi':(11.193,77.268),'Coimbatore':(11.017,76.970),'Udumalpet':(10.585,77.247),'Marayur':(10.276,77.161),'Munnar':(10.0889,77.0595),'Palakkad':(10.776,76.654),'Thrissur':(10.527,76.214),'Angamaly':(10.196,76.386),'Kochi':(9.985,76.300),'Alappuzha':(9.498,76.339),'Kayamkulam':(9.173,76.501),'Kollam':(8.891,76.603),'Varkala':(8.733,76.711),
 'Namakkal':(11.221,78.167),'Karur':(10.960,78.077),'Dindigul':(10.367,77.980),'Madurai':(9.925,78.120),'Paramakudi':(9.547,78.590),'Ramanathapuram':(9.364,78.840),'Rameswaram':(9.288,79.317),'Virudhunagar':(9.568,77.962),'Kovilpatti':(9.174,77.869),'Tirunelveli':(8.713,77.757),'Nagercoil':(8.183,77.412),'Kanyakumari':(8.080,77.550)}
M = np.array([108.4, 110.6])

# ---------------------------------------------------------------- chargers
C = []
def add(c):
    p = np.array([c['lon'], c['lat']]) * M
    for o in C:
        d = math.hypot(*(np.array([o['lon'], o['lat']]) * M - p))
        if d < .06 and (o['op'] == c['op'] or not o['op'] or not c['op']) or (d < .35 and o['op'] == c['op'] == 'Zeon' and c['src'] == 'web'):
            if (c['kw'] or 0) > (o['kw'] or 0): o['kw'] = c['kw']
            o['g'] = max(o['g'] or 0, c['g'] or 0) or None
            o['v'] = max(o['v'], c['v']); return
    C.append(c)
def clean(s):
    s = re.sub(r'\s*-\s*(ChargeMOD|GO EC|Tata Power|Zeon|Relux Charging Station|ChargeZone)\s*$', '', re.sub(r'\s+', ' ', s.strip()), flags=re.I)
    s = re.sub(r'\((EVOK)\)\s*', '', s); return re.sub(r'\s*\|\s*', ', ', s).strip(' ,')
for d in OCM:
    if d['StatusTypeID'] in (30, 100, 150, 200, 210): continue
    a = d['AddressInfo']; cn = d['Connections']
    dc = [x for x in cn if x.get('ConnectionTypeID') == 33 and (x.get('PowerKW') or 0) >= 24]
    if not dc: continue
    ac = max([x.get('PowerKW') or 0 for x in cn if x.get('ConnectionTypeID') in (25, 1036)] or [0])
    add(dict(n=clean(a['Title']), op=OPS.get(d['OperatorID'], ''), kw=round(max(x['PowerKW'] for x in dc)), g=sum(x.get('Quantity') or 1 for x in dc), ac=round(ac),
             lat=round(a['Latitude'], 5), lon=round(a['Longitude'], 5), t=(a.get('Town') or '').strip(), v=(d.get('DateLastVerified') or d.get('DateLastStatusUpdate') or '')[:7],
             src='ocm', u=f"https://openchargemap.org/site/poi/details/{d['ID']}"))
for n, op, t, kw, g, (la, lo), u in EXTRA:
    add(dict(n=n, op=op, kw=kw, g=g, ac=0, lat=la, lon=lo, t=t, v='2026-12', src='web', u=u))
print('chargers', len(C))
CP = np.array([[c['lon'], c['lat']] for c in C]) * M

# ---------------------------------------------------------------- trips
used = {}; trips = {}; side = set()
def ref(i): return used.setdefault(i, len(used))
for k, t in T.items():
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
        rank = sorted(grp, key=lambda y: (-(min(C[y[3]]['kw'] or 20, 70)) - 4 * min(C[y[3]]['g'] or 1, 4) + 14 * y[1]))
        if x in rank[:6]: keep.append(x)
    near = keep; dest = sorted(dest)[:14]
    pl = []
    for pid, name, art, hrs, txt, tip in t['places']:
        w = WIKI[art]; la, lo = POS.get(art) or (w['lat'], w['lon']); a, d, s = proj(np.array([lo, la]) * M)
        pl.append(dict(id=pid, n=name, lat=round(la, 5), lon=round(lo, 5), km=a, off=round(d, 1), s=s, h=hrs, t=txt, tip=tip, w=w['title'].replace(' ', '_')))
    pl.sort(key=lambda x: x['km'])
    tw = [[a, n] for n, (la, lo) in TOWNS.items() for a, d, s in [proj(np.array([lo, la]) * M)] if d < 6 and a > 5]
    idx = np.r_[np.arange(0, len(xy), 2), len(xy) - 1] if (len(xy) - 1) % 2 else np.arange(0, len(xy), 2)
    q = np.round(xy[idx] * 1e4).astype(int); dq = np.diff(q, axis=0, prepend=[[0, 0]])
    trips[k] = dict(id=k, name=t['name'], tag=t['tag'], days=t['days'], season=t['season'], line=t['line'], why=t['why'], km=round(float((len(idx) - 1) * .5), 1),
        g=dq.ravel().tolist(), z=z[idx].astype(int).tolist(), towns=sorted(tw), near=[[a, d, s, ref(i)] for a, d, s, i in near], dest=[[e, ref(i)] for e, i in dest],
        places=pl, stay=t['stay'], plan=t['plan'], warn=t['warn'])
    print(f"{k:15} {km:5.0f} km  near {len(near):3}  dest {len(dest):2}  places " + ' '.join(f"{x['id']}@{x['km']:.0f}+{x['off']:.0f}" for x in pl))
for i in sorted(side): ref(i)
inv = sorted(used, key=used.get)
CH = [[C[i]['n'], C[i]['op'], C[i]['kw'] or 0, C[i]['g'] or 0, C[i]['ac'], C[i]['lat'], C[i]['lon'], C[i]['t'], C[i]['v'], C[i]['src'], C[i]['u']] for i in inv]

# ---------------------------------------------------------------- terrain
BOX = dict(x0=73.3, x1=80.7, y0=7.5, y1=16.5); GW, GH = 520, 640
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
js = '// Generated by build/build_data.py. Edit build/content.py or build/chargers_extra.py, then rebuild.\nexport const BOX=' + json.dumps(BOX) + ';\nexport const CH=' + json.dumps(CH, ensure_ascii=False, separators=(',', ':')) + ';\nexport const TRIPS=' + json.dumps(trips, ensure_ascii=False, separators=(',', ':')) + ';\n'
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
        c = CH[i]; pts.append(('charge', f"{a:.0f} km: {c[0]}" + (f" ({c[1]})" if c[1] else ''), f"{'%d kW' % c[2] if c[2] else 'power not listed'}, {c[3] or '?'} CCS2 gun(s), {'left' if s == 'L' else 'right'} side going out. Check the operator app before you rely on it.", c[5], c[6]))
    for e, i in t['dest']:
        c = CH[i]; pts.append(('charge2', f"Near the destination: {c[0]}" + (f" ({c[1]})" if c[1] else ''), f"{'%d kW' % c[2] if c[2] else 'power not listed'}, {c[3] or '?'} CCS2 gun(s). Check the operator app before you rely on it.", c[5], c[6]))
    for p in t['places']: pts.append(('place', p['n'], p['t'] + ' ' + p['tip'], p['lat'], p['lon']))
    pm = lambda s, n, d, la, lo: f'<Placemark><name>{X(n)}</name><description>{X(d)}</description><styleUrl>#{s}</styleUrl><Point><coordinates>{lo},{la}</coordinates></Point></Placemark>'
    st = lambda i, c, ic: f'<Style id="{i}"><IconStyle><color>{c}</color><Icon><href>https://maps.google.com/mapfiles/kml/{ic}.png</href></Icon></IconStyle></Style>'
    fold = lambda n, ss: f'<Folder><name>{n}</name>' + ''.join(pm(*p) for p in pts if p[0] in ss) + '</Folder>'
    open(f'{OUT}/maps/{k}.kml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>' + X('EV trip: Bengaluru to ' + t['name']) + '</name>'
        + st('charge', 'ff50af4c', 'paddle/grn-circle') + st('charge2', 'ff50af4c', 'paddle/grn-blank') + st('place', 'ff2f2fd3', 'paddle/red-stars') + '<Style id="road"><LineStyle><color>ff00b5f7</color><width>5</width></LineStyle></Style>'
        + '<Folder><name>Route</name><Placemark><name>Road</name><styleUrl>#road</styleUrl><LineString><tessellate>1</tessellate><coordinates>' + ' '.join(f'{a:.5f},{b:.5f}' for a, b in xy) + '</coordinates></LineString></Placemark></Folder>'
        + fold('Fast chargers', ('charge', 'charge2')) + fold('Places', ('place',)) + '</Document></kml>\n')
    open(f'{OUT}/maps/{k}.gpx', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="ev-trips" xmlns="http://www.topografix.com/GPX/1/1">'
        + ''.join(f'<wpt lat="{la}" lon="{lo}"><name>{X(n)}</name><desc>{X(d)}</desc></wpt>' for s, n, d, la, lo in pts)
        + '<trk><name>' + X(t['name']) + '</name><trkseg>' + ''.join(f'<trkpt lat="{b:.5f}" lon="{a:.5f}"/>' for a, b in xy) + '</trkseg></trk></gpx>\n')
