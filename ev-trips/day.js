// The day by the clock: driving, chosen stops, charging and nights. No DOM here, so build/test_plan.mjs can run it in Node.
import {TRIPS, FINDS} from './data.js';
import {geo, crow} from './planner.js';

export const KINDS = {food:'Food', craft:'Crafts', view:'Views', temple:'Temples', history:'History', nature:'Nature', fun:'Fun'};
const NEAR_END = 12;                 // within this many km of the finish a place counts as "once you are there"

// everything you can add to a trip, in travel order: the main places and the finds
export function options(id, back = false){
  const t = TRIPS[id], K = t.km, km = k => back ? K-k : k, side = s => back ? (s === 'L' ? 'R' : 'L') : s;
  const a = t.places.map(q => ({key:'p:'+q.id, id:q.id, main:true, n:q.n, kind:'', lat:q.lat, lon:q.lon, min:q.h*60, hours:'', closed:'', t:q.t, tip:q.tip, km:km(q.km), off:q.off, side:side(q.s), x:q.x, ref:q}));
  for(const [f, k, off, s, x] of t.finds){ const v = FINDS[f]; a.push({key:f, id:f, n:v[0], kind:v[1], lat:v[2], lon:v[3], min:v[4], hours:v[5], closed:v[6], t:v[7], act:v[8], tip:v[9], km:km(k), off, side:side(s), x}); }
  for(const o of a){ o.there = back ? o.km < NEAR_END : o.km > K-NEAR_END; }
  return a.sort((p, q) => p.km-q.km);
}

const span = h => h.split(',').filter(Boolean).map(r => r.split('-').map(Number));
export const isOpen = (o, minute, day) => { if(day != null && o.closed.includes(day)) return false; const s = span(o.hours); return !s.length || s.some(([a, b]) => minute >= a*60-10 && minute <= b*60-Math.min(20, o.min)); };
// next moment on the same day when the place opens, or null
export const opensAt = (o, minute) => { for(const [a] of span(o.hours)) if(a*60 > minute) return a*60; return null; };

const climbTo = {};
function drive(id, back){            // minutes of driving from the start to each half kilometre: 56 km/h, slower on climbs
  const k = id+back; if(climbTo[k]) return climbTo[k]; const g = geo(id), n = g.n, u = new Float64Array(n);
  for(let i = 1; i < n; i++){ const a = back ? n-i : i-1, b = back ? n-1-i : i; u[i] = u[i-1]+.5/56*60+Math.max(0, g.z[b]-g.z[a])/1000*22; }
  return climbTo[k] = u;
}

/* p: the plan. picks: chosen options. start '05:30'. until: hour after which you stop for the night, 0 to drive through. date: 'YYYY-MM-DD' or ''. */
export function day(p, picks, {start = '05:30', until = 20, date = ''} = {}){
  const u = drive(p.id, p.back), at = k => { const f = Math.max(0, Math.min(u.length-1.001, k*2)), i = f|0; return u[i]+(u[i+1]-u[i])*(f-i); };
  const [h, m] = start.split(':').map(Number), t0 = h*60+m, dow = date ? new Date(date+'T12:00').getDay() : null, wk = t => dow == null ? null : String((dow+Math.floor(t/1440))%7);
  const todo = [...p.stops.map(s => ({type:'charge', km:s.km, ref:s, min:s.minutes+10})), ...picks.filter(o => !o.there).map(o => ({type:'stop', km:o.km, ref:o, min:o.min, go:o.x*1.5})), {type:'end', km:p.km, min:0}].sort((a, b) => a.km-b.km || (a.type === 'end' ? 1 : b.type === 'end' ? -1 : 0));
  const towns = [...TRIPS[p.id].towns.map(([k, n]) => ({km:p.back ? p.km-k : k, n}))].sort((a, b) => a.km-b.km);
  const ev = [{type:'start', km:0, t:t0, to:t0}]; let t = t0, k = 0, nights = 0, fresh = true;
  for(const e of todo){
    let go = at(e.km)-at(k)+(e.go||0)/2;
    // too late to get there: sleep in the last town you can reach. 45 minutes over is accepted for the finish.
    if(until && !fresh){ const lim = Math.floor(t/1440)*1440+until*60, slack = e.type === 'end' ? 45 : 0;
      if(t+go > lim+slack || e.type === 'stop' && t+go+e.min/2 > lim){
        const c = towns.filter(w => w.km > k+2 && w.km < e.km-3 && t+at(w.km)-at(k) <= lim).at(-1), last = ev.at(-1), here = c || {km:k, n:last.ref?.town || last.ref?.n || ''};
        t += at(here.km)-at(k); k = here.km; nights++; const up = (Math.floor(t/1440)+(t%1440 < t0 ? 0 : 1))*1440+t0; ev.push({type:'night', km:k, n:here.n, t, to:up}); t = up; go = at(e.km)-at(k)+(e.go||0)/2; } }
    t += go; const o = {type:e.type, km:e.km, ref:e.ref, t, to:t+e.min, go:e.go||0};
    if(e.type === 'stop'){ const mn = t%1440, open = isOpen(e.ref, mn, wk(t)); if(!open) o.shut = wk(t) != null && e.ref.closed.includes(wk(t)) ? 'day' : 'hour'; }
    ev.push(o); t = o.to+(e.go||0)/2; k = e.km; fresh = false;
  }
  const clock = q => { let a = ev[0]; for(const e of ev){ if(e.km < q-.01) a = e; else break; } return a.to+(a.go||0)/2+at(q)-at(a.km); };
  return {ev, clock, nights, end:ev.at(-1).t, date};
}

