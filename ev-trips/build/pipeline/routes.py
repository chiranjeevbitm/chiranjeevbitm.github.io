import numpy as np, scipy.sparse as sp, scipy.sparse.csgraph as cg, shapely, pickle, json, math, os, io, urllib.request, ssl
from shapely import wkb
from scipy.spatial import cKDTree
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
G=np.load('graph.npz'); a,b,s,f0,f1,L,spd,fwd,bwd,nx,ny=[G[k] for k in 'a b s f0 f1 L sp fwd bwd nx ny'.split()]
geom=pickle.load(open('geom.pkl','rb'))
P={'blr':(77.5946,12.9716),'hebbal':(77.592,13.046),'nelamangala':(77.392,13.098),'tumakuru':(77.120,13.330),'chitradurga':(76.405,14.215),'davangere':(75.93,14.44),'hubli':(75.150,15.325),'yellapur':(74.712,14.965),'ankola':(74.313,14.665),'karwar':(74.135,14.80),
'canacona':(74.045,15.01),'margao':(73.960,15.285),'panaji':(73.8300,15.4980),'belagavi':(74.545,15.875),'chorla':(74.125,15.640),'mollem':(74.228,15.375),'londa':(74.500,15.450),'dharwad':(75.02,15.475),'gokarna':(74.3190,14.5430),'honnavar':(74.444,14.28),'hospet':(76.390,15.265),'hampi':(76.4600,15.3350),
'mandya':(76.893,12.545),'srirangapatna':(76.6930,12.4230),'mysuru':(76.6552,12.3052),'hunsur':(76.290,12.306),'kushalnagar':(75.962,12.457),'madikeri':(75.7382,12.4244),'gundlupet':(76.684,11.808),'theppakadu':(76.585,11.582),'gudalur':(76.495,11.503),'ooty':(76.6950,11.4102),
'bathery':(76.2627,11.6656),'kalpetta':(76.0830,11.6103),'chikkaballapur':(77.727,13.430),'bagepalli':(77.796,13.784),'lepakshi':(77.6096,13.8036),
'kunigal':(77.025,13.023),'channarayapatna':(76.390,12.905),'hassan':(76.100,13.005),'belur':(75.8600,13.1629),'chikkamagaluru':(75.7720,13.3161),
'hosur':(77.830,12.735),'krishnagiri':(78.215,12.535),'uthangarai':(78.535,12.266),'tiruvannamalai':(79.067,12.231),'gingee':(79.417,12.252),'puducherry':(79.8306,11.9340),
'nh44':(78.16646,12.57644),'dharmapuri':(78.150,12.125),'salem':(78.115,11.670),'namakkal':(78.175,11.215),'karur':(78.070,10.940),'dindigul':(77.965,10.375),'madurai':(78.100,9.930),'ramnad':(78.835,9.365),'rameswaram':(79.3170,9.2880),
'kovilpatti':(77.865,9.175),'tirunelveli':(77.745,8.735),'thovalai':(77.5088,8.2285),'madurai2':(78.045,9.905),'nagercoil':(77.430,8.185),'kanyakumari':(77.5500,8.0800),
'avinashi':(77.268,11.193),'udumalpet':(77.247,10.585),'marayoor':(77.161,10.276),'munnar':(77.0595,10.0889),
'palakkad':(76.690,10.780),'thrissur':(76.265,10.515),'kochi':(76.312,9.985),'alappuzha':(76.330,9.500),'kollam':(76.590,8.890),'varkala':(76.7160,8.7330),
'kanakapura':(77.420,12.546),'malavalli':(77.060,12.386),'bluff':(77.168,12.294),'talakadu':(77.030,12.190),'kolar':(78.130,13.137),'chittoor':(79.100,13.217),'tirupati':(79.419,13.629),'gandikota':(78.2850,14.8130),
'shivamogga':(75.570,13.930),'thirthahalli':(75.240,13.690),'agumbe':(75.090,13.503),'vellore':(79.130,12.920),'kanchipuram':(79.700,12.834),'mahabalipuram':(80.192,12.617),
'sakleshpur':(75.785,12.942),'mangaluru':(74.856,12.880),'udupi':(74.752,13.341),'badami':(75.676,15.920),'batlagundu':(77.760,10.165),'kodaikanal':(77.489,10.238),
'trichy':(78.690,10.800),'thanjavur':(79.132,10.783),'karaikudi':(78.780,10.070),'kurnool':(78.040,15.828),'hyderabad':(78.4747,17.3616),
'pennagaram':(77.895,12.133),'hogenakkal':(77.7770,12.1190),'yercaud':(78.2090,11.7790),'rasipuram':(78.182,11.462),'karavalli':(78.333,11.336),'kollihills':(78.3870,11.2790),
'hdkote':(76.332,12.088),'kabini':(76.2720,11.9720),'kollegal':(77.110,12.153),'brhills':(77.1400,11.9930),'sagara':(75.030,14.167),'jog':(74.7930,14.2370),'haliyal':(74.755,15.328),'dandeli':(74.6180,15.2490),
'theni':(77.477,10.010),'thekkady':(77.1640,9.6050),'pollachi':(77.008,10.660),'aliyar':(76.968,10.488),'valparai':(76.9550,10.3270),'kushtagi':(76.190,15.756),'vijayapura':(75.7240,16.8300),
'villupuram':(79.490,11.940),'chidambaram':(79.693,11.399),'tharangambadi':(79.8500,11.0290),'mudigere':(75.640,13.133),'kalasa':(75.3560,13.2340)}
T={'mysuru':'blr srirangapatna mysuru','lepakshi':'blr lepakshi','chikkamagaluru':'blr hassan belur chikkamagaluru',
'coorg':'blr srirangapatna kushalnagar madikeri','ooty':'blr srirangapatna gundlupet theppakadu gudalur ooty','wayanad':'blr srirangapatna gundlupet kalpetta',
'puducherry':'blr krishnagiri tiruvannamalai puducherry','hampi':'blr hampi','gokarna':'blr hubli yellapur gokarna','goa':'blr hubli mollem panaji',
'munnar':'blr nh44 salem udumalpet munnar','rameswaram':'blr nh44 salem madurai rameswaram','kanyakumari':'blr nh44 salem madurai2 thovalai kanyakumari','varkala':'blr nh44 salem palakkad kochi alappuzha varkala',
'shivanasamudra':'blr kanakapura malavalli bluff talakadu','tirupati':'blr kolar chittoor tirupati','gandikota':'blr gandikota','agumbe':'blr tumakuru shivamogga thirthahalli agumbe',
'mahabalipuram':'blr krishnagiri vellore kanchipuram mahabalipuram','udupi':'blr hassan sakleshpur mangaluru udupi','badami':'blr hospet badami','kodaikanal':'blr nh44 salem dindigul batlagundu kodaikanal',
'thanjavur':'blr nh44 salem namakkal trichy thanjavur karaikudi','hyderabad':'blr bagepalli kurnool hyderabad',
'hogenakkal':'blr nh44 dharmapuri pennagaram hogenakkal','yercaud':'blr nh44 salem yercaud','kollihills':'blr nh44 salem rasipuram karavalli kollihills','sakleshpur':'blr hassan sakleshpur',
'kabini':'blr srirangapatna hdkote kabini','brhills':'blr kanakapura malavalli kollegal brhills','jog':'blr tumakuru shivamogga sagara jog','dandeli':'blr hubli dharwad haliyal dandeli','thekkady':'blr nh44 salem dindigul theni thekkady',
'valparai':'blr nh44 salem avinashi pollachi aliyar valparai','vijayapura':'blr hospet kushtagi vijayapura','tharangambadi':'blr krishnagiri tiruvannamalai villupuram chidambaram tharangambadi','kudremukh':'blr hassan belur mudigere kalasa'}
import sys
ONLY=sys.argv[1:]            # python3 routes.py goa hampi: only these, the rest is kept from routes.json
OLD=json.load(open('routes.json')) if ONLY else {}
if ONLY: T={k:T[k] for k in ONLY}
N=len(nx); w=L/1000/spd*60+ .02
A=np.concatenate([a[fwd],b[bwd]]);B=np.concatenate([b[fwd],a[bwd]]);W=np.concatenate([w[fwd],w[bwd]]);E=np.concatenate([np.nonzero(fwd)[0],-np.nonzero(bwd)[0]-1])
o=np.lexsort((W,B,A));A,B,W,E=A[o],B[o],W[o],E[o]; u=np.r_[True,(A[1:]!=A[:-1])|(B[1:]!=B[:-1])];A,B,W,E=A[u],B[u],W[u],E[u]
M=sp.csr_matrix((W,(A,B)),shape=(N,N))
nc,lab=cg.connected_components(M,directed=True,connection='strong');big=np.bincount(lab).argmax();ok=np.nonzero((lab==big)&(nx!=0))[0]
tree=cKDTree(np.c_[nx[ok]*.97,ny[ok]])
key=A.astype(np.int64)*N+B
def snap(p,major=False): return ok[tree.query([P[p][0]*.97,P[p][1]])[1]]
nodes={p:snap(p) for p in P}
for p in P:
    d=math.hypot((nx[nodes[p]]-P[p][0])*108,(ny[nodes[p]]-P[p][1])*110.6)
    if d>1.2: print('far snap',p,round(d,1))
