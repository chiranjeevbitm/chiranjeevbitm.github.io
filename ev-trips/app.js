import {TRIPS} from './data.js';
import {plan, geo, at, charger} from './planner.js';
import {KINDS, options, day, suggest, beside, isOpen} from './day.js';
import {PH} from './photos.js';
import {SRC, SMALL} from './sources.js';

const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const store = {get:(k, d) => { try { return JSON.parse(localStorage.getItem('ev-'+k)) ?? d; } catch { return d; } }, set:(k, v) => { try { localStorage.setItem('ev-'+k, JSON.stringify(v)); } catch {} }};
const S = Object.assign({range:400, start:80, time:'05:30', until:20, date:'', kinds:[], far:10}, store.get('set', {})); let id, back = false, p, opts = [], mine = [], D8, W3 = null, filt = 'all', stopping = null, speed = 1;
const r0 = Math.round, km = n => `${r0(n)} km`, dur = m => { m = r0(m/5)*5; const h = m/60|0; return h ? `${h} h${m%60 ? ' '+m%60+' min' : ''}` : `${m} min`; };
const nav = c => `https://www.google.com/maps/dir/?api=1&destination=${c.lat},${c.lon}&travelmode=driving`;
const ext = (u, t, c = '') => `<a ${c ? `class="${c}" ` : ''}href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
const op = c => c.op || c.name, title = c => c.op && !c.name.toLowerCase().includes(c.op.toLowerCase()) ? `${c.op}, ${c.name}` : c.name;
const spec = c => [c.kw ? `${c.kw} kW` : 'power not listed', c.guns ? `${c.guns} ${c.guns > 1 ? 'guns' : 'gun'}` : ''].filter(Boolean).join(', ');
const seen = c => { const [y, m] = (c.seen||'').split('-'); return y ? new Date(y, m-1).toLocaleDateString('en-IN', {month:'short', year:'numeric'}) : ''; };
const off = o => o < .15 ? 'on the road' : o < 1 ? `${r0(o*10)*100} m off the road` : `${o.toFixed(1)} km off the road`;
const hrs = h => h < 1 ? `${h*60} min` : h % 1 ? `${h} hours` : `${h} ${h > 1 ? 'hours' : 'hour'}`;
const LR = s => s === 'L' ? 'left' : 'right';

// the clock comes from day.js: driving at 56 km/h, slower on climbs, your stops, charging and nights
const clock = k => D8.clock(k), when = () => ({start:S.time, until:S.until, date:S.date}), myKey = () => `stops-${id}${back ? '-back' : ''}`;
const place0 = t => t.to, extraKm = o => o.x <= 1 ? (o.there ? 'in or near town' : 'right on your way') : o.there ? `${o.x} km there and back` : `${o.x} km extra driving`;
const mins = m => m < 90 ? `${m} min` : m%60 ? `${Math.floor(m/60)} h ${m%60} min` : `${m/60} hours`;
const h12 = h => { const m = r0(h*60)%60, a = Math.floor(h)%24; return `${a%12||12}${m ? ':'+String(m).padStart(2, 0) : ''} ${a < 12 ? 'am' : 'pm'}`; }, DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hoursOf = o => [o.hours && o.hours.split(',').map(r => r.split('-').map(Number).map(h12).join(' to ')).join(', '), o.closed && 'closed on '+[...o.closed].map(d => DAYS[d]).join(' and ')].filter(Boolean).join('; ');
const hhmm = t => { const d = Math.floor(t/1440); t = r0(t/5)*5%1440; return new Date(2000, 0, 1, t/60|0, t%60).toLocaleTimeString('en-IN', {hour:'numeric', minute:'2-digit'})+(d ? `, day ${d+1}` : ''); };
const NAME = {strong:'Strong backup', good:'Good backup', spread:'Backups are spread out', thin:'Thin backup'};

function draw(scene = true){
  const t = TRIPS[id]; opts = options(id, back); { const k = store.get(myKey(), []); mine = opts.filter(o => k.includes(o.key)); }
  const road1 = mine.filter(o => !o.there); p = plan(id, {back, range:S.range, start:S.start, extra:road1.map(o => ({km:o.km, add:o.x}))}); p.mine = new Set(mine.map(o => o.key)); p.options = opts; D8 = day(p, mine, when()); p.hour = k => clock(k)/60;
  const from = back ? t.to : 'Bengaluru', to = back ? 'Bengaluru' : t.to;
  document.title = `${t.name}, EV trip from Bengaluru`; $('#name').textContent = t.name; $('#line').textContent = t.line; $('#why').textContent = t.why;
  $('#facts').textContent = `${km(t.km)} each way, ${t.days} ${t.days > 1 ? 'days' : 'day'}, best ${t.season.replace(/^[A-Z](?=ll year)/, c => c.toLowerCase())}`;
  document.querySelectorAll('[data-back]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.back === '1') === back));
  $('#range').value = S.range; $('#rv').textContent = `${S.range} km`; $('#start').value = S.start; $('#time').value = S.time; $('#until').value = S.until; $('#date').value = S.date; $('#far').value = S.far;
  const n = p.stops.length, end = clock(p.km), more = p.more ? ` plus ${p.more} km for your ${road1.length > 1 ? 'detours' : 'detour'}` : '';
  $('#sum').textContent = !p.ok ? `With this range there is no safe plan on this road${mine.length ? ' with the stops you chose. Remove the longest detour,' : '.'} ${mine.length ? 'raise' : 'Raise'} the range or start fuller.` : `${from} to ${to}: ${km(p.km)}${more}, ${n ? `${n} charging ${n > 1 ? 'stops' : 'stop'} (${p.charge} min plugged in)` : 'no charging on the way'}, ${D8.nights ? `${D8.nights > 1 ? D8.nights+' nights' : 'one night'} on the road, ` : ''}reaching around ${hhmm(end)} with ${r0(p.arrive)}% left.`;
  $('#note2').textContent = `${back ? (p.start < 79 ? `Starts at ${r0(p.start)}%, because no fast charger is listed in ${from}. ` : `Assumes you charged to ${S.start}% in ${from}. `) : ''}Times are driving at a 56 km/h average plus charging${road1.length ? ' and the stops you chose' : ''}. Add meals and heavy traffic.${p.weak ? ` Fewer than three fast chargers are listed within 10 km of the finish, so the last stop fills to 80%.` : ''}`;
  $('#cap').textContent = `Battery along the road. The shaded band is 20 to 80%${S.start > 80 && !back ? '; only the first leg starts above it' : ''}.`;
  $('#stops').innerHTML = (p.tight ? '<li class="alarm">At this range one leg drops below 20%. The plan keeps at least 10%. Leave with more charge or drive slower.</li>' : '')+(p.stops.map(stopCard).join('') || `<li class="alarm">You can reach ${esc(to)} without charging. Charge at the other end before you start back.</li>`);
  chart(); finds(t, to); hours(from, to); road(); places(); rest(t, from, to); dock(); if(W3 && scene) W3.setPlan(p);
}
function stopCard(s, i){
  const why = {strong:'There are three or more other fast chargers within about 15 km.', good:'One or two others are close; the rest are further along.', spread:'Other chargers exist, but you may have to drive a while. Phone ahead.', thin:'Few alternatives here. Phone ahead and do not arrive low.'}[s.strength];
  return `<li class="stop"><div class="kmst"><b>${r0(s.km)}</b><small>km<br>around ${hhmm(clock(s.km))}</small></div><div>
  <span class="state ${s.strength}">${NAME[s.strength]}</span><h3>${esc(title(s))}</h3>
  <p class="big">${spec(s)}. On your ${LR(s.side)}, ${off(s.off)}${s.side === 'R' ? '; you may need a U-turn' : ''}.</p>
  <p>Arrive with ${r0(s.arrive)}%, charge to ${s.leave}% in about ${s.minutes} minutes. ${s.town ? esc(s.town)+'. ' : ''}Listing dated ${seen(s) || 'unknown'}. ${ext(nav(s), 'Navigate', 'nav')}</p>
  ${beside(id, back, s).map(({o, d}) => `<p class="while"><b>While it charges:</b> ${esc(o.n)}, ${d < 1 ? 'a short walk away' : `about ${r0(d)} km away`}. ${esc(o.act)}</p>`).join('')}<p style="margin-top:12px">If it is busy or broken: ${why}</p>
  <table class="bk"><thead><tr><th>Backup</th><th class="op">Power</th><th>Where</th><th>Go</th></tr></thead><tbody>${s.backups.map(b => `<tr><td><b>${esc(title(b))}</b><small>${seen(b) ? 'listing dated '+seen(b) : ''}</small></td><td class="op">${spec(b)}</td><td>${b.detour ? `about ${r0(b.detour)} km away, off your road` : Math.abs(b.gap) < 1 ? 'same place' : `${km(Math.abs(b.gap))} ${b.gap > 0 ? 'further on' : 'back'}`}<small>${b.detour ? '' : `on the ${LR(b.side)}, `}reach with ${r0(b.arrive)}%</small></td><td>${ext(nav(b), 'Navigate', 'nav')}</td></tr>`).join('')}</tbody></table></div></li>`; }

function chart(){
  const box = $('#soc'), w = box.clientWidth, narrow = w < 560, L = 40, R = narrow ? 14 : 26, x = k => L+k/p.km*(w-L-R), T = 26, B = 220, y = s => T+(100-s)/100*(B-T), g = geo(id), top = Math.max(...g.z, 200), eT = 262, eB = 330, e = m => eB-Math.max(0, m)/top*(eB-eT);
  const pts = []; for(let i = 0; i <= 300; i++) pts.push([i/300*p.km, 0]); let path = '', prev = 0; const seq = []; for(const s of p.stops) seq.push([s.km, s]); let si = 0;
  for(const [k] of pts){ while(si < seq.length && seq[si][0] <= k){ const s = seq[si][1]; path += `L${x(s.km)} ${y(s.arrive)}L${x(s.km)} ${y(s.leave)}`; si++; } path += `${path ? 'L' : 'M'}${x(k).toFixed(1)} ${y(p.soc(k)).toFixed(1)}`; prev = k; }
  let hill = `M${x(0)} ${eB}`; for(let i = 0; i <= 260; i++){ const k = i/260*p.km; hill += `L${x(k).toFixed(1)} ${e(at(g.z, back ? p.km-k : k)).toFixed(1)}`; } hill += `L${x(p.km)} ${eB}Z`;
  const step = p.km > 400 ? (narrow ? 200 : 100) : narrow ? 100 : 50, tk = []; for(let k = 0; k <= p.km-step*.4; k += step) tk.push(k);
  box.innerHTML = `<svg height="362" viewBox="0 0 ${w} 362" role="img" aria-label="Battery percentage by distance"><rect x="${L}" y="${y(80)}" width="${w-L-R}" height="${y(20)-y(80)}" fill="#dfeae4"/>${[0, 20, 80, 100].map(v => `<line x1="${L}" x2="${w-R}" y1="${y(v)}" y2="${y(v)}" stroke="#b9c6c4"/><text x="${L-8}" y="${y(v)+5}" text-anchor="end">${v}%</text>`).join('')}
  <path d="${path}" fill="none" stroke="#1b4a42" stroke-width="2.5" stroke-linejoin="round"/>${p.stops.map(s => `<circle cx="${x(s.km)}" cy="${y(s.leave)}" r="7" fill="#f7b500" stroke="#14262b" stroke-width="2"/><text class="v" x="${x(s.km)}" y="${y(s.leave)-14}" text-anchor="middle">${s.leave}%</text><text class="v" x="${x(s.km)}" y="${y(s.arrive)+19}" text-anchor="middle">${r0(s.arrive)}%</text>`).join('')}
  ${mine.filter(o => !o.there).map(o => `<path d="M${x(o.km)} ${y(p.soc(o.km))-8}l7 8l-7 8l-7 -8z" fill="#8a4b1c" stroke="#fff" stroke-width="1.5"><title>${esc(o.n)}</title></path>`).join('')}<text class="v" x="${w-R}" y="${y(p.soc(p.km))+(p.soc(p.km) < 30 ? 19 : -10)}" text-anchor="end">${r0(p.soc(p.km))}%</text>
  <text x="${L}" y="${eT-14}">Height of the road, highest ${r0(top).toLocaleString('en-IN')} m</text><path d="${hill}" fill="#a9b9b2"/>${tk.map(k => `<text x="${x(k)}" y="352" text-anchor="${k ? 'middle' : 'start'}">${k}${k ? '' : ' km'}</text>`).join('')}<line id="hair" y1="${T}" y2="${eB}" stroke="#b81f2b" stroke-width="1.5" visibility="hidden"/></svg>`;
  const tip = $('#tip'), hair = $('#hair'); box.onpointermove = ev => { const r = box.getBoundingClientRect(), k = Math.max(0, Math.min(p.km, (ev.clientX-r.left-L)/(w-L-R)*p.km)); hair.setAttribute('x1', x(k)); hair.setAttribute('x2', x(k)); hair.setAttribute('visibility', 'visible'); tip.hidden = false; tip.textContent = `${r0(k)} km: ${r0(p.soc(k))}% battery, ${r0(at(g.z, back ? p.km-k : k)).toLocaleString('en-IN')} m, ${hhmm(clock(k))}`; tip.style.left = Math.max(0, Math.min(w-tip.offsetWidth, x(k)-tip.offsetWidth/2))+'px'; }; box.onpointerleave = () => { tip.hidden = true; hair.setAttribute('visibility', 'hidden'); }; }

const flip = k => back ? p.km-k : k, side = s => back ? (s === 'L' ? 'R' : 'L') : s;
let open = new Set();
function road(){
  const t = TRIPS[id], rows = [], stops = new Set(p.stops.map(s => s.i)), G = [];
  rows.push({k:0, t:'t', a:back ? t.to : 'Bengaluru', b:'start'}, {k:p.km, t:'t', a:back ? 'Bengaluru' : t.to, b:km(p.km)}); t.towns.forEach(([k, n]) => { k = flip(k); if(k > 3 && k < p.km-4) rows.push({k, t:'t', a:n, b:km(k)}); });
  if(filt === 'all' || filt === 'p') t.places.forEach(q => rows.push({k:Math.max(0, flip(q.km)), t:'p', s:side(q.s), a:q.n, b:`${off(q.off)}. ${hrs(q.h)}`, q}));
  p.stops.forEach(s => rows.push({k:s.km, t:'s', s:s.side, a:`Charge: ${title(s)}`, b:`${spec(s)}. ${r0(s.arrive)}% to ${s.leave}%`, c:s}));
  if(filt === 'all' || filt === 'w') opts.filter(o => !o.main && (filt === 'w' || !o.there)).forEach(o => rows.push({k:Math.max(0, o.km), t:'f', s:o.side, a:o.n, b:`${p.mine.has(o.key) ? 'On your list. ' : ''}${KINDS[o.kind]}, ${extraKm(o)}`, key:o.key}));
  if(filt === 'all' || filt === 'c') p.all.filter(c => !stops.has(c.i)).forEach(c => { const last = G.at(-1); if(last && c.km-last.k0 < 8) last.l.push(c); else G.push({k0:c.km, l:[c]}); });
  for(const g of G){ const o = g.l.length <= 3 || open.has(id+back+r0(g.k0)); (o ? g.l : g.l.slice().sort((a, b) => (b.kw*(b.guns||1))-(a.kw*(a.guns||1))).slice(0, 2)).forEach(c => rows.push({k:c.km, t:'c', s:c.side, a:title(c), b:`${spec(c)}, ${off(c.off)}`, c})); if(!o) rows.push({k:g.l.at(-1).km+.01, t:'m', n:g.l.length-2, g:id+back+r0(g.k0)}); }
  rows.sort((a, b) => a.k-b.k||(a.t === 't' ? -1 : 1)); $('#rd').innerHTML = rows.map((r, i) => r.t === 't' ? `<div class="rw t"><b>${esc(r.a)} <small>${r.b}</small></b></div>` : r.t === 'm' ? `<button class="more" data-g="${r.g}">${r.n} more ${r.n > 1 ? 'chargers' : 'charger'} here</button>` : `<div class="rw ${r.t}"><i>${r0(r.k)}</i><button class="it ${r.s}" ${r.key ? `data-o="${r.key}"` : `data-k="${r.k}"`}><b>${esc(r.a)}</b><small>${r.b}, ${LR(r.s)}</small></button></div>`).join('');
}
$('#rd').onclick = e => { const m = e.target.closest('.more'), b = e.target.closest('.it'); if(m){ open.add(m.dataset.g); road(); } if(b) b.dataset.o ? dialog(opts.find(o => o.key === b.dataset.o)) : show(+b.dataset.k-1.4); };

// stops you can add
let more = false;
const addBtn = o => `<button type="button" class="add" data-add="${o.key}" aria-pressed="${p.mine.has(o.key)}">${p.mine.has(o.key) ? 'Added' : 'Add'}<span class="vh"> ${esc(o.n)}</span></button>`;
function toggle(key){ const s = new Set(store.get(myKey(), [])); s.has(key) ? s.delete(key) : s.add(key); store.set(myKey(), [...s]); draw(); }
function finds(t, to){
  const [eat, bring, small, half] = t.own; $('#own').innerHTML = [['Eat', eat], ['Bring home', bring], ['One small thing', small], ['Only half the time?', half]].map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('');
  $('#kinds').innerHTML = Object.entries(KINDS).map(([k, n]) => `<button type="button" data-kind="${k}" aria-pressed="${S.kinds.includes(k)}">${n}</button>`).join('');
  const fit = o => !o.main && (p.mine.has(o.key) || (!S.kinds.length || S.kinds.includes(o.kind)) && o.x <= S.far), all = opts.filter(o => !o.main), yes = opts.filter(o => fit(o) || o.main && p.mine.has(o.key)), hid = all.length-yes.filter(o => !o.main).length;
  const road = yes.filter(o => !o.there), there = yes.filter(o => o.there), on = mine.filter(o => !o.there), x = on.reduce((a, o) => a+o.x, 0), m = on.reduce((a, o) => a+o.min, 0);
  $('#count').textContent = mine.length ? `${mine.length} ${mine.length > 1 ? 'stops' : 'stop'} added${on.length ? `: ${on.length} on the way, ${m ? dur(m) : ''} of looking around and ${x} km extra` : ''}.` : 'Nothing added yet. Choose what you enjoy, or let the page pick.'; $('#clear').hidden = !mine.length;
  const dow = S.date ? new Date(S.date+'T12:00').getDay() : null, row = o => { const c = clock(o.km)+(o.there ? 0 : o.x*.75), hh = hoursOf(o), shut = !o.there && !isOpen(o, c%1440, dow == null ? null : String((dow+Math.floor(c/1440))%7)); return `<li class="fd${p.mine.has(o.key) ? ' on' : ''}"><div class="k"><b${o.there && o.x <= 1 ? ' class="in"' : ''}>${o.there ? (o.x <= 1 ? 'In town' : o.x) : r0(o.km)}</b><small>${o.there ? (o.x <= 1 ? '' : 'km there and back') : 'km'}</small></div><div><h4><button type="button" data-open="${o.key}">${esc(o.n)}</button></h4><p class="m">${o.main ? 'Main place' : KINDS[o.kind]}, ${mins(o.min)}${o.there ? '' : `, ${extraKm(o)}, on your ${LR(o.side)}`}</p><p>${esc(o.t)}</p>${o.act ? `<p><b>Do this:</b> ${esc(o.act)}</p>` : ''}${hh || !o.there ? `<p class="m">${[hh && 'Open '+hh.replace(/^closed/, 'daily, closed'), o.there ? '' : shut ? `<em>shut when you pass, around ${hhmm(c)}</em>` : `you pass around ${hhmm(c)}`].filter(Boolean).join('; ')}</p>` : ''}</div>${addBtn(o)}</li>`; };
  const cut = innerWidth < 760 ? 3 : 6, block = (h, l) => l.length ? `<h3>${h}</h3><ul>${(more ? l : l.filter((o, i) => i < cut || p.mine.has(o.key))).map(row).join('')}</ul>` : '';
  const long = !more && (road.length > cut || there.length > cut);
  $('#finds').innerHTML = (yes.length ? `<div>${block('On the way', road) || '<h3>On the way</h3><p class="m">Nothing on the way fits this choice.</p>'}</div><div>${block(back ? 'Before you leave' : `Once you are in ${esc(to)}`, there) || `<h3>Around ${esc(back ? place0(t) : to)}</h3><p class="m">Nothing here fits this choice.</p>`}</div>` : '')+`<p class="tail">${long ? '<button type="button" class="btn" id="mr">Show every stop</button>' : ''}${hid ? `<span>${hid} more ${hid > 1 ? 'are' : 'is'} hidden by your choices above.</span>` : ''}</p>`; const b = $('#mr'); if(b) b.onclick = () => { more = true; finds(t, to); }; }
$('#mine').addEventListener('click', e => { const a = e.target.closest('[data-add]'), o = e.target.closest('[data-open]'), k = e.target.closest('[data-kind]'); if(a){ const key = a.dataset.add; toggle(key); $(`#finds [data-add="${key}"]`)?.focus({preventScroll:true}); } if(o) dialog(opts.find(x => x.key === o.dataset.open)); if(k){ const v = k.dataset.kind; S.kinds = S.kinds.includes(v) ? S.kinds.filter(x => x !== v) : [...S.kinds, v]; keep(); finds(TRIPS[id], back ? 'Bengaluru' : place0(TRIPS[id])); $(`[data-kind="${v}"]`).focus(); } });
$('#like').onsubmit = e => e.preventDefault(); $('#far').onchange = e => { S.far = +e.target.value; keep(); finds(TRIPS[id], back ? 'Bengaluru' : place0(TRIPS[id])); };
$('#pick').onclick = () => { const keepMain = mine.filter(o => o.main).map(o => o.key), l = suggest(id, back, plan(id, {back, range:S.range, start:S.start}), {kinds:S.kinds, max:S.far, ...when()}); store.set(myKey(), [...keepMain, ...l.map(o => o.key)]); draw(); if(!l.length) $('#count').textContent = 'Nothing that fits is open when you pass. Leave later, allow a longer detour or add an interest.'; };
$('#clear').onclick = () => { store.set(myKey(), []); draw(); $('#pick').focus({preventScroll:true}); };

