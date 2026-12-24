"""Reads the price per kWh (and which guns are free) from the Statiq station pages already in work/statiq.json.
Slow on purpose: three at a time. Run again to carry on where it stopped.  python3 pipeline/statiq_price.py [seconds]"""
import re, json, os, sys, time, gzip, urllib.request
from concurrent.futures import ThreadPoolExecutor
W = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'work'); OUT = f'{W}/statiq_price.json'
D = json.load(open(OUT)) if os.path.exists(OUT) else {}
want = [s['id'] for s in json.load(open(f'{W}/statiq.json')).values() if s['acc'] == 'public' and any(c[0] == 'DC' and (c[1] or 0) >= 24 for c in s['ch']) and s['id'] not in D]
def one(i):
    for k in range(2):
        try:
            r = urllib.request.urlopen(urllib.request.Request(f'https://www.statiq.in/x-ev-charging-station-id-{i}', headers={'User-Agent': 'ev-trips-site-builder/1.0', 'Accept-Encoding': 'gzip'}), timeout=30); b = r.read()
            t = (gzip.decompress(b) if r.headers.get('Content-Encoding') == 'gzip' else b).decode('utf8', 'ignore').replace('\\"', '"'); break
        except Exception: time.sleep(4)
    else: return i, None
    a = t.find('"stationData"'); h = t[a:t.find('"nearByData"', a)]; out = []
    for c in re.split(r'\{"charger_id":', h)[1:]:
        p = re.search(r'"price":([\d.]+)', c); w = re.search(r'"type":"(\w+)","power_rating":([\d.]+)', c); u = re.search(r'"last_used_on":"([^"]*)"', c)
        out.append([w and w[1], w and float(w[2]), p and float(p[1]), u and u[1]])
    b = re.search(r'"station_banner":"([^"]*)"', h)
    return i, dict(ch=out, bn=b and b[1].split('/')[-1], rate=(re.search(r'"avg_review_rating":([\d.]+)', h) or [0, None])[1], nrev=(re.search(r'"no_of_reviews":(\d+)', h) or [0, None])[1])
t0 = time.time(); lim = float(sys.argv[1]) if len(sys.argv) > 1 else 100
while want and time.time() - t0 < lim:
    q, want = want[:12], want[12:]
    with ThreadPoolExecutor(3) as ex:
        for i, r in ex.map(one, q):
            if r: D[i] = r
    json.dump(D, open(OUT, 'w'), ensure_ascii=False)
print('have', len(D), 'left', len(want))