// a sensible first choice: things you like, small detours, open when you pass, not too close together
export function suggest(id, back, p, {kinds = [], max = 10, ...set}){
  const all = options(id, back).filter(o => !o.main && o.x <= max && (!kinds.length || kinds.includes(o.kind))), out = [], base = day(p, [], set), n = Math.max(1, Math.min(4, 1+Math.floor(p.km/170)));
  const dow = set.date ? new Date(set.date+'T12:00').getDay() : null;
  const score = o => { const t = base.clock(o.km), mn = t%1440, meal = o.kind === 'food' && (mn > 400 && mn < 600 || mn > 710 && mn < 880 || mn > 1130 && mn < 1270); return (isOpen(o, mn+15, dow == null ? null : String((dow+Math.floor(t/1440))%7)) ? 0 : -100)+(meal ? 14 : o.kind === 'food' ? -12 : 0)-o.x*1.1-Math.max(0, o.min-60)*.12-out.filter(q => q.kind === o.kind).length*14-(mn > 1110 || mn < 330 ? 60 : 0); };
  const road = all.filter(o => !o.there && o.km > 15);
  while(out.length < n){ const c = road.filter(o => !out.some(q => Math.abs(q.km-o.km) < 40)).map(o => [score(o), o]).sort((a, b) => b[0]-a[0])[0]; if(!c || c[0] < -45) break; out.push(c[1]); }
  for(let i = 0; i < 4; i++){        // the stops themselves shift the clock: drop what is now shut and try the next best
    const d = day({...p, stops:p.stops}, out, set), shut = d.ev.find(e => e.shut); if(!shut) break;
    out.splice(out.indexOf(shut.ref), 1); road.splice(road.indexOf(shut.ref), 1);
    const c = road.filter(o => !out.some(q => Math.abs(q.km-o.km) < 40)).map(o => [score(o), o]).sort((a, b) => b[0]-a[0])[0]; if(c && c[0] > -45) out.push(c[1]);
  }
  const there = options(id, back).filter(o => !o.main && o.there && o.x <= Math.max(max, 20) && (!kinds.length || kinds.includes(o.kind))), pick = []; for(let i = 0; i < 3; i++){ const c = there.filter(o => !pick.includes(o)).map(o => [-o.x*.8-pick.filter(q => q.kind === o.kind).length*20-Math.max(0, o.min-90)*.1, o]).sort((a, b) => b[0]-a[0])[0]; if(c) pick.push(c[1]); }
  return [...out.sort((a, b) => a.km-b.km), ...(back ? [] : pick)];
}

// what to do while the car charges: finds close to the plug, food first
export const beside = (id, back, s) => options(id, back).filter(o => !o.main && !o.there).map(o => ({o, d:crow(s.lat, s.lon, o.lat, o.lon)})).filter(x => x.d < 7).sort((a, b) => (b.o.kind === 'food')-(a.o.kind === 'food') || a.d-b.d).slice(0, 2);