// hour by hour
function hours(from, to){
  const date = m => S.date ? new Date(new Date(S.date+'T12:00').getTime()+m*864e5).toLocaleDateString('en-IN', {weekday:'long', day:'numeric', month:'long'}) : `Day ${m+1}`, tm = t => hhmm(t).replace(/, day.*/, ''); let d = -1;
  const row = (e, a, b, c = '') => { const n = Math.floor(e.t/1440), h = n !== d ? `<li class="d">${date(d = n)}</li>` : ''; return `${h}<li class="${c}"><b>${tm(e.t)}</b><div><strong>${a}</strong>${b ? `<p>${b}</p>` : ''}</div></li>`; };
  const L = D8.ev.map(e => { const o = e.ref, bat = k => `${r0(p.soc(k))}%`;
    if(e.type === 'start') return row(e, `Leave ${esc(from)}`, `Battery ${r0(p.start)}%.`);
    if(e.type === 'night') return row(e, `Night in ${esc(e.n)}`, `${km(e.km)} from ${esc(from)}, battery about ${bat(e.km)}. Ask for a room with a charger or a 15 A socket. Leave again at ${tm(e.to)}.`, 'night');
    if(e.type === 'charge') return row(e, `Charge at ${esc(title(o))}`, `${r0(o.arrive)}% to ${o.leave}% in about ${o.minutes} minutes, ${spec(o)}, on your ${LR(o.side)}. ${ext(nav(o), 'Navigate', 'nav')}`, 'ch');
    if(e.type === 'end') return row(e, `${esc(to)}`, `Arrive with about ${r0(p.arrive ?? 0)}%.${e.t%1440 > 1110 || e.t%1440 < 330 ? ' The last part is in the dark.' : ''}`);
    const shut = e.shut === 'day' ? `Closed on ${DAYS[new Date(new Date(S.date+'T12:00').getTime()+Math.floor(e.t/1440)*864e5).getDay()]}s.` : e.shut ? `Probably shut at this time. Open ${hoursOf(o)}.` : '';
    return row(e, esc(o.n), `${shut ? `<em>${shut}</em> ` : ''}Stay about ${mins(o.min)}, ${extraKm(o)}. Battery about ${bat(o.km)}. ${ext(nav(o), 'Navigate', 'nav')}`, 'st'); });
  const th = mine.filter(o => o.there), x = th.reduce((a, o) => a+o.x, 0);
  $('#hoursh').textContent = D8.nights ? 'Your drive, day by day and hour by hour' : 'Your day, hour by hour';
  $('#hoursl').textContent = `${mine.some(o => !o.there) ? 'With the stops you added.' : 'Add stops above and they appear here with the time and the battery.'}${S.date ? '' : ' Set a travel date to be warned about closed days.'}`;
  $('#hl').innerHTML = p.ok ? L.join('')+(th.length ? `<li class="d">${back ? `Before you leave ${esc(from)}` : `Around ${esc(to)}`}</li><li class="st"><b></b><div><strong>${th.map(o => esc(o.n)).join(', ')}</strong><p>${mins(th.reduce((a, o) => a+o.min, 0))} of visits${x > 2 ? ` and about ${x} km of driving, which uses about ${r0(x/S.range*100)}% of the battery` : ''}.</p></div></li>` : '') : '<li class="st"><b></b><div><strong>No safe plan yet</strong><p>Change the settings above first.</p></div></li>'; }

