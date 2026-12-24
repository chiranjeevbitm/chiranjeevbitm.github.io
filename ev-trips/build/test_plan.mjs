import {TRIPS} from '../data.js'; import {plan} from '../planner.js';
let bad = 0;
for(const range of [400, 360]) for(const id in TRIPS) for(const back of [false, true]){
  const p = plan(id, {back, range});
  if(!p.ok || p.tight) bad++;
  for(const s of p.stops) if(s.arrive < (p.tight ? 10 : 20)-1e-6 || s.leave > 80 || s.backups.length < 3) { bad++; console.log('  !! rule broken', id, s.name); }
  if(p.ok && p.arrive < (p.tight ? 10 : 20)-1e-6) bad++;
  console.log(range, back ? 'back' : 'out ', id.padEnd(14), p.ok ? (p.tight ? 'TIGHT' : 'ok') : 'NO PLAN', 'start', Math.round(p.start), p.stops.map(s => `${Math.round(s.km)}km ${s.op||'?'} ${s.kw}kW ${s.side} ${Math.round(s.arrive)}>${s.leave} ${s.minutes}m [${s.strength} ${s.backups.length}]`).join(' | '), 'arrive', Math.round(p.arrive ?? 0));
}
console.log(bad ? `${bad} problem(s)` : 'all plans keep 20-80% with at least three backups');
process.exitCode = bad ? 1 : 0;
