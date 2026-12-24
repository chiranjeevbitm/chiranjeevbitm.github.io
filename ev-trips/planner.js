// Battery and charging-stop planner. No DOM here, so build/test_plan.mjs can run it in Node.
import {CH, TRIPS} from './data.js';

export const CAP = 55;               // kWh, Curvv EV 55
const UP = 6.2, DOWN = 3.3;          // kWh per 1,000 m climbed, and won back per 1,000 m descended (about 2 tonnes loaded)
export const FLOOR = 20, CEIL = 80;

export const charger = i => { const c = CH[i]; return {i, name:c[0], op:c[1], kw:c[2], guns:c[3], ac:c[4], lat:c[5], lon:c[6], town:c[7], seen:c[8], src:c[9], url:c[10], price:c[11], sure:c[12], priced:c[13], pnote:c[14], rating:c[15], reviews:c[16]}; };

export const crow = (a, b, c, d) => Math.hypot((c-a)*110.9, (d-b)*111.32*Math.cos(a*Math.PI/180));
const cache = {};
export function geo(id){              // decoded road: points every 0.5 km
  if(cache[id]) return cache[id];
  const t = TRIPS[id], n = t.z.length, lon = new Float64Array(n), lat = new Float64Array(n);
  let x = 0, y = 0;
  for(let i = 0; i < n; i++){ x += t.g[2*i]; y += t.g[2*i+1]; lon[i] = x/1e4; lat[i] = y/1e4; }
  return cache[id] = {lon, lat, z:t.z, n, km:t.km};
}
export const at = (arr, km) => { const f = Math.max(0, Math.min(arr.length-1.0001, km*2)), i = f|0; return arr[i] + (arr[i+1]-arr[i])*(f-i); };

// running total of battery % used from the start, for one direction and one full-charge range
function usage(id, back, range, extra = []){
  const g = geo(id), u = new Float64Array(g.n);
  for(let i = 1; i < g.n; i++){
    const a = back ? g.n-i : i-1, b = back ? g.n-1-i : i, dz = g.z[b]-g.z[a];
    u[i] = u[i-1] + (0.5*CAP/range + (dz > 0 ? dz*UP : dz*DOWN)/1000)/CAP*100;
  }
  // detours: the extra kilometres are spent where you leave the road
  for(const {km, add} of extra) if(add > 0) for(let i = Math.max(1, Math.ceil(km*2)); i < g.n; i++) u[i] += add*100/range;
  return u;
}
const power = (soc, kw) => Math.min((kw||25)*.93, soc < 35 ? 58 : 58-(soc-35)*20/45);   // fits 10-80% in about 47 min on a fast unit
export function minutes(from, to, kw){ let m = 0; for(let s = from; s < to; s++) m += CAP/100/power(s, kw)*60; return m; }

// ---- good and cheap chargers first
export const units = (from, to) => (to-from)/100*CAP*1.05;             // kWh you pay for; about 5% is lost as heat on the way into the battery
export const cost = (from, to, price) => units(from, to)*price;
export const perHour = kw => units(20, 80)/1.05/minutes(20, 80, kw)*60; // kWh the Curvv takes in an hour at this charger, on average from 20 to 80%
const GUESS = 24, CHEAP = 21, badly = c => c.reviews >= 5 && c.rating < 4;
export const isGood = c => c.kw >= 50 && c.guns >= 2 && (c.off ?? 0) <= 3 && c.seen >= '2025-06' && !badly(c);
export const isCheap = c => c.price > 0 && c.price <= CHEAP && !badly(c);
export const rank = c => isGood(c) ? (isCheap(c) ? 0 : 1) : isCheap(c) ? 2 : 3;   // 0 good and cheap, 1 good, 2 cheap, 3 the rest
// price and quality as minutes: four rupees saved are worth a minute, trouble at the charger costs time
const worth = (c, kWh) => ((c.price || GUESS)-16)*kWh/4 + (c.price ? 0 : 6) + (isGood(c) ? 0 : 10) + (badly(c) ? 40 : 0) - (c.rating >= 4.4 && c.reviews >= 20 ? 6 : 0) - (c.guns >= 4 ? 4 : 0) + (c.op ? 0 : 6);