function show(k){ if(!W3) return; scrollTo({top:0, behavior:'smooth'}); enter(false); W3.seek(Math.max(0, k)); }

const pic = (k, s = '') => !PH[k] ? null : PH[k].u ? (s ? PH[k].u.replace(/\/\d+px-/, '/500px-') : PH[k].u) : `photos/${k}${s}.webp`;   // u: still on Wikimedia, no copy here yet
const img = (k, s = '', a = '') => PH[k] ? `<img src="${esc(pic(k, s))}" alt="${esc(a)}" loading="lazy" referrerpolicy="no-referrer">` : `<div class="no">${esc(a)}</div>`;
addEventListener('error', e => { const i = e.target; if(i.tagName !== 'IMG' || !i.closest('.pl,#dlg')) return; if(i.closest('.pl')){ const d = document.createElement('div'); d.className = 'no'; d.textContent = i.alt; i.replaceWith(d); } else i.remove(); }, true);
function places(){ const t = TRIPS[id]; $('#plh').textContent = `${t.places.length} places on the way and around ${t.to}`; $('#pls').innerHTML = t.places.map((q, i) => `<button class="pl" data-i="${i}">${img(q.id, '-s', q.n)}<strong>${esc(q.n)}</strong>${p.mine.has('p:'+q.id) ? '<em>On your list</em>' : ''}<small>at ${km(flip(q.km))}, ${off(q.off)}, ${hrs(q.h)}</small><span>${esc(q.t)}</span></button>`).join(''); }
$('#pls').onclick = e => { const b = e.target.closest('.pl'); if(b) dialog(TRIPS[id].places[b.dataset.i]); };
function dialog(q){
  const o = q.key ? q : opts.find(x => x.key === 'p:'+q.id), c = o.main && PH[o.id], d = $('#dlg'), k = Math.max(0, o.km), hh = hoursOf(o), on = p.mine.has(o.key);
  d.innerHTML = `<button class="x" aria-label="Close">×</button>${c ? img(o.id, '', o.n) : ''}<div class="dl"><h3>${esc(o.n)}</h3><p>${esc(o.t)}</p>${o.act ? `<p><b>Do this:</b> ${esc(o.act)}</p>` : ''}<p><b>Tip:</b> ${esc(o.tip)}</p>${hh ? `<p><b>Open:</b> ${hh}. Hours change, so check before a long detour.</p>` : ''}<p>At ${km(k)}, on your ${LR(o.side)}, ${off(o.off)}: ${extraKm(o)}. Allow about ${o.main ? hrs(o.ref.h) : mins(o.min)}. Battery there: about ${r0(p.soc(k))}%.</p><div class="acts"><button class="btn yes" id="ad">${on ? 'Remove from my trip' : 'Add to my trip'}</button>${ext(nav(o), 'Navigate', 'btn')}${W3 ? '<button class="btn" id="see">See it on the road</button>' : ''}</div>${c ? `<p class="cr" style="margin-top:18px">Photo: ${ext(c.page, esc(c.by||'Wikimedia Commons'))}, ${c.licurl ? ext(c.licurl, esc(c.lic)) : esc(c.lic)}</p>` : ''}</div>`;
  if(!d.open) d.showModal(); d.querySelector('.x').onclick = () => d.close(); $('#ad').onclick = () => { d.close(); toggle(o.key); }; const s = $('#see'); if(s) s.onclick = () => { d.close(); show(k-1.6); }; }
