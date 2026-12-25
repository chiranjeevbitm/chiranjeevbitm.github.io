import re,json,os,time,gzip,math,urllib.request,threading,sys,numpy as np
from concurrent.futures import ThreadPoolExecutor
R=json.load(open('../routes.json')); M=np.array([108.4,110.6])
new='shivanasamudra tirupati gandikota agumbe mahabalipuram udupi badami kodaikanal thanjavur hyderabad'.split()
WANT={k:(3,1e9) for k in R}
# places reached on day trips from the destination
EXTRA={'srikalahasti':(79.70,13.75),'tirumala':(79.347,13.683),'belum':(78.111,15.102),'tadipatri':(78.01,14.91),'kadapa':(78.82,14.47),'proddatur':(78.55,14.75),'sringeri':(75.252,13.416),'koppa':(75.36,13.54),'bagalkot':(75.69,16.18),'ilkal':(76.12,15.96),'kudalasangama':(76.06,16.21),'aihole':(75.88,16.02),'hyd':(78.47,17.40),'pudukkottai':(78.82,10.38),'kollegala':(77.11,12.154),'murudeshwar':(74.49,14.09),'southgoa':(73.95,15.15),'northgoa':(73.77,15.55),'dhanushkodi':(79.32,9.28),'yercaud':(78.21,11.78),'palani':(77.52,10.45),'mudumalai':(76.60,11.57),'chintamani':(78.055,13.40),'madanapalle':(78.503,13.553),'srinivaspura':(78.212,13.337),'kollegal':(77.11,12.154),'chamarajanagar':(76.94,11.926),'yelandur':(77.03,12.05),'hdkote':(76.33,12.09),'sirsi':(74.84,14.62),'sagara':(75.03,14.17),'dandeli':(74.62,15.25),'alnavar':(74.74,15.43),'kumily':(77.16,9.61),'kattappana':(77.12,9.75),'valparai':(76.96,10.33),'athirappilly':(76.57,10.28),'vijayapura':(75.72,16.83),'almatti':(75.89,16.33),'nagapattinam':(79.84,10.77),'mayiladuthurai':(79.65,11.10),'cuddalore':(79.76,11.75),'kalasa':(75.36,13.23),'kudremukhtown':(75.25,13.13),'pennagaram':(77.90,12.13),'mettur':(77.80,11.79),'arehole':(75.8,12.95),'dharmasthala':(75.38,12.95)}
S={}   # route sample points
for k,(a,b) in WANT.items():
    xy=np.array(R[k]['xy']); i=np.arange(len(xy))*.25; S[k]=xy[(i>=a)&(i<=b)][::4]*M
P=np.vstack(list(S.values())); E=np.array(list(EXTRA.values()))*M
from scipy.spatial import cKDTree
T=cKDTree(P); TE=cKDTree(E); D=json.load(open('statiq.json')) if os.path.exists('statiq.json') else {}; seen={}; lock=threading.Lock()
def near(lo,la): q=np.array([lo,la])*M; return float(T.query(q)[0]),float(TE.query(q)[0])
def get(i,slug='x'):
    for k in range(3):
        try:
            r=urllib.request.urlopen(urllib.request.Request(f'https://www.statiq.in/{slug}-ev-charging-station-id-{i}',headers={'User-Agent':'ev-trips-site-builder/1.0','Accept-Encoding':'gzip'}),timeout=30); b=r.read(); return (gzip.decompress(b) if r.headers.get('Content-Encoding')=='gzip' else b).decode('utf8','ignore')
        except Exception as e: err=str(e); time.sleep(4*(k+1))
    return ''
def one(i):
    t=get(i).replace('\\\\"','~').replace('\\"','"'); m=re.search(r'"stationData":\{"data":\{"id":(\d+),"station_name":"([^"]*)","latitude":([\d.]+),"longitude":([\d.]+),"address":"([^"]*)"',t)
    if not m: return i,None,[]
    h=t[m.start():t.find('"nearByData"',m.start())]; ch=[]
    for c in re.split(r'\{"charger_id":',h)[1:]:
        pw=re.search(r'"type":"(\w+)","power_rating":([\d.]+)',c); lu=re.search(r'"last_used_on":"([^"]*)"',c); g=re.findall(r'"connector_type":"([^"]*)"',c)
        ch.append([pw and pw[1],pw and float(pw[2]),len(g),g[0] if g else '',lu and lu[1]])
    f=lambda p:(re.search(p,h) or [None,None])[1]
    rec=dict(id=m[1],n=m[2],la=float(m[3]),lo=float(m[4]),ad=m[5],city=f(r'"station_city_name":"([^"]*)"'),acc=f(r'"station_access_type":"([^"]*)"'),av=f(r'"availability":"([^"]*)"\s*,"highest'),rate=f(r'"avg_review_rating":([\d.]+)'),nrev=f(r'"no_of_reviews":(\d+)'),time=f(r'"operational_time":"([^"]*)"'),ch=ch)
    nb=[(x[0],x[1],float(x[2]),float(x[3]),'"type":"DC"' in x[4]) for x in re.findall(r'"id":(\d+),"station_name":"([^"]*)","latitude":([\d.]+),"longitude":([\d.]+)(.*?)"access_type"',t[t.find('"nearByData"'):])]
    return i,rec,nb
CAP=int(sys.argv[1]); t0=time.time(); n=0
done=set(D); Q=[x for x in sys.argv[2:] if x not in done]
for v in D.values():
    for i,nm,la,lo,dc in v['nb']: seen[i]=(nm,la,lo,dc)
def score(i):
    nm,la,lo,dc=seen[i]; a,b=near(lo,la); return (0 if (a<3 or b<12) and dc else 1 if a<12 else 2 if a<40 or b<30 else 9, a)
while n<CAP and time.time()-t0<float(os.environ.get('TMAX','95')):
    have=np.array([[v['lo'],v['la']] for v in D.values()] or [[0,0]])*M; H=cKDTree(have)
    c=[i for i in seen if i not in done]; c.sort(key=score); good=[i for i in c if score(i)[0]==0]
    # off-road stations only help to cross gaps: take them when nothing fetched lies within 12 km
    gap=[i for i in c if 0<score(i)[0]<9 and H.query(np.array([seen[i][2],seen[i][1]])*M)[0]>12]
    batch=(Q+good+gap)[:16]; Q=Q[16:]
    if not batch: break
    done.update(batch)
    with ThreadPoolExecutor(4) as ex:
        for i,rec,nb in ex.map(one,batch):
            n+=1
            if rec: rec['nb']=nb; D[i]=rec
            for x in nb: seen[x[0]]=x[1:]
    json.dump(D,open('statiq.json','w'),ensure_ascii=False)
left=[i for i in seen if i not in done and score(i)[0]==0]
print('fetched',n,'total',len(D),'known',len(seen),'on-road DC left',len(left),round(time.time()-t0),'s')