export function plan(id, {back = false, range = 400, start = 80, extra = []} = {}){
  const t = TRIPS[id], K = t.km, u = usage(id, back, range, extra), use = (a, b) => at(u, b)-at(u, a);
  const all = t.near.map(([km, off, side, i]) => ({km:back ? K-km : km, off, side:back ? (side === 'L' ? 'R' : 'L') : side, ...charger(i)})).sort((a, b) => a.km-b.km);
  const by = (c, r) => all.filter(o => o.i !== c.i && Math.abs(o.km-c.km) <= r);
  const destNear = t.near.some(n => K-n[0] < 15) || t.dest.some(d => d[0] <= 32);
  if(back && !destNear){ const out = plan(id, {range, start}); start = Math.max(20, Math.min(80, out.arrive-3)); }
  // few chargers at the far end: prefer to arrive with more, and fill the last stop to 80%
  const local = new Set([...t.near.filter(n => K-n[0] < 10).map(n => n[3]), ...t.dest.filter(d => d[0] <= 10).map(d => d[1])].filter(i => CH[i][2] >= 24)), weak = !back && local.size < 3;
  const c = all.filter(x => x.kw >= 24 && x.km > 5 && x.km < K-3);
  const run = floor => {
    const best = c.map(() => ({cost:Infinity}));
    const stopCost = (x, arr) => 22 + minutes(arr, CEIL, x.kw) + x.off*3 + (x.side === 'R' ? 6 : 0) + (x.guns === 1 ? 9 : 0) + [55, 24, 6, 0][Math.min(3, by(x, 15).length)]*(arr >= 45 ? .5 : 1) + Math.max(0, 3-by(x, 45).length)*70 + worth(x, units(arr, CEIL));
    const last = a => weak ? (local.size ? Math.max(0, 45-a)*2.2 : Math.max(0, 55-a)*7) : Math.max(0, 28-a)*.5;
    let end = {cost:Infinity};
    for(let i = 0; i <= c.length; i++){
      const to = i < c.length ? c[i].km : K, set = (cost, prev, arr) => { const o = i < c.length ? best[i] : end; if(cost < o.cost) Object.assign(o, {cost, prev, arr}); };
      const a0 = start-use(0, to);
      if(a0 >= floor) set(i < c.length ? (a0 < CEIL-8 ? stopCost(c[i], a0) : Infinity) : last(a0), -1, a0);
      for(let j = 0; j < i; j++){
        if(best[j].cost === Infinity) continue;
        const a = CEIL-use(c[j].km, to); if(a < floor || (i < c.length && a > CEIL-12)) continue;
        set(best[j].cost + (i < c.length ? stopCost(c[i], a) : last(a)), j, a);
      }
    }
    if(end.cost === Infinity) return null;
    const st = []; for(let j = end.prev; j >= 0; j = best[j].prev) st.unshift({...c[j], arrive:best[j].arr, leave:CEIL});
    return {st, arrive:end.arr};
  };
  let r = run(FLOOR), tight = false;
  if(!r){ r = run(10); tight = true; }
  if(!r) return {ok:false, extra, id, back, range, start, km:K, stops:[], all, use, soc:km => start-use(0, km)};
  const {st} = r; let arrive = r.arrive;
  if(st.length){                      // the last stop only needs enough for the rest of the way
    const s = st[st.length-1], need = use(s.km, K)+FLOOR+(back ? 5 : 15);
    s.leave = Math.min(CEIL, Math.max(Math.ceil(need/5)*5, Math.ceil(s.arrive/5)*5+10));
    arrive = s.leave-use(s.km, K);
  }
  for(const s of st){
    const o = by(s, 45).map(x => ({...x, gap:x.km-s.km, arrive:s.arrive-(x.km > s.km ? use(s.km, x.km) : (s.km-x.km)*100/range)})).filter(x => x.arrive >= 8 && x.kw !== 0);
    o.sort((a, b) => Math.abs(a.gap)+a.off*2-Math.abs(b.gap)-b.off*2);
    s.close = o.filter(x => Math.abs(x.gap) <= 15).length;
    if(s.close < 3){                    // look off the road too: straight distance x 1.3 is a fair guess at the drive
      const on = new Set(all.map(x => x.i));
      const side = CH.map((c, i) => [i, 1.3*crow(s.lat, s.lon, c[5], c[6])]).filter(([i, d]) => !on.has(i) && d <= 45 && CH[i][2] >= 24)
        .sort((a, b) => a[1]-b[1]).slice(0, 4).map(([i, d]) => ({...charger(i), detour:d, gap:d, off:0, arrive:s.arrive-d*100/range})).filter(x => x.arrive >= 8);
      s.close += side.filter(x => x.detour <= 15).length; o.push(...side); o.sort((a, b) => Math.abs(a.gap)-Math.abs(b.gap));
    }
    // which four: the nearest one always, then near, good and cheap ones. In the list the good and cheap come first
    const dist = x => Math.abs(x.gap)+x.off*2, w = new Map(o.map(x => [x, dist(x)*1.1+worth(x, 25)*.5])), first = o[0];
    s.backups = first ? [first, ...o.slice(1).sort((a, b) => w.get(a)-w.get(b)).slice(0, 3)].sort((a, b) => rank(a)-rank(b) || dist(a)-dist(b)) : [];
    s.strength = s.close >= 3 ? 'strong' : s.close >= 1 && o.length >= 3 ? 'good' : o.length >= 2 ? 'spread' : 'thin';
    if((s.close < 1 || weak) && s === st[st.length-1]){ s.leave = CEIL; arrive = s.leave-use(s.km, K); }   // nothing close by: fill to 80%
    s.minutes = Math.round(minutes(s.arrive, s.leave, s.kw)); s.units = units(s.arrive, s.leave); s.cost = s.price ? s.units*s.price : null;
  }
  const soc = km => { let s = start, k = 0; for(const x of st){ if(x.km > km) break; s = x.leave; k = x.km; } return s-use(k, km); };
  const climb = (() => { const z = geo(id).z; let m = 0; for(let i = 1; i < z.length; i++) m += Math.max(0, back ? z[i-1]-z[i] : z[i]-z[i-1]); return m; })();
  const more = extra.reduce((a, e) => a+e.add, 0), drive = K/56*60 + climb/1000*22 + more*1.5;
  return {ok:true, extra, more, tight, weak, id, back, range, start, km:K, stops:st, arrive, all, use, soc, climb, drive, charge:st.reduce((a, s) => a+s.minutes, 0), units:st.reduce((a, s) => a+s.units, 0), cost:st.reduce((a, s) => a+(s.cost ?? s.units*GUESS), 0)};
}