$('#dlg').onclick = e => { if(e.target.id === 'dlg') e.target.close(); };

const CHECK = ['Apps installed, logged in and with money in the wallet: Tata Power EZ Charge, Zeon, Statiq, ChargeZone, Jio-bp pulse', 'FASTag balance topped up', 'Portable charger and a 15 A extension in the boot', 'Tyres at the pressure on the door sticker, puncture kit working', 'Leg links sent to your phone and offline maps downloaded', 'First charging stop phoned, or checked in its app, the evening before', 'Hotel asked in writing whether you may plug in overnight'];
function rest(t, from, to){
  $('#days').innerHTML = t.plan.map(([d, l]) => `<li><h3>${esc(d)}</h3><ul>${l.map(x => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join(''); $('#stay').innerHTML = t.stay.map(x => `<li>${esc(x)}</li>`).join(''); $('#warns').innerHTML = t.warn.map(x => `<li>${esc(x)}</li>`).join('');
  const near = [...t.near.filter(n => t.km-n[0] < 12).map(n => [charger(n[3]), 0]), ...t.dest.map(d => [charger(d[1]), d[0]])].filter(a => a[1] < 45).sort((a, b) => a[1]-b[1]||b[0].kw-a[0].kw).slice(0, 7);
  $('#desth').textContent = near.length ? `Fast chargers around ${t.to}` : 'No fast charger is listed at the destination'; $('#dest').innerHTML = near.length ? near.map(([c, d]) => `<li><b>${esc(title(c))}</b> ${ext(nav(c), 'Navigate', 'nav')}<small>${spec(c)}, ${d ? `about ${r0(d)} km away in a straight line` : 'in or near town'}, listing dated ${seen(c)}</small></li>`).join('') : '<li>Plan to arrive with enough to reach the next charger, or charge slowly at the hotel.</li>';
  const g = geo(id), e = back ? 0 : g.n-1, end = {lat:g.lat[e], lon:g.lon[e]}, s0 = back ? {lat:g.lat[g.n-1], lon:g.lon[g.n-1]} : {lat:g.lat[0], lon:g.lon[0]}, via = [...p.stops.map(c => ({c, km:c.km, a:`Charge: ${title(c)}`, b:`arrive with ${r0(c.arrive)}%`})), ...mine.filter(o => !o.there).map(o => ({c:o, km:o.km, a:o.n, b:`${mins(o.min)}, ${extraKm(o)}`}))].sort((a, b) => a.km-b.km), way = via.slice(0, 9).map(v => `${v.c.lat},${v.c.lon}`);
  const legs = via.map((v, i) => ({c:v.c, a:v.a, d:v.km-(i ? via[i-1].km : 0), b:v.b})); legs.push({c:end, a:to, d:p.km-(via.at(-1)?.km||0), b:`arrive with ${r0(p.arrive ?? 0)}%`}, ...mine.filter(o => o.there).map(o => ({c:o, a:o.n, d:o.x/2, b:`from ${back ? from : to}`})));
  $('#legs').innerHTML = legs.map(l => `<li><div><b>${esc(l.a)}</b><small>${l.d < 1 ? 'close by' : km(l.d)}, ${l.b}</small></div>${ext(nav(l.c), 'Open leg', 'btn')}</li>`).join('');
  $('#files').innerHTML = ext(`https://www.google.com/maps/dir/?api=1&origin=${s0.lat},${s0.lon}&destination=${end.lat},${end.lon}${way.length ? '&waypoints='+encodeURIComponent(way.join('|')) : ''}&travelmode=driving`, via.length > 9 ? 'First nine stops in Google Maps' : 'Whole trip in Google Maps', 'btn yes')+`<a class="btn" href="maps/${id}.kml" download>Download KML</a><a class="btn" href="maps/${id}.gpx" download>Download GPX</a>`;
  $('#help').innerHTML = ['Try another gun at the same place, then restart the session from the app. Many failures are only the payment step.', 'Call the number printed on the charger or shown in its app. They can often start it from their side.', 'Go to the first backup in the plan above. You arrive with 20% or more so that this is always possible.', 'If every fast charger nearby is down, a hotel or petrol station with a 15 A socket gives about 15 km of range an hour.', 'Stuck on the road: Tata Motors customer care, 1800 209 8282. On a national highway, 1033 is the highway helpline. Police and ambulance: 112.'].map(x => `<li>${x}</li>`).join('');
  const K = store.get('chk-'+id, {}); $('#list').innerHTML = CHECK.map((c, i) => `<label><input type="checkbox" data-c="${i}" ${K[i] ? 'checked' : ''}><span>${c}</span></label>`).join('');
  const D = store.get('done', {}); $('#done').checked = !!D[id]; $('#donet').textContent = D[id] ? `Done, marked on ${D[id].on}` : 'I have done this trip'; $('#note').value = D[id]?.note || store.get('note-'+id, '');
}
$('#list').onchange = e => { const K = store.get('chk-'+id, {}); K[e.target.dataset.c] = e.target.checked; store.set('chk-'+id, K); };
$('#done').onchange = e => { const D = store.get('done', {}); if(e.target.checked) D[id] = {on:new Date().toLocaleDateString('en-IN', {day:'numeric', month:'long', year:'numeric'})}; else delete D[id]; store.set('done', D); $('#donet').textContent = D[id] ? `Done, marked on ${D[id].on}` : 'I have done this trip'; menu(); };
$('#note').oninput = e => store.set('note-'+id, e.target.value);

// the bottom dock
function dock(){
  const g = geo(id), top = Math.max(...g.z, 300); let d = 'M0 44'; for(let i = 0; i <= 240; i++) d += `L${i} ${44-Math.max(0, at(g.z, (back ? 240-i : i)/240*p.km))/top*36-3}`; $('#prof').setAttribute('viewBox', '0 0 240 44'); $('#prof').innerHTML = `<path d="${d}L240 44Z" fill="#a9b9b2"/>`;
  $('#ticks').innerHTML = TRIPS[id].places.map(q => `<i style="left:${Math.max(0, flip(q.km))/p.km*100}%"></i>`).join('')+mine.filter(o => !o.there && !o.main).map(o => `<i class="f" style="left:${o.km/p.km*100}%"></i>`).join('')+p.stops.map(s => `<i class="s" style="left:${s.km/p.km*100}%"></i>`).join(''); $('#scrub').max = p.km; tickAt = -1; }
let tickAt = -1, cardOf = null, lastNext = '';
function onTick(s, mode){
  if(mode !== 'drive') return; const q = s.km.toFixed(1)+r0(s.soc)+(s.stop ? 1 : 0)+s.playing; if(q === tickAt) return; tickAt = q;
  $('#kmv').textContent = r0(s.km); $('#kmt').textContent = `of ${km(p.km)}, ${hhmm(clock(s.km))}`; $('#bv').textContent = r0(s.soc)+'%'; $('#bi').style.width = `calc(${s.soc}% - 4px)`; document.querySelector('.batt').classList.toggle('low', s.soc < 30); $('#cur').style.left = s.km/p.km*100+'%'; if(document.activeElement !== $('#scrub') || s.playing) $('#scrub').value = s.km;
  $('#play').classList.toggle('on', s.playing); $('#play').setAttribute('aria-label', s.playing ? 'Pause' : 'Drive');
  const c = p.stops.find(x => x.km > s.km+.05), f = p.all.find(x => x.km > s.km+.05), h = (c ? `<b>Charge in ${km(c.km-s.km)}: ${esc(op(c))} ${c.kw} kW, on the ${LR(c.side)}</b>` : `<b>${back ? 'Bengaluru' : esc(TRIPS[id].to)} in ${km(p.km-s.km)}, no more charging needed</b>`)+(f ? `<span>Nearest ahead: ${esc(op(f))} ${f.kw ? f.kw+' kW' : ''} in ${km(f.km-s.km)}, ${LR(f.side)}</span>` : '<span>No more fast chargers on this road</span>'); if(h !== lastNext) $('#next').innerHTML = lastNext = h;
  if(s.stop) return card('s'+s.stop.i, () => `<b class="h">${esc(title(s.stop))}</b><p>${spec(s.stop)}, on your ${LR(s.stop.side)}, ${off(s.stop.off)}</p><div class="fill"><i id="cf"></i></div><p><b id="ct"></b></p><div class="xt"><p style="margin-top:8px">Backups if it is busy</p><ul>${s.stop.backups.slice(0, 3).map(b => `<li><span>${esc(op(b))} ${b.kw ? b.kw+' kW' : ''}</span><span>${b.detour ? `about ${r0(b.detour)} km off your road` : Math.abs(b.gap) < 1 ? 'same place' : `${km(Math.abs(b.gap))} ${b.gap > 0 ? 'on' : 'back'}`}</span></li>`).join('')}</ul></div>`, () => { $('#cf').style.width = s.soc+'%'; $('#ct').textContent = `${r0(s.soc)}% now, ${r0(s.stop.arrive)}% to ${s.stop.leave}% in about ${s.stop.minutes} min`; });
  const b = W3.boards().find(b => b.km-s.km < 3.2 && b.km-s.km > -.7); if(b) return card('p'+b.id, () => `<b class="h">${esc(b.place.n)}</b><p>${esc(b.place.t)}</p><p>${off(b.place.off).replace(/^o/, 'O')}, on your ${(b.place.s === 'L') !== back ? 'left' : 'right'}. Allow ${hrs(b.place.h)}.</p>`);
  const o = W3.finds().find(o => o.at-s.km < 2.4 && o.at-s.km > -.5); if(o) return card('f'+o.key, () => `<b class="h">${esc(o.n)}</b><p>${esc(o.t)}</p><p>${p.mine.has(o.key) ? 'On your list. ' : 'Worth a stop. '}${mins(o.min)}, ${extraKm(o)}, on your ${LR(o.side)}.</p>`); card(null); }
function card(k, make, upd){ const c = $('#card'); if(k !== cardOf){ cardOf = k; c.hidden = !k; if(k) c.innerHTML = make(); } if(k && upd) upd(); }

function enter(play = true){ document.body.classList.add('driving'); if(!W3) return; W3.go('drive'); W3.safe($('#dock').offsetHeight+20); W3.play(play); }
function leave(){ document.body.classList.remove('driving', 'show'); W3?.play(false); W3?.go('map'); W3?.safe(0); card(null); if(document.fullscreenElement) document.exitFullscreen(); }
$('#go').onclick = () => enter(true); $('#map').onclick = leave; $('#play').onclick = () => W3.play(!W3.state.playing);
$('#speed').onclick = e => { speed = {.5:1, 1:2, 2:4, 4:.5}[speed]; e.target.textContent = `${speed === .5 ? '½' : speed}×`; W3.speed(speed); };
let vi = 0; $('#view').onclick = e => { vi = (vi+1)%3; W3.view(['chase', 'drone', 'side'][vi]); e.target.textContent = 'Camera: '+['behind', 'above', 'beside'][vi]; };
$('#full').onclick = () => document.fullscreenElement ? document.exitFullscreen() : $('#top').requestFullscreen?.(); document.addEventListener('fullscreenchange', () => { const f = !!document.fullscreenElement; document.body.classList.toggle('show', f); $('#full').textContent = f ? 'Leave full screen' : 'Full screen'; });
$('#scrub').oninput = e => { W3.play(false); W3.seek(+e.target.value); };
addEventListener('keydown', e => { if(!W3 || !document.body.classList.contains('driving') || scrollY > innerHeight*.6 || /INPUT|TEXTAREA|SELECT|BUTTON/.test(e.target.tagName) || $('#dlg').open) return; if(e.key === ' '){ e.preventDefault(); W3.play(!W3.state.playing); } if(e.key === 'c') $('#view').click(); if(e.key === 'f') $('#full').click(); });

function menu(){ const D = store.get('done', {}); $('#trip').innerHTML = `<optgroup label="EV trips from Bengaluru">${Object.values(TRIPS).map(t => `<option value="${t.id}" ${t.id === id ? 'selected' : ''}>${esc(t.name)}, ${km(t.km)}${D[t.id] ? ' (done)' : ''}</option>`).join('')}</optgroup><optgroup label="Other trips"><option value="@darjeeling">Darjeeling</option><option value="@nepal">Nepal</option></optgroup>`; }
$('#trip').onchange = e => { const v = e.target.value; if(v[0] === '@') location.href = '../recent-travel-plan.html#'+v.slice(1); else { history.replaceState(null, '', '#'+v); load(v); } };
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => { back = b.dataset.back === '1'; more = false; draw(); });
document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { filt = b.dataset.f; pf(); road(); }); const pf = () => document.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === filt)); pf();
let late; $('#range').oninput = e => { S.range = +e.target.value; keep(); draw(false); clearTimeout(late); late = setTimeout(() => W3?.setPlan(p), 350); }; $('#start').onchange = e => { S.start = +e.target.value; keep(); draw(); }; $('#until').onchange = e => { S.until = +e.target.value; keep(); draw(false); }; $('#date').onchange = e => { S.date = e.target.value; keep(); draw(false); }; $('#time').onchange = e => { S.time = e.target.value || '05:30'; keep(); draw(false); }; $('#set').onsubmit = e => e.preventDefault(); const keep = () => store.set('set', S);
function load(n){ id = TRIPS[n] ? n : 'mysuru'; back = false; more = false; cardOf = null; $('#card').hidden = true; menu(); if(W3){ W3.play(false); W3.select(id); } draw(); store.set('last', id); }
const hash = () => { const h = location.hash.slice(1); return TRIPS[h] ? h : null; }; addEventListener('hashchange', () => { const h = hash(); if(h && h !== id) load(h); });
addEventListener('pageshow', e => { if(e.persisted || $('#trip').value !== id) menu(); });
new ResizeObserver(() => { const h = $('#dock').offsetHeight; $('#top').style.setProperty('--dock', h+'px'); if(document.body.classList.contains('driving')) W3?.safe(h+20); }).observe($('#dock'));
let rw = 0; new ResizeObserver(() => { const w = $('#soc').clientWidth; if(w !== rw && p){ rw = w; chart(); } }).observe($('#soc'));
$('#small').innerHTML = SMALL.map(([g, l]) => `<li><b>${g}</b> ${l.map(([n, u]) => ext(u, esc(n))).join(', ')}</li>`).join('');
$('#srcs').innerHTML = SRC.map(([t, u, n]) => `<p>${ext(u, `<b>${esc(t)}</b>`)}: ${esc(n)}</p>`).join('');
{ const nm = {}; for(const t of Object.values(TRIPS)) for(const q of t.places) nm[q.id] = q.n; $('#creds').innerHTML = Object.entries(PH).map(([k, c]) => `<li>${ext(c.page, esc(nm[k]||k))}, ${esc(c.by||'unknown')}, ${c.licurl ? ext(c.licurl, esc(c.lic)) : esc(c.lic)}, resized</li>`).join(''); }
load(hash() || store.get('last', 'mysuru'));

try {
  const {createWorld} = await import('./world.js');
  W3 = await createWorld($('#c'), $('#labels'), {photo:k => pic(k, '-s'), calm:matchMedia('(prefers-reduced-motion:reduce)').matches, onTick,
    onPick:i => { if(i.t === 'm'){ if(i.ref.id){ history.replaceState(null, '', '#'+i.ref.id); load(i.ref.id); } } else if(i.t === 'p' || i.t === 'f') { W3.play(false); dialog(i.ref); } else { W3.play(false); W3.seek(Math.max(0, i.km-1)); } }});
  W3.select(id); W3.setPlan(p); window.W3 = W3; if(new URLSearchParams(location.search).has('drive')) enter(true);
} catch(err){ console.warn('3D view is off:', err.message); document.querySelector('.hero').classList.add('flat'); $('#go').hidden = true; $('#facts').insertAdjacentHTML('afterend', '<p>The 3D road needs WebGL, which is off in this browser. Everything below still works.</p>'); }
