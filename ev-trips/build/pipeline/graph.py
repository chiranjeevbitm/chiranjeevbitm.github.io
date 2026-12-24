import pyarrow.parquet as pq, pyarrow.compute as pc, numpy as np, shapely, time, pickle
t0=time.time()
t=pq.read_table('seg.parquet',columns=['geometry','class','connectors','access_restrictions'])
t=t.combine_chunks()
g=shapely.from_wkb(t['geometry'].to_numpy(zero_copy_only=False))
cls=np.array(t['class'].to_pylist())
SP={'motorway':88,'trunk':72,'primary':52,'secondary':42,'tertiary':32}
sp=np.array([SP[c] for c in cls],float)
con=t['connectors'].chunk(0) if t['connectors'].num_chunks else t['connectors']
off=con.offsets.to_numpy(); fl=con.flatten(); ids=fl.field('connector_id'); at=fl.field('at').to_numpy()
d=ids.dictionary_encode(); node=d.indices.to_numpy(); N=len(d.dictionary)
# oneway + access from restrictions
n=len(g); fwd=np.ones(n,bool); bwd=np.ones(n,bool)
ar=t['access_restrictions'].to_pylist()
for i,l in enumerate(ar):
    if not l: continue
    for a in l:
        if a['access_type']!='denied': continue
        w=a.get('when') or {}
        if w.get('during') or w.get('vehicle') or w.get('using') or w.get('recognized'): continue
        md=w.get('mode')
        if md and not set(md)&{'vehicle','motor_vehicle','car'}: continue
        h=w.get('heading')
        if h=='forward': fwd[i]=False
        elif h=='backward': bwd[i]=False
        elif not a.get('between'): fwd[i]=bwd[i]=False
print('parsed',n,N,round(time.time()-t0),flush=True)
co,ci=shapely.get_coordinates(g,return_index=True)
R=111320.
dx=np.diff(co[:,0])*R*np.cos(np.radians(co[:-1,1])); dy=np.diff(co[:,1])*110574.
sl=np.hypot(dx,dy); same=ci[1:]==ci[:-1]; sl[~same]=0
length=np.bincount(ci[1:],weights=sl,minlength=n)
# edges between consecutive connectors
seg=np.repeat(np.arange(n),np.diff(off))
ok=seg[1:]==seg[:-1]
a=node[:-1][ok]; b=node[1:][ok]; s=seg[:-1][ok]; f0=at[:-1][ok]; f1=at[1:][ok]
L=(f1-f0)*length[s]
keep=(L>=0)&(a!=b); a,b,s,f0,f1,L=[x[keep] for x in(a,b,s,f0,f1,L)]
# node coords
import numpy as np
nx=np.zeros(N); ny=np.zeros(N)
p0=shapely.line_interpolate_point(g[s],f0,normalized=True); p1=shapely.line_interpolate_point(g[s],f1,normalized=True)
nx[a]=shapely.get_x(p0); ny[a]=shapely.get_y(p0); nx[b]=shapely.get_x(p1); ny[b]=shapely.get_y(p1)
np.savez('graph.npz',a=a,b=b,s=s,f0=f0,f1=f1,L=L,sp=sp[s],fwd=fwd[s],bwd=bwd[s],nx=nx,ny=ny,cls=cls[s])
pickle.dump(shapely.to_wkb(g),open('geom.pkl','wb'))
print('edges',len(a),round(time.time()-t0))
