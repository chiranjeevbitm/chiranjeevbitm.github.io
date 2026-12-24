"""What a unit (kWh) costs at each charger. EDIT THIS when you see a new price.

NET: the usual price of a network, used when a charger has no price of its own or only an old one.
     name: (rupees per kWh, when it was read, what to know)
OWN: one charger's price that you paid or saw yourself: part of its name -> rupees per kWh, date.
"""
NET = {
 'Zeon': (20.9, '2026-12', 'Zeon app. The largest highway network in Tamil Nadu and Karnataka, mostly at restaurants.'),
 'Statiq': (21.99, '2026-12', 'Statiq app, which also starts BPCL, HP, GLIDA, Gentari, Hyundai and Mahindra chargers.'),
 'BPCL': (16.52, '2026-12', 'HelloBPCL or Statiq app. ₹14 plus GST at many pumps, ₹18 at others. At petrol pumps, often one charger with two guns.'),
 'HP e-Charge': (16.52, '2026-12', 'HP Pay or Statiq app. ₹14 plus GST. At petrol pumps, often one charger with two guns.'),
 'Tata Power': (21, '2026-12', 'Tata Power EZ Charge app. Some places list ₹24.8. Many are slow 25 or 30 kW units.'),
 'ChargeZone': (22, '2026-12', 'ChargeZone app.'),
 'Jio-bp pulse': (28.32, '2026-12', 'Jio-bp pulse app. ₹24 plus GST if you just turn up. Prepaid packs cost ₹20.25 to 20.75 a kWh; check whether GST comes on top, and buy one before the trip.'),
 'Shell Recharge': (23, '2026-12', 'Shell Recharge app. At Shell pumps, mostly 120 kW.'),
 'Relux': (22, '2026-12', 'Relux app.'),
 'GO EC': (22.5, '2026-12', 'GO EC app. Mostly Kerala.'),
 'ChargeMOD': (24.64, '2026-03', 'chargeMOD app. Runs Kerala\'s KSEB chargers, reported cheaper from 9 am to 4 pm than at night.'),
 'GLIDA': (19.99, '2026-12', 'GLIDA or Statiq app. Highway hotels, 120 kW.'),
 'Gentari': (23.1, '2026-12', 'Gentari or Statiq app.'),
 'Hyundai': (24, '2026-12', 'myHyundai or Statiq app, open to every car. The smaller gun at the same place is ₹21.'),
 'Mahindra Charge_iN': (23, '2026-12', 'Charge_iN or Statiq app, open to every car.'),
 'Kia': (21, '2026-12', 'Statiq app. At Kia dealers.'),
 'EESL / ANERT': (18, '2026-12', 'EESL app.'),
 'Adani TotalEnergies': (22, '2026-12', 'Adani TotalEnergies app.'),
}
OWN = {
 # 'Hotel Harsha Grand': (19.99, '2027-02'),
}
# the picture on a Statiq page tells whose charger it really is
BANNER = {'bpcl+banner.png':'BPCL', 'HP+E+charge-Banner.png':'HP e-Charge', 'hyundai-banner-2.png':'Hyundai', 'chargezonebanner.png':'ChargeZone', 'Glida+Banner.png':'GLIDA', 'gentari-Banner.png':'Gentari', 'ur_Gentari+(3).png':'Gentari',
 'Gentari+(5).png':'Gentari', 'MnM_Banner.png':'Mahindra Charge_iN', 'KIA_Banner1.png':'Kia', 'Chargemod+banner.png':'ChargeMOD'}
GST_EXTRA = ('BPCL', 'HP e-Charge')      # their ₹14 is before 18% GST; the same pumps show ₹16.52 with it

import re
def number(s):
    """'DC - 22.9/kWh', 'Rs.24/-', '21' -> 22.9, 24, 21. None if it is not a price per kWh."""
    if not s or 'free' in s.lower() or 'min' in s.lower(): return None
    m = re.search(r'DC\D{0,8}(\d+(?:\.\d+)?)', s) or re.search(r'(\d+(?:\.\d+)?)', s); v = float(m[1]) if m else 0
    return v if 8 <= v <= 40 else None
def station(op, guns):
    """From a Statiq page: [[kind, kW, price, last used]...] -> (price, note). The cheapest gun of 50 kW or more, as the Curvv gains nothing above about 60 kW."""
    g = [(x[2], x[1]) for x in guns if x[0] == 'DC' and x[1] and x[1] >= 24 and x[2] and 8 <= x[2] <= 40]
    if not g: return None
    fast = [x for x in g if x[1] >= 50] or g; p, kw = min(fast); other = sorted({x for x in g if abs(x[0] - p) > .4 and x[1] > kw})
    note = f'₹{p:g} on the {kw:g} kW gun, ₹{other[-1][0]:g} on the {other[-1][1]:g} kW gun' if other else ''
    if op in GST_EXTRA and p == 14: p, note = 16.52, '₹14 plus GST'
    return p, note
def price(c):
    """-> [rupees, how sure: s station page, l listing, n usual price of the network, '' unknown, date, note]"""
    for k, (v, d) in OWN.items():
        if k in c['n']: return [v, 's', d, '']
    if c.get('pg'): return [c['pg'][0], 's', '2026-12', c['pg'][1]]
    own, net = c.get('pl'), NET.get(c['op'])
    if own and (not net or c['pd'] >= '2026' or own >= net[0]): return [own, 'l', c['pd'], '']     # an old listing only counts if it is not cheaper than today's usual price
    if net: return [net[0], 'n', net[1], '']
    return [own, 'l', c['pd'], ''] if own else [None, '', '', '']
