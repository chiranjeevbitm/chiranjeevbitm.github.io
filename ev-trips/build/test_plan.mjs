import {TRIPS, FINDS, CH} from '../data.js'; import {plan, rank} from '../planner.js'; import {options, day, suggest, isOpen} from '../day.js';
// Roads where a stop has fewer than three other fast chargers in reach at 360 km. The page says so in its warnings.
const THIN = {gandikota:2};
let bad = 0; const fail = (...a) => { bad++; console.log('  !!', ...a); }, quiet = process.argv.includes('-q');
const rules = (p, what) => {
  if(!p.ok || p.tight) return fail('no safe plan', what);
  for(const s of p.stops) if(s.arrive < 20-1e-6 || s.leave > 80 || s.backups.length < (p.range < 400 && THIN[p.id] || 3)) fail('rule broken', what, s.name, Math.round(s.arrive), s.backups.length);
  for(const s of p.stops){ if(!(s.minutes > 0 && s.units > 0 && (s.price ? s.price >= 8 && s.price <= 40 && s.cost > 0 : s.cost === null))) fail('price or cost', what, s.name, s.price, s.cost);
    if(s.backups.some((b, i) => i && rank(b) < rank(s.backups[i-1]))) fail('good and cheap backups are not first', what, s.name);
    if(s.reviews >= 5 && s.rating < 4) fail('badly rated stop', what, s.name, s.rating); }
  if(p.arrive < 20-1e-6) fail('arrives low', what);
  if(Math.abs(p.soc(p.km)-p.arrive) > .6) fail('battery curve and plan differ', what, p.soc(p.km), p.arrive);
};
for(const range of [400, 360]) for(const id in TRIPS) for(const back of [false, true]){
  const p = plan(id, {back, range}); rules(p, `${id} ${back ? 'back' : 'out'} ${range}`);
  if(!quiet) console.log(range, back ? 'back' : 'out ', id.padEnd(14), 'start', Math.round(p.start), p.stops.map(s => `${Math.round(s.km)}km ${s.op||'?'} ${s.kw}kW ${s.side} ${Math.round(s.arrive)}>${s.leave} ${s.minutes}m [${s.strength} ${s.backups.length}]`).join(' | '), 'arrive', Math.round(p.arrive ?? 0));
}
// with stops picked for the traveller, small and large detours
for(const max of [3, 10, 25, 999]) for(const id in TRIPS) for(const back of [false, true]){
  const p0 = plan(id, {back}), set = {start:'05:30', until:20, date:'2027-02-05'}, pick = suggest(id, back, p0, {max, ...set}), road = pick.filter(o => !o.there), extra = road.map(o => ({km:o.km, add:o.x})), p = plan(id, {back, extra}), what = `${id} ${back ? 'back' : 'out'} with ${road.map(o => o.id)}`;
  rules(p, what); const d = day(p, pick, set), one = plan(id, {back});
  if(pick.some(o => o.x > (o.there ? Math.max(max, 20) : max))) fail('detour too long', what);
  let t = -1, k = -1; for(const e of d.ev){ if(e.t < t-.01 || e.km < k-.01 || e.to < e.t) fail('time runs backwards', what, e.type, e.t, t); t = e.to; k = e.km; if(e.type !== 'start' && e.type !== 'night' && e.t%1440 > 20*60+46) fail('driving after eight', what, e.type, e.t%1440/60); }
  if(Math.abs(d.clock(p.km)-d.end) > 1) fail('clock and day differ', what, d.clock(p.km), d.end);
  if(max === 10 && !back && !quiet) console.log(id.padEnd(15), d.ev.map(e => `${String(Math.floor(e.t/60)%24).padStart(2, 0)}:${String(Math.floor(e.t%60)).padStart(2, 0)} ${e.ref?.n || e.ref?.name || e.n || e.type}${e.shut ? ' (SHUT)' : ''}`).join(' > '), '| there:', pick.filter(o => o.there).map(o => o.id).join(' '));
}
for(const id in TRIPS){ if(!TRIPS[id].own || TRIPS[id].finds.length < 7) fail('few finds', id); for(const o of options(id)) if(!(o.x >= 0 && o.x < 400)) fail('odd detour', id, o.key, o.x); }
for(const [k, v] of Object.entries(FINDS)) for(const r of v[5].split(',').filter(Boolean)){ const [a, b] = r.split('-').map(Number); if(!(a < b && b <= 24)) fail('hours', k, v[5]); }
if(!isOpen({hours:'7-13,16-20', closed:'1', min:30}, 17*60, '2') || isOpen({hours:'7-13,16-20', closed:'1', min:30}, 14*60, '2') || isOpen({hours:'', closed:'1', min:30}, 600, '1')) fail('opening hours');
console.log(bad ? `${bad} problem(s)` : `${Object.keys(TRIPS).length} trips, ${Object.keys(FINDS).length} finds, ${CH.length} chargers: all plans keep 20-80% with their backups`);
process.exitCode = bad ? 1 : 0;
