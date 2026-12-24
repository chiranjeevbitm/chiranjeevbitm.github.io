"""Fast chargers that Open Charge Map's April 2026 export does not have.

Found in December 2026 through web search of operator pages and charger directories.
Position comes from the plus code printed on the listing, or from the hotel / dealer it sits at
(Overture Places). kw / guns are None where the listing did not say.
"""
A = '23456789CFGHJMPQRVWX'

def plus(code, lat, lon):
    """Decode a short plus code near a reference point."""
    c = code.replace('+', '')
    pad = 10 - len(c) if len(c) <= 7 else 4      # short codes drop the first four digits
    full = _encode(lat, lon)[:4] + c
    la, lo = _decode(full)
    for d, i in ((1.0, 0),):
        while la - lat > d / 2: la -= d
        while lat - la > d / 2: la += d
        while lo - lon > d / 2: lo -= d
        while lon - lo > d / 2: lo += d
    return round(la, 6), round(lo, 6)

def _encode(lat, lon):
    la, lo, r, s = lat + 90, lon + 180, 20.0, ''
    for _ in range(2):
        a, b = int(la // r), int(lo // r)
        s += A[a] + A[b]; la -= a * r; lo -= b * r; r /= 20
    return s

def _decode(code):
    la, lo, r = -90.0, -180.0, 20.0
    for i in range(0, 10, 2):
        la += A.index(code[i]) * r; lo += A.index(code[i + 1]) * r; last = r; r /= 20
    if len(code) > 10:
        v = A.index(code[10]); la += (v // 4) * last / 5; lo += (v % 4) * last / 4
        return la + last / 10, lo + last / 8
    return la + last / 2, lo + last / 2

Z = 'https://zeoncharging.com/'
L = [  # name, operator, town, kW, guns, position, page
 ('Edathuva Fuels, V.M. Chatram', 'Zeon', 'Tirunelveli', 120, None, plus('MQH6+V3', 8.71, 77.76), Z + 'ev-charging-v-m-chatram-thirunelveli-edathuva-fuels-mqh6-v3-v-m-chatram-tamil-nadu-india-627011'),
 ('Regency by GRT Hotels', 'Zeon', 'Tirunelveli', 50, 1, plus('PPHC+48', 8.72, 77.73), Z + 'ev-charging-tirunelveli-regency-by-grt-hotels-pphc-48-tirunelveli-tamil-nadu-india-627003'),
 ('Carnival City, Thovalai', 'Zeon', 'Nagercoil', 120, 2, plus('6GH5+7CP', 8.23, 77.50), Z + 'ev-charging-nagercoil-thovalai-carnival-city-6gh5-7cp-thovalai-tamil-nadu-629302-india-629302'),
 ('Viceroy Residency Manor', 'Zeon', 'Ramanathapuram', 120, 2, plus('9R6X+MM6', 9.36, 78.84), Z + 'ev-charging-ramanathapuram-viceroy-residency-manor-9r6x-mm6-ramanathapuram-tamil-nadu-india-623503'),
 ('Bestmummy Sweet & Cakes, Vani', 'Zeon', 'Ramanathapuram', 120, None, plus('8VXQ+9V2', 9.35, 78.88), Z + 'ev-charging-sakkarakottai-ramanathapuram-bestmummy-sweet-cakes-vani-8vxq-9v2-sakkarakottai-tamil-nadu-india-623536'),
 ('Sri Meenakshi Bavan, Kamuthakudi', 'Zeon', 'Paramakudi', 120, 2, plus('HGCQ+5F5', 9.55, 78.52), Z + 'ev-charging-kamutnakudi-paramakudi-sri-meenakshi-bavan-hgcq-5f5-kamuthakudi-tamil-nadu-india-623701'),
 ('Vinayaga by Poppys', 'Zeon', 'Rameswaram', 120, None, plus('78M6+39Q', 9.28, 79.31), Z + 'ev-charging-rameswaram-vinayaga-by-poppys-78m6-39q-rameswaram-tamil-nadu-india-623526'),
 ('MDS Bakes, Kolarpatti', 'Zeon', 'Pollachi', 120, 2, plus('J4GC+Q3C', 10.63, 77.12), Z + 'ev-charging-pollachi-udumalai-palani-highway-mds-bakes-j4gc-q3c-kolarpatti-tamil-nadu-india-642107'),
 ('Thangammal Complex', 'Zeon', 'Udumalpet', 60, 2, plus('J774+P58', 10.59, 77.25), Z + 'ev-charging-udumalpet-thangammal-complex-j774-p58-udumalpet-tamil-nadu-india-642126'),
 ('Sree Anaanda Ganapathy Hotels', 'Zeon', 'Palani', 120, 2, plus('CGV9+6W', 10.45, 77.52), Z + 'ev-charging-palani-adivaram-sree-anaanda-ganapathy-hotels-cgv9-6w-palani-tamil-nadu-india-624601'),
 ('Leaf Hotel', 'Zeon', 'Tiruvannamalai', 120, 2, plus('73HC+VM4', 12.23, 79.07), Z + 'ev-charging-thiruvannamalai-leaf-hotel-73hc-vm4-tiruvannamalai-tamil-nadu-india-606604'),
 ('Ramana Towers', 'Zeon', 'Tiruvannamalai', 60, 2, plus('6394+XR5', 12.23, 79.06), Z + 'ev-charging-tiruvannamalai-ramana-towers-amrutham-andhra-restaurant-6394-xr5-tiruvannamalai-tamil-nadu-india-606603'),
 ('Tiruvannamalai Bypass, Thirupathi Bhimas', 'Zeon', 'Tiruvannamalai', 120, None, plus('636M+5M8', 12.21, 79.08), Z + 'ev-charging-stations/tiruvannamalai'),
 ('St. James Court Beach Resort, Kalapet', 'Relux', 'Puducherry', 120, 4, (12.01459, 79.86001), 'https://reluxelectric.com/ev-charging-stations/puducherry'),
 ('Accord Puducherry', '', 'Puducherry', 60, None, (11.94142, 79.80763), 'https://www.bookevhotels.com/ev-hotels/puducherry'),
 ('Radisson Resort Pondicherry Bay', 'Zeon', 'Puducherry', 24, 1, (11.88236, 79.82010), Z + 'ev-charging-puducherry-radisson-resort-pondicherry-bay-maraimalai-adigal-street-605007'),
 ('Maitri Heritage (Zeon x TATA.ev)', 'Zeon', 'Hosapete', 120, 4, plus('39R3+MPH', 15.29, 76.45), Z + 'charging_stations_list'),
 ('Anika Hyundai', 'Statiq', 'Hosapete', None, 1, (15.26256, 76.39053), 'https://www.statiq.in/KA-|-Hosapete-|-Anika-Hyundai-ev-charging-station-id-12066'),
 ('Hotel Ankola International', '', 'Ankola', 60, 1, (14.66667, 74.31221), 'https://evcentral.co.in/station/6a126eb1609d29cc58f4590f'),
 ('Panjanahalli (Zeon x TATA.ev)', 'Zeon', 'Gundlupet', 200, 4, plus('RMGJ+87J', 11.83, 76.68), Z + 'ev-charging-panjanahalli-zeon-x-tata-ev-gundlupete-rmgj-87j-panjanahalli-571111'),
 ('Aara Plaza (Zeon x TATA.ev)', 'Zeon', 'Mettupalayam', None, None, plus('8WF7+4M7', 11.32, 76.91), Z + 'ev-charging-zeon-x-tata-ev-mettupalayam-aara-plaza-8wf7-4m7-jaganari-slopes-r-f-tamil-nadu-india-641305'),
 ('The Westin Goa, Anjuna', 'ChargeZone', 'Anjuna', 30, 2, (15.58915, 73.74322), 'https://ev-stations.chargezone.co.in/location/goa/'),
]
if __name__ == '__main__':
    for x in L: print(x[0], '|', x[2], x[5])
