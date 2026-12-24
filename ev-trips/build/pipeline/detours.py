"""Real extra kilometres for every place in finds.py, from the road graph (graph.npz) and routes.json. Writes $EV_WORK/detours.json."""
import json, os, sys, numpy as np, scipy.sparse as sp, scipy.sparse.csgraph as cg
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); from finds import F, ON
W = os.environ['EV_WORK']; G = np.load(f'{W}/graph.npz'); a, b, L, nx, ny = [G[k] for k in ('a', 'b', 'L', 'nx', 'ny')]; R = json.load(open(f'{W}/routes.json'))
M = np.array([108.4, 110.6]); N = len(nx); ok0 = nx != 0
o = np.lexsort((L, b, a)); a, b, L = a[o], b[o], L[o]; u = np.r_[True, (a[1:] != a[:-1]) | (b[1:] != b[:-1])]; a, b, L = a[u], b[u], L[u]/1000+1e-4
A = sp.csr_matrix((L, (a, b)), shape=(N, N)); A = A.maximum(A.T)
nc, lab = cg.connected_components(A, directed=False); ok = np.nonzero((lab == np.bincount(lab).argmax()) & ok0)[0]; T = cKDTree(np.c_[nx[ok], ny[ok]]*M)
assert not {i for l in ON.values() for i in l}-set(F)
XY = {i: (F[i][3], F[i][2]) for i in F}; ON = {t: list(l) for t, l in ON.items()}
for t, v in json.load(open(f'{W}/data.json'))['T'].items():       # the main places too, as 'p:<id>' (build_data.py writes data.json, so run it before and after)
    for p in v['places']: XY['p:'+p['id']] = (p['lon'], p['lat']); ON[t].append('p:'+p['id'])
ids = list(dict.fromkeys(i for l in ON.values() for i in l))
q = np.array([XY[i] for i in ids])*M; d0, n0 = T.query(q); D = {}
snap = {}
for t, r in R.items():
    p = np.array(r['xy'])*M; dd, j = T.query(p); snap[t] = (ok[j], dd)
for i, n, tail in zip(ids, ok[n0], d0*1.3):
    d = cg.dijkstra(A, directed=False, indices=n, limit=75)
    for t in ON:
        if i not in ON[t]: continue
        node, dd = snap[t]; e = d[node]+tail+dd; K = np.arange(len(e))*.25; best = (1e9, 0, 0)
        for w in range(0, 81, 4):          # leave at km j, come back on w/4 km later: same road or a loop
            x = e[:len(e)-w]+e[w:]-w*.25; j = int(x.argmin())
            if x[j] < best[0]-(.8 if w else 0): best = (float(x[j]), float(K[j]), float(K[j+w]))
        D.setdefault(t, {})[i] = [round(max(0, best[0]), 1), round(best[1], 1), round(best[2], 1)]
json.dump(D, open(f'{W}/detours.json', 'w'))
for t in D: print(t, ' '.join(f"{i}:{v[1]:.0f}{'-%.0f' % v[2] if v[2] != v[1] else ''}+{v[0]:.0f}" for i, v in sorted(D[t].items(), key=lambda x: x[1][1])))