def part(e,rev):
    g=wkb.loads(geom[s[e]]); l=shapely.ops.substring(g,f0[e],f1[e],normalized=True) if not(f0[e]==0 and f1[e]==1) else g
    c=np.array(l.coords); return c[::-1] if rev else c
import shapely.ops
cache={}
def leg(p,q):
    if (p,q) in cache: return cache[p,q]
    if p not in pred: pred[p]=cg.dijkstra(M,indices=nodes[p],return_predecessors=True,limit=900)[1]
    path=[nodes[q]]
    while path[-1]!=nodes[p]:
        path.append(pred[p][path[-1]])
        assert path[-1]>=0,(p,q)
    path=path[::-1]; cs=[]
    for x,y in zip(path[:-1],path[1:]):
        k=np.searchsorted(key,np.int64(x)*N+y); e=E[k]; cs.append(part(e,False) if e>=0 else part(-e-1,True))
    cache[p,q]=np.vstack(cs); return cache[p,q]
pred={}
starts={x for t in T.values() for x in t.split()[:-1]}
def dj(p): pred[p]=cg.dijkstra(M,indices=nodes[p],return_predecessors=True,limit=1500)[1]
with ThreadPoolExecutor(4) as ex: list(ex.map(dj,starts))
# elevation
Z=11; tiles={}
def tile(k):
    f=f'dem_{k[0]}_{k[1]}.png'
    if not os.path.exists('dem/'+f):
        r=urllib.request.urlopen(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{k[0]}/{k[1]}.png',timeout=30).read(); open('dem/'+f,'wb').write(r)
    im=np.asarray(Image.open('dem/'+f).convert('RGB')).astype(float); tiles[k]=im[...,0]*256+im[...,1]+im[...,2]/256-32768
os.makedirs('dem',exist_ok=True)
def px(c):
    n=2**Z*256; x=(c[:,0]+180)/360*n; r=np.radians(c[:,1]); y=(1-np.log(np.tan(r)+1/np.cos(r))/np.pi)/2*n; return x,y
def elev(c):
    x,y=px(c); xi,yi=x.astype(int),y.astype(int); ks=set(zip(xi//256,yi//256))-set(tiles)
    with ThreadPoolExecutor(24) as ex: list(ex.map(tile,ks))
    return np.array([tiles[i//256,j//256][j%256,i%256] for i,j in zip(xi,yi)])
def dist(c): return np.r_[0,np.cumsum(np.hypot(np.diff(c[:,0])*111.32*np.cos(np.radians(c[:-1,1])),np.diff(c[:,1])*110.574))]
out={}
for k,t in T.items():
    ps=t.split(); cs=[leg(p,q) for p,q in zip(ps[:-1],ps[1:])]
    marks=[0]; 
    for c in cs: marks.append(marks[-1]+dist(c)[-1])
    c=np.vstack(cs); d=dist(c); 
    q=np.arange(0,d[-1],.25); cc=np.c_[np.interp(q,d,c[:,0]),np.interp(q,d,c[:,1])]
    z=elev(cc); zs=np.convolve(np.pad(z,4,'edge'),np.ones(9)/9,'valid'); zs=np.maximum(zs,0)
    # despike: median
    out[k]=dict(ps=ps,marks=[round(m,1) for m in marks],xy=cc.round(5).tolist(),z=zs.round(0).tolist(),km=round(d[-1],1))
    up=np.clip(np.diff(zs),0,None).sum()
    print(k,round(d[-1]),'km',[f'{p}:{m:.0f}' for p,m in zip(ps,marks)],'climb',round(up),'max',round(zs.max()))
json.dump({**OLD,**out},open('routes.json','w'))
