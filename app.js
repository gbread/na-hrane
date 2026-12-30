{
const $ = (s, r = document) => r.querySelector(s), app = $('#app');
const DR = loadDrills(SRC), BY = Object.fromEntries(DR.map(d => [d.id, d]));
const LVL = ['', 'Začátečník', 'Pokročilý', 'Náročné'];
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('nahrane.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('nahrane.' + k, JSON.stringify(v)); } catch {} } };
const S = { fav: store.get('fav', []), done: store.get('done', []), plan: store.get('plan', []).filter(x => BY[x]), speed: store.get('speed', 1), lvl: 0, q: '', only: '' };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const count = n => n + ' cvičení';
let player = null, timer = null, lastSec = 'zaklady';

/* ---------- kresby ---------- */
const fit = (b, asp, minW) => {
  const m = (b[2] - b[0]) * .03; b = [b[0] - m, b[1] - m, b[2] + m, b[3] + m];
  let w = Math.max(b[2] - b[0], minW), h = Math.max(b[3] - b[1], minW / asp);
  if (w / h < asp) w = h * asp; else h = w / asp;
  return [(b[0] + b[2]) / 2 - w / 2, (b[1] + b[3]) / 2 - h / 2, w, h];
};
const lineW = () => 3.4; // stejná tloušťka po celé dráze, váhu ukazuje žlutý bod
const trail = (s, k, z, extra = '') => s.tr[k] && (s.p.len || s.p.rot) ? `<path d="${s.tr[k].d}" fill="none" stroke="var(--${k})" stroke-linecap="butt" stroke-width="${lineW() * z}" ${extra}/>` : '';
const smear = (s, k, z, gear, extra = '') => s.sk[k] ? `<path d="${swept(s.sk[k], gear, z)}" fill="var(--${k})" fill-opacity=".42" ${extra}/>` : '';
const sole = (k, gear, w) => {
  const c = `var(--${k})`;
  return `<g><path d="M-15 0C-15-6-9-6-3-4.6 3-3.4 8-6.6 13-5 17-3.4 17 3.4 13 5 8 6.6 3 3.4-3 4.6-9 6-15 6-15 0Z" fill="${c}" fill-opacity="${.1 + .42 * w}" stroke="${c}" stroke-width="1.6"/><path d="M18.5-3.6 24 0 18.5 3.6Z" fill="${c}"/>` +
    (gear === 'led' ? `<path d="M-16 0H17" stroke="${c}" stroke-width="2"/>` : gear === 'kolecka' ? [-11, -3.5, 4, 11.5].map(x => `<rect x="${x - 3}" y="-1.4" width="6" height="2.8" rx="1.4" fill="${c}"/>`).join('') : '') + '</g>';
};
const cones = b => b.rings.map(r => `<circle cx="${r.x.toFixed(1)}" cy="${r.y.toFixed(1)}" r="${r.r.toFixed(1)}" fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="2 6" stroke-linecap="round" opacity=".45"/>`).join('') + b.steps.map(s => s.cone ? `<circle cx="${s.cone.x}" cy="${s.cone.y}" r="6" fill="#ff7a1a"/><circle cx="${s.cone.x}" cy="${s.cone.y}" r="2.4" fill="#fff"/>` : '').join('');
function thumb(d) {
  const b = build(d), v = fit(b.box, 2.4, 150), z = Math.max(1, v[2] / 260);
  const st = !d.ph.some(p => p.len), s = b.steps[d.ph.length > 1 && st ? 1 : 0], e = st ? s : b.steps[b.steps.length - 1];
  return `<svg viewBox="${v.map(n => n.toFixed(1)).join(' ')}" aria-hidden="true">${cones(b)}${b.steps.map(s => ['L', 'R'].map(k => smear(s, k, z, d.gear) + trail(s, k, z)).join('')).join('')}${['L', 'R'].map(k => { if (!e[k]) return ''; const q = foot(e, k, 1); return `<g transform="translate(${q.x} ${q.y}) rotate(${q.ang / RAD}) scale(${z})">${sole(k, d.gear, .6)}</g>`; }).join('')}</svg>`;
}

/* ---------- přehrávač ---------- */
const EN = { led: { G: 'mimo led', I: 'vnitřní hrana', O: 'vnější hrana', F: 'celá plocha', T: 'zoubky', '-': 'zvednutá', A: 've vzduchu' }, kolecka: { G: 'mimo zem', I: 'vnitřní strana', O: 'vnější strana', F: 'kolečka rovně', '-': 'zvednutá', A: 've vzduchu' }, zem: { G: 'mimo zem', I: 'na zemi', O: 'na zemi', F: 'na zemi', '-': 'zvednutá', A: 've vzduchu' } };
function makePlayer(el, d0, onStep) {
  let d, b, i = 0, t = calm ? 1 : 0, hold = calm ? 1 : 0, stop = calm, fade = 1, jump = null, rest = 0, lap = 0, then = false, on = !calm, last = 0, tilt = null, mir = false, raf = 0, view, z, full;
  el.innerHTML = `<div class="pl"><div class="stage ${d0.gear}"><div class="now" aria-live="off"><b></b><p></p></div><svg role="img" aria-label="Stopa bruslí při pohledu shora"></svg>
    <div class="ctl row"><button id="pp" class="prim"></button><button id="pv" aria-label="Předchozí fáze">‹</button><button id="nx" aria-label="Další fáze">›</button><button id="sp"></button><button id="mi" aria-pressed="false">Zrcadlit</button></div></div>
    <div class="side"><div class="pan"><h3>Kde je váha</h3><svg viewBox="0 0 300 236" role="img" aria-label="Rozložení váhy na chodidlech"></svg><div class="bal"><i></i><i></i></div></div>
    <div class="pan"><h3>Postoj</h3><svg viewBox="-112 -178 224 194" role="img" aria-label="Postava z boku s těžištěm"></svg></div></div></div>`;
  const sv = $('.stage>svg', el), [ws, fs] = el.querySelectorAll('.pan svg'), bal = $('.bal i', el);
  const dur = () => stepDur(b.steps[i]) / S.speed;
  function load() {
    d = mir ? mirror(d0) : d0; b = build(d);
    const r = sv.getBoundingClientRect(); view = fit(b.box, r.width / Math.max(1, r.height) || 1.8, 190);
    full = view[2] > 470 ? [...view] : null; if (full) { const q = 440 / view[2]; view[2] *= q; view[3] *= q; } // dlouhá dráha: kamera jede s bruslařem
    z = Math.max(1, view[2] / 340); sv.setAttribute('viewBox', view.join(' '));
    sv.innerHTML = cones(b) + `<g opacity=".2">${b.steps.map(s => 'LR'.replace(/./g, k => smear(s, k, z, d.gear) + trail(s, k, z))).join('')}</g><g>${b.steps.map((s, n) => 'LR'.replace(/./g, k => smear(s, k, z, d.gear, `data-n="${n}" data-k="${k}" data-sw="1"`) + trail(s, k, z, `pathLength="1" stroke-dasharray="0 2" data-n="${n}" data-k="${k}"`))).join('')}</g><g></g>`;
    if (el.dataset.big && onStep) onStep(d, b.steps[i].i, true);
    step();
  }
  function step() {
    const p = b.steps[i].p; $('.now b', el).textContent = p.nazev; $('.now p', el).textContent = p.text;
    if (onStep) onStep(d, b.steps[i].i); draw();
  }
  function draw() {
    const s = b.steps[i], p = s.p, st = state(b, i, t, hold), P3 = pose3(b, i, t, hold), lez = P3.v.lez;
    for (const x of sv.children[sv.children.length - 2].children) { const n = +x.dataset.n, old = lap && n > i, f = n < i || old ? 1 : n > i ? 0 : x.dataset.sw ? t : drawn(s.tr[x.dataset.k], t), N = b.steps.length; x.style.opacity = b.loop && N > 6 ? 1 - .85 * ((i - n + N) % N) / N : ''; x.style.display = f > .004 ? '' : 'none'; if (!x.dataset.sw) x.setAttribute('stroke-dasharray', f + ' 2'); else if (x.dataset.f != f) { x.dataset.f = f; const q = b.steps[n].sk[x.dataset.k]; x.setAttribute('d', swept(q, d.gear, z, f, f < 1 ? st[x.dataset.k] : null)); } }
    const B = st.B, wo = (X, Y) => [B.x - Math.sin(B.bh) * X + Math.cos(B.bh) * Y, B.y + Math.cos(B.bh) * X + Math.sin(B.bh) * Y]; let m = '';
    if (full) { for (const a of [0, 1]) view[a] = clamp((a ? B.y : B.x) - view[a + 2] / 2, full[a], full[a] + full[a + 2] - view[a + 2]); sv.setAttribute('viewBox', view.map(n => n.toFixed(1)).join(' ')); }
    // tělo na ledě při pohledu shora
    if (lez > .01) {
      const T = q => wo(...q.top).map(n => n.toFixed(1)).join(' '), ln = (a, c, w) => `<path d="M${a.map(T).join('L')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
      m += `<g opacity="${(lez * .8).toFixed(2)}">${ln([P3.sh, P3.h1], 'var(--mut)', 6)}${ln([P3.sh, P3.h2], 'var(--mut)', 6)}${'LR'.replace(/./g, k => ln([P3[k].hi, P3[k].kn, P3[k].an], `var(--${k})`, 9))}${ln([P3.hi, P3.sh], 'var(--ink)', 17)}<circle cx="${T(P3.he).split(' ')[0]}" cy="${T(P3.he).split(' ')[1]}" r="10" fill="var(--ink)"/></g>`;
    }
    // obraty: ramena a šipka hrudníku, ať je vidět, kam se otáčí tělo a kam míří nože
    if (d.ph.some(q => q.rot && !q.air)) m += `<g transform="translate(${B.x} ${B.y}) rotate(${B.bh / RAD}) scale(${z})" opacity="${.3 * (1 - lez)}"><ellipse rx="8" ry="23" fill="var(--ink)"/><path d="M12-6 24 0 12 6Z" fill="var(--ink)"/></g>`;
    let fly = '', sh = '', top = '';
    for (const k of 'LR') {
      const q = st[k], wk = st['w' + k], fa = lerp(b.steps[i ? i - 1 : b.loop ? b.steps.length - 1 : 0].p['fa' + k], p['fa' + k], ease(Math.min(1, t * 4)));
      let { x, y, ang, lift } = q;
      if (lez > 0) { const [X, Y] = wo(...P3[k].an.top); x = lerp(x, X, lez); y = lerp(y, Y, lez); ang = B.bh + (ang - B.bh) * (1 - lez); lift *= 1 - lez; }
      if (s.fly[k] && !p.floor && !lez) fly += `<path d="${s.fly[k]}" fill="none" stroke="var(--${k})" stroke-width="${1.6 * z}" stroke-dasharray="${1 * z} ${5 * z}" stroke-linecap="round" opacity="${Math.min(1, lift * 2) * .8}"/>`;
      const up = lift * 7 * z, big = z * (1 + .14 * lift);
      if (lift > .01) sh += `<ellipse transform="translate(${x} ${y}) rotate(${ang / RAD}) scale(${z})" rx="15" ry="5" fill="var(--ink)" opacity="${.22 * Math.min(1, lift * 3)}"/>`;
      top += `<g transform="translate(${x} ${y - up}) rotate(${ang / RAD}) scale(${big})">${sole(k, d.gear, wk)}${wk > .02 ? `<circle cx="${-14 + .29 * fa}" r="${6 * Math.sqrt(wk)}" fill="var(--yel)" stroke="var(--ink)" stroke-width="1"/>` : ''}</g>`;
    }
    m = fly + sh + m + top;
    if (p.puck) { const X = 12 * Math.sin(t * 16), Y = 40; m += `<circle cx="${B.x - Math.sin(B.bh) * X + Math.cos(B.bh) * Y}" cy="${B.y + Math.cos(B.bh) * X + Math.sin(B.bh) * Y}" r="${4.5 * z}" fill="var(--ink)"/>`; }
    if (p.len) { const f = p.back || p.rot && Math.abs(p.rot[1]) % 360 === 180 && t > .5; m += `<text x="${view[0] + 14 * z}" y="${view[1] + view[3] - 12 * z}" font-size="${13 * view[2] / Math.max(280, sv.clientWidth)}" font-weight="600">${p.air ? 'let' : f ? 'jízda vzad' : d.gear === 'zem' ? 'vpřed' : 'jízda vpřed'}${d.ph.some(q => q.rot && !q.air) ? ', šedá šipka: kam míří hrudník' : ''}</text>`; }
    sv.lastElementChild.innerHTML = m;
    drawW(s, st); drawF(P3, st);
  }
  function drawW(s, st) {
    const p = s.p, dry = d.gear === 'zem', pv = b.steps[i ? i - 1 : b.loop ? b.steps.length - 1 : 0].p, u = ease(Math.min(1, t * 4)); let o = '<text x="150" y="16" font-size="14" text-anchor="middle">špička</text><text x="150" y="158" font-size="14" text-anchor="middle">pata</text>';
    for (const k of 'LR') {
      const x = k === 'L' ? 72 : 228, wk = st['w' + k], e = edge(s, k, t), fa = lerp(pv['fa' + k], p['fa' + k], u), offc = e === '-' || e === 'A' || e === 'G', c = `var(--${k})`;
      const side = e === 'I' ? 1 : e === 'O' ? -1 : 0, dx = side * (k === 'L' ? 1 : -1);
      if (!tilt) tilt = {}; tilt[k] = on && tilt[k] !== undefined ? tilt[k] + (dx - tilt[k]) * .12 : dx; // náklon se překlápí postupně
      o += `<g transform="translate(${x} 84) rotate(-90) scale(4.6 ${k === 'L' ? 4.6 : -4.6})">${sole(k, d.gear, wk)}</g>`;
      if (wk > .02) o += `<circle cx="${x + (dry ? 0 : tilt[k] * 8)}" cy="${150 - fa * 1.36}" r="${24 * Math.sqrt(wk)}" fill="var(--yel)" stroke="var(--ink)" stroke-width="1.5"/>`;
      o += `<text x="${x}" y="188" font-size="24" font-weight="700" text-anchor="middle" style="fill:${c}">${Math.round(wk * 100)} %</text>`;
      o += `<text x="${x}" y="206" font-size="14" text-anchor="middle">${k === 'L' ? 'levá' : 'pravá'}</text><text x="${x}" y="226" font-size="15" font-weight="600" text-anchor="middle">${EN[d.gear][e]}</text>`;
    }
    // pohled zezadu: náklon nožů
    if (!dry && !p.floor) for (const k of 'LR') { const e = edge(s, k, t), a = 16 * tilt[k]; o += `<g opacity="${e === 'G' ? .15 : 1}" transform="translate(${k === 'L' ? 134 : 166} ${128 - 12 * st[k].lift}) rotate(${a})"><path d="M-7-34H7L8-13H-8Z" fill="var(--${k})"/><path d="M0-13V0" stroke="var(--ink)" stroke-width="3"/></g>`; }
    if (!dry && !p.floor) o += '<path d="M116 129H184" stroke="var(--ink)" stroke-width="1.5"/>';
    if (p.floor) o += `<text x="150" y="62" font-size="13" font-weight="600" text-anchor="middle">váha</text>` + p.floor.split(' ').reduce((a, x) => { const l = a[a.length - 1]; if (l && (l + ' ' + x).length < 13) a[a.length - 1] += ' ' + x; else a.push(x); return a; }, []).map((x, n) => `<text x="150" y="${77 + n * 15}" font-size="13" text-anchor="middle">${x}</text>`).join('');
    ws.innerHTML = o; bal.style.width = (st.wL + st.wR > .01 ? st.wL / (st.wL + st.wR) : .5) * 100 + '%';
  }
  function drawF(f, st) {
    const v = f.v, P = a => `${a[0].toFixed(1)} ${(-a[1]).toFixed(1)}`, cr = Math.abs(Math.cos(v.rl * RAD));
    const boot = (a, ang, col, sx = 1) => `<g transform="translate(${P(a)}) rotate(${ang.toFixed(1)}) scale(${(lerp(.85, 1, cr) * sx).toFixed(2)} ${lerp(.85, 1, cr).toFixed(2)})"><path d="M-9-6H5L6 2 16 5V9H-9Z" fill="${col}"/>${d.gear === 'led' ? '<path d="M-10 13H17M-5 9V13M10 9V13" stroke="var(--ink)" stroke-width="2.2"/>' : d.gear === 'kolecka' ? [-7, 0, 7, 14].map(x => `<circle cx="${x}" cy="11" r="3" fill="var(--ink)"/>`).join('') : ''}</g>`;
    const l = (a, col, sw) => `<path d="M${a.map(P).join('L')}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
    // při náklonu na bok se bota kreslí podél holeně
    const leg = k => { const q = f[k], al = Math.atan2(-(q.an[1] - q.kn[1]), q.an[0] - q.kn[0]) / RAD - 90, r = lerp(((al + 540) % 360) - 180, q.p, cr); return `<g transform="translate(${k === 'L' ? -9 * v.dve * Math.cos(v.yaw * RAD) : 0} 0)">${l([q.hi, q.kn, q.an], `var(--${k})`, (10 + 4 * st['w' + k]).toFixed(1))}${boot(q.an, r, `var(--${k})`, lerp(Math.hypot(Math.cos(st[k].ang - st.B.bh), .45) / 1.1, 1, v.lez))}</g>`; };
    fs.innerHTML = `<g transform="translate(${-14 * v.hul} 0)"><path d="M-160 14H160" stroke="var(--line)" stroke-width="3"/>` +
      l([f.sh, f.h2], 'var(--mut)', 7) + leg('L') + leg('R') + l([f.hi, f.sh], 'var(--ink)', 17) + `<circle cx="${f.he[0]}" cy="${-f.he[1]}" r="11" fill="var(--ink)"/>` + l([f.sh, f.h1], 'var(--mut)', 7) +
      (v.hul > .02 ? `<path d="M${P(f.h1)}L${f.h1[0] + 34} 12h13" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round" opacity="${v.hul}"/>` : '') +
      `<path d="M${P(f.c)}V14" stroke="var(--ink)" stroke-width="4.5"/><path d="M${P(f.c)}V14" stroke="var(--yel)" stroke-width="2.5" stroke-dasharray="6 4"/><circle cx="${f.c[0]}" cy="${-f.c[1]}" r="7.5" fill="var(--yel)" stroke="var(--ink)" stroke-width="2"/>` +
      `</g><text x="-110" y="-162" font-size="13">žlutý bod: těžiště</text>`;
  }
  // jiné místo dráhy: nákres se prolne, nohy nikdy neskočí
  const cut = f => { if (calm) f(); else jump = f; };
  const go = n => cut(() => { i = (n + b.steps.length) % b.steps.length; t = calm ? 1 : 0; hold = stop ? 1 : 0; tilt = null; lap = 0; step(); });
  const btn = () => { $('#pp', el).textContent = on ? 'Pauza' : 'Přehrát'; const v = String(S.speed).replace('.', ',') + '×'; $('#sp', el).textContent = v; $('#sp', el).setAttribute('aria-label', 'Tempo ' + v); $('#sp', el).title = 'Tempo přehrávání'; };
  function tick(n) {
    raf = requestAnimationFrame(tick); const dt = Math.min(.05, (n - last) / 1000); last = n;
    if (jump || fade < 1) {
      fade = clamp(fade + (jump ? -dt : dt) / .3, 0, 1); if (jump && !fade) { const f = jump; jump = null; f(); }
      sv.style.opacity = fs.style.opacity = ws.style.opacity = fade; if (jump || fade < .5) return;
    }
    if (!on) return;
    if (t >= 1) {
      if (stop) { on = false; btn(); return; }
      const end = i === b.steps.length - 1 && !b.loop;
      if (end) { rest += dt; if (rest > .7) { rest = 0; go(0); } return; }
      if (hold > 0) { hold = Math.max(0, hold - dt * S.speed / .7); draw(); return; }
      i = (i + 1) % b.steps.length; t = 0; if (!i) lap = 1; if (then) { then = false; stop = true; hold = 1; } step(); return;
    }
    if (!stop && hold > 0 && t < .5) hold = 0;
    t = Math.min(1, t + dt / dur()); draw();
  }
  $('#pp', el).onclick = () => { on = !on; if (on) { stop = false; rest = 0; if (calm && t >= 1) { t = 0; hold = 0; } } btn(); };
  const one = n => { stop = true; on = !calm; rest = 0; btn(); if (!calm && t >= 1 && n === i + 1 && n < b.steps.length) { stop = false; on = true; then = true; } else go(n); };
  $('#pv', el).onclick = () => one(i - 1);
  $('#nx', el).onclick = () => one(i + 1);
  $('#sp', el).onclick = () => { S.speed = S.speed === 1 ? 1.5 : S.speed === 1.5 ? .5 : 1; store.set('speed', S.speed); btn(); };
  $('#mi', el).onclick = e => { mir = !mir; e.currentTarget.setAttribute('aria-pressed', mir); cut(() => { i = 0; t = on ? 0 : 1; tilt = null; lap = 0; load(); }); };
  btn(); load(); raf = requestAnimationFrame(n => { last = n; tick(n); });
  const ro = new ResizeObserver(() => load()); ro.observe(sv);
  return { play() { if (calm || (on && !stop)) return; stop = false; then = false; on = true; rest = 0; btn(); }, pause() { on = false; btn(); }, stop() { cancelAnimationFrame(raf); ro.disconnect(); }, phase(n) { one(b.steps.findIndex(s => s.i === n)); } };
}

/* ---------- pohledy ---------- */
const card = d => `<a class="card ${d.gear}" href="#${d.id}">${thumb(d)}<div><h3>${d.nazev}</h3><p>${d.cil}</p><small>${LVL[d.lvl]}, ${d.min} min${S.fav.includes(d.id) ? ', <span class="ok">oblíbené</span>' : ''}${S.done.includes(d.id) ? ', <span class="ok">umím</span>' : ''}</small></div></a>`;
const norm = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const HAY = Object.fromEntries(DR.map(d => [d.id, norm([d.nazev, d.cil, d.g, SEC[d.sec].n, ...d.ph.map(p => p.nazev + ' ' + p.text)].join(' '))]));
function list(sec) {
  const q = norm(S.q.trim()).split(/\s+/).filter(Boolean);
  const r = DR.filter(d => (q.length || S.only ? 1 : d.sec === sec) && (!S.lvl || d.lvl === S.lvl) && (!S.only || S[S.only].includes(d.id)) && q.every(w => HAY[d.id].includes(w)));
  const g = {}; for (const d of r) (g[(q.length || S.only ? SEC[d.sec].n + ': ' : '') + d.g] ??= []).push(d);
  $('#list').innerHTML = r.length ? Object.entries(g).map(([n, a]) => `<div class="grp"><h2>${n}</h2><span class="meta">${count(a.length)}</span></div><div class="cards">${a.map(card).join('')}</div>`).join('') : `<p style="padding:32px 0">Nic neodpovídá. Zkus jiné slovo${S.only ? ', nebo si nejdřív nějaké cvičení označ v jeho detailu' : ' nebo jinou úroveň'}.</p>`;
}
const HERO = { zaklady: 'odrazy-vpred', hokej: 'prekladani-zrychleni', kraso: 'trojka-vpred-ven', inline: 'had', sucho: 'bruslarske-skoky' };
function home(sec, scroll) {
  lastSec = sec; const h = BY[HERO[sec]], n = s => DR.filter(d => d.sec === s).length;
  const a = s => `<a href="#${s}" ${s === sec ? 'aria-current="true"' : ''}><b>${SEC[s].n}</b>${SEC[s].d} ${count(n(s))}.</a>`;
  app.innerHTML = `<section class="hero"><div class="in"><div class="top"><div><h1>${SEC[sec].n}: ${h.nazev.toLowerCase()}</h1><p>Modrá je levá noha, červená pravá. Šipka na brusli ukazuje špičku. Čím větší žlutý bod, tím víc váhy noha nese. Široká stopa znamená smyk: je tak široká, jak velká část nože se sune po ledě.</p></div><a class="btn" href="#${h.id}">Otevřít celé cvičení</a></div><div id="pl"></div></div></section>
  <div class="in"><div class="tree">${a('zaklady')}<svg class="fork" viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V8M25 22V8H75V22" fill="none" stroke="var(--on)" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>${a('hokej')}${a('kraso')}${a('inline')}${a('sucho')}</div>
  <a class="pband" href="#plany"><b>Nevíš, kde začít?</b><span>Vyber si plán, třeba prvních 5 lekcí na ledě, a nech se provést hlasem.</span></a>
  <div class="fil" id="seznam"><input type="search" id="q" placeholder="Hledat ve všech ${DR.length} cvičeních" aria-label="Hledat cvičení"><div class="row" id="lv">${['Vše', ...LVL.slice(1)].map((x, i) => `<button data-l="${i}" aria-pressed="${S.lvl === i}">${x}</button>`).join('')}</div></div>
  <div class="row"><button data-o="fav" aria-pressed="${S.only === 'fav'}">Oblíbené</button><button data-o="done" aria-pressed="${S.only === 'done'}">Umím</button></div><div id="list"></div><section id="mob" class="mob" hidden></section></div>`; mob();
  $('#q').value = S.q; $('#q').oninput = e => { S.q = e.target.value; list(sec); };
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { S.lvl = +b.dataset.l; app.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', x === b)); list(sec); });
  app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { S.only = S.only === b.dataset.o ? '' : b.dataset.o; app.querySelectorAll('[data-o]').forEach(x => x.setAttribute('aria-pressed', x.dataset.o === S.only)); list(sec); });
  list(sec); player = makePlayer($('#pl'), h);
}
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
let ac; const beep = () => { try { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; g.gain.value = .15; o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .5); } catch {} };
function detail(d) {
  const pi = S.plan.indexOf(d.id), next = pi >= 0 ? BY[S.plan[pi + 1]] : null, same = DR.filter(x => x.sec === d.sec), k = same.indexOf(d);
  app.innerHTML = `<div class="in"><div class="head"><div><a href="#${d.sec}">‹ ${SEC[d.sec].n}</a><h1>${d.nazev}</h1><p id="cil"></p></div><div class="row"><button id="hl" class="prim">Spustit s hlasem</button><button id="fav"></button><button id="done"></button><button id="add"></button></div></div>
  <div id="pl" data-big="1"></div><div class="cols"><section><h2>Jak na to</h2><p class="meta">Klepni na fázi a nákres se na ní zastaví.</p><ol class="st" id="st"></ol></section>
  <section><h2>Kolik</h2><p id="dav" style="margin:8px 0 20px"></p><h2>Časté chyby</h2><ul class="ch" id="ch"></ul><p class="tip" id="tip"></p>
  <h2>Časovač</h2><div class="big" id="tm" role="timer">${mmss(d.min * 60)}</div><div class="row"><button id="ts" class="prim">Spustit</button><button id="tr">Znovu</button><button id="tp">+1 min</button><button id="zp">Zapsat do pokroku</button></div><p class="meta" id="nap" role="status" style="margin-top:8px"></p>
  ${pi >= 0 ? `<p style="margin-top:16px">${pi + 1}. z ${S.plan.length} v tréninku. ${next ? `Dál: <a href="#${next.id}">${next.nazev}</a>` : 'Poslední cvičení, hotovo.'} <a href="#trenink">Celý trénink</a></p>` : ''}</section></div>
  <div class="row" style="justify-content:space-between">${same[k - 1] ? `<a class="btn" href="#${same[k - 1].id}">‹ ${same[k - 1].nazev}</a>` : '<span></span>'}${same[k + 1] ? `<a class="btn" href="#${same[k + 1].id}">${same[k + 1].nazev} ›</a>` : ''}</div>
  <p class="rep"><b>Nesedí něco?</b> <a href="${issue(d)}" target="_blank" rel="noopener">Nahlásit chybu na GitHubu</a> (potřebuješ tam účet), nebo <button id="cp" class="lnk">zkopírovat text cvičení</button> a poslat ho, komu chceš. Trenér může projít <a href="#trener">všechna cvičení najednou</a>.</p></div>`;
  const nap = () => { const l = lastOf(d.id); $('#nap').textContent = l ? `Naposledy ${agoT(ago(l))} (${cz(l)}).` : 'Zatím bez záznamu.'; }; nap();
  $('#hl').onclick = () => ride([d.id], d.nazev, '', d.id); $('#cp').onclick = e => copy(plain(d), e.currentTarget);
  $('#zp').onclick = () => { addLog(d.id, d.min); nap(); $('#nap').textContent = `Zapsáno ${d.min} min. ` + $('#nap').textContent; };
  const tog = (id, arr, a, b) => { const el = $('#' + id), r = () => { const o = S[arr].includes(d.id); el.textContent = o ? b : a; el.setAttribute('aria-pressed', o); }; el.onclick = () => { S[arr] = S[arr].includes(d.id) ? S[arr].filter(x => x !== d.id) : [...S[arr], d.id]; store.set(arr, S[arr]); r(); }; r(); };
  tog('fav', 'fav', 'Do oblíbených', 'Oblíbené'); tog('done', 'done', 'Už umím', 'Umím'); tog('add', 'plan', 'Přidat do tréninku', 'V tréninku');
  let sec = d.min * 60, run = false, end = 0; const tm = $('#tm'), ts = $('#ts');
  const show = () => { tm.textContent = mmss(sec); ts.textContent = run ? 'Pauza' : 'Spustit'; };
  ts.onclick = () => { ac ??= window.AudioContext && new AudioContext(); if (!sec) sec = d.min * 60; run = !run; end = Date.now() + sec * 1000; show(); };
  $('#tr').onclick = () => { run = false; sec = d.min * 60; show(); }; $('#tp').onclick = () => { sec += 60; end += 60000; show(); };
  timer = setInterval(() => { if (!run) return; sec = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (!sec) { run = false; beep(); addLog(d.id, d.min); nap(); } show(); }, 250);
  const fill = v => {
    $('#cil').textContent = v.cil; $('#dav').textContent = v.davka; $('#tip').textContent = v.tip; $('#ch').innerHTML = v.ch.map(c => `<li>${c}</li>`).join('');
    const bs = build(v).steps;
    $('#st').innerHTML = v.ph.map((p, i) => {
      const e = k => EN[v.gear][edge(bs.find(s => s.i === i), k, .9)], kde = f => f < 35 ? 'pata' : f < 47 ? 'střed až pata' : f <= 56 ? 'střed chodidla' : f <= 70 ? 'přední část chodidla' : 'bříška prstů';
      const w = p.air ? 'Ve vzduchu' : p.floor ? `Váha: ${p.floor}` : `Váha: levá ${p.w} %, pravá ${100 - p.w} %. Tlak: ${p.faL === p.faR ? kde(p.faL) : `levá ${kde(p.faL)}, pravá ${kde(p.faR)}`}.${v.gear === 'zem' ? '' : ` Levá: ${e('L')}, pravá: ${e('R')}.`}`;
      return `<li><button data-i="${i}"><b>${p.nazev}</b>${p.text}<span class="meta">${w}</span></button></li>`;
    }).join('');
    $('#st').querySelectorAll('button').forEach(b => b.onclick = () => { player.phase(+b.dataset.i); if ($('#pl').getBoundingClientRect().bottom < 200) $('#pl').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); });
  };
  let shown = null;
  player = makePlayer($('#pl'), d, (v, i) => { if (shown !== v) { shown = v; fill(v); } $('#st').querySelectorAll('button').forEach((b, n) => b.setAttribute('aria-current', n === i)); });
}
function gen(sec, min, lvl) {
  const mixed = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const ice = SEC[sec].g === 'led', ok = d => d.lvl <= lvl, out = []; let left = min;
  const take = (a, lim) => { for (const d of a) if (!out.includes(d) && d.min <= left && lim > 0) { out.push(d); left -= d.min; lim -= d.min; } };
  const base = DR.filter(d => d.sec === (ice ? 'zaklady' : sec) && d.lvl <= Math.min(lvl, 2));
  take(mixed(base.filter(d => d.lvl === 1)), min * .25);
  const pool = DR.filter(d => d.sec === sec && ok(d)), gr = {}; for (const d of mixed(pool)) (gr[d.g] ??= []).push(d);
  const rr = []; for (let i = 0; i < 20; i++) for (const g in gr) if (gr[g][i]) rr.push(gr[g][i]);
  take(rr, min); take(mixed(base), left);
  const order = Object.fromEntries(DR.map((d, i) => [d.id, i])); return out.sort((a, b) => order[a.id] - order[b.id]).map(d => d.id);
}
function training() {
  const o = store.get('gen', { s: 'zaklady', m: 30, l: 1 });
  app.innerHTML = `<div class="in"><div class="head"><div><h1>Můj trénink</h1><p>Nech si sestavit jednotku podle času, přidávej si cvičení z jejich detailu, nebo převezmi lekci z <a href="#plany">plánů</a>.</p></div></div>
  <div class="form"><label>Zaměření<select id="g1">${Object.keys(SEC).map(s => `<option value="${s}">${SEC[s].n}</option>`).join('')}</select></label><label>Délka<select id="g2">${[15, 30, 45, 60].map(m => `<option value="${m}">${m} minut</option>`).join('')}</select></label><label>Nejvýš úroveň<select id="g3">${[1, 2, 3].map(l => `<option value="${l}">${LVL[l]}</option>`).join('')}</select></label><button id="g4" class="prim">Sestavit nový</button></div><div id="pn"></div></div>`;
  $('#g1').value = o.s; $('#g2').value = o.m; $('#g3').value = o.l;
  let undo = null;
  const show = () => {
    store.set('plan', S.plan); const t = S.plan.reduce((a, x) => a + BY[x].min, 0);
    $('#pn').innerHTML = (S.plan.length ? `<div class="row" style="justify-content:space-between"><div class="big">${t} min</div><div class="row"><button class="prim" id="go">Spustit s hlasem</button><a class="btn" href="#${S.plan[0]}">Otevřít první cvičení</a></div></div><ol class="plan">${S.plan.map((x, i) => `<li><a href="#${x}">${BY[x].nazev}</a><span class="meta">${SEC[BY[x].sec].n}, ${BY[x].min} min</span><span class="row"><button data-u="${i}" aria-label="Posunout výš: ${BY[x].nazev}" ${i ? '' : 'disabled'}>↑</button><button data-x="${i}">Odebrat</button></span></li>`).join('')}</ol>` : '<p style="padding:20px 0">Trénink je zatím prázdný. Vyber zaměření a délku a stiskni Sestavit nový.</p>') + (undo ? '<button id="un">Vrátit poslední změnu</button>' : '');
    $('#pn').querySelectorAll('[data-x]').forEach(b => b.onclick = () => { undo = S.plan; S.plan = S.plan.filter((_, i) => i !== +b.dataset.x); show(); });
    $('#pn').querySelectorAll('[data-u]').forEach(b => b.onclick = () => { const i = +b.dataset.u; undo = S.plan; S.plan = [...S.plan]; [S.plan[i - 1], S.plan[i]] = [S.plan[i], S.plan[i - 1]]; show(); });
    if (S.plan.length) $('#go').onclick = () => ride([...S.plan], 'Můj trénink', '', 'trenink');
    if (undo) $('#un').onclick = () => { S.plan = undo; undo = null; show(); };
  };
  $('#g4').onclick = () => { const v = { s: $('#g1').value, m: +$('#g2').value, l: +$('#g3').value }; store.set('gen', v); undo = S.plan; S.plan = gen(v.s, v.m, v.l); show(); };
  show();
}
/* ---------- záznam cvičení ---------- */
const day = (t = Date.now()) => new Date(t).toLocaleDateString('sv'); // RRRR-MM-DD v místním čase
const log = () => store.get('log', []).filter(x => BY[x.id]);
const addLog = (id, m) => store.set('log', [...store.get('log', []), { d: day(), id, m: Math.max(1, Math.round(m)) }].slice(-3000));
const lastOf = id => log().filter(x => x.id === id).map(x => x.d).sort().pop();
const cz = d => { const [y, m, n] = d.split('-').map(Number); return `${n}. ${m}.${y === new Date().getFullYear() ? '' : ' ' + y}`; };
const ago = d => Math.round((new Date(day()) - new Date(d)) / 864e5);
const agoT = n => n <= 0 ? 'dnes' : n === 1 ? 'včera' : `před ${n} dny`;
const toggleIn = (k, id) => { S[k] = S[k].includes(id) ? S[k].filter(x => x !== id) : [...S[k], id]; store.set(k, S[k]); };
const mins = ids => ids.reduce((a, x) => a + BY[x].min, 0);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const copy = async (text, el) => { let ok = true; try { await navigator.clipboard.writeText(text); } catch { ok = false; } const o = el.textContent; el.textContent = ok ? 'Zkopírováno' : 'Kopírování se nepovedlo'; setTimeout(() => el.textContent = o, 2000); };
const ride = (ids, name, key = '', back = '') => { store.set('run', { ids, name, key, back }); location.hash = 'jizda'; };

/* ---------- plány ---------- */
const PL = Object.fromEntries(PLANS.map(p => ['plan-' + p.id, p]));
const les = () => store.get('les', []);
const nextLes = p => p.l.findIndex((_, i) => !les().includes(p.id + ':' + i));
const lekci = n => n + (n === 1 ? ' lekce' : n < 5 ? ' lekce' : ' lekcí');
function plans() {
  app.innerHTML = `<div class="in"><div class="head"><div><h1>Plány</h1><p>Hotové lekce, které na sebe navazují. Každou můžeš spustit s hlasem a nechat se provést od začátku do konce.</p></div></div>
  <div class="cards plans">${PLANS.map(p => { const h = p.l.filter((_, i) => les().includes(p.id + ':' + i)).length; return `<a class="card ${SEC[p.sec].g}" href="#plan-${p.id}">${thumb(BY[p.l[p.l.length - 1].x.at(-1)])}<div><h3>${p.n}</h3><p>${p.d}</p><small>${SEC[p.sec].n}, ${lekci(p.l.length)}${h ? `, <span class="ok">hotovo ${h} z ${p.l.length}</span>` : ''}</small></div></a>`; }).join('')}</div></div>`;
}
function planView(p) {
  const nx = nextLes(p);
  app.innerHTML = `<div class="in"><div class="head"><div><a href="#plany">‹ Plány</a><h1>${p.n}</h1><p>${p.d} ${p.pro}</p></div>${nx >= 0 ? `<button class="prim" data-go="${nx}">${nx ? 'Pokračovat' : 'Začít'} ${nx + 1}. lekcí s hlasem</button>` : '<p class="ok">Celý plán máš hotový.</p>'}</div>
  ${p.l.map((l, i) => { const k = p.id + ':' + i, h = les().includes(k); return `<section class="les${h ? ' done' : ''}"><div class="grp"><h2>${i + 1}. ${l.n}</h2><span class="meta">${mins(l.x)} min${h ? ', <span class="ok">hotovo</span>' : ''}</span></div>
    <ol class="lx">${l.x.map(x => `<li><a href="#${x}">${BY[x].nazev}</a> <span class="meta">${BY[x].min} min, ${BY[x].cil.replace(/\.$/, '')}</span></li>`).join('')}</ol>
    <p class="um"><b>Na další lekci jdi, až:</b> ${l.u[0].toLowerCase() + l.u.slice(1)}</p>
    <div class="row"><button data-go="${i}">Spustit s hlasem</button><button data-my="${i}">Převzít do Mého tréninku</button><button data-h="${k}" aria-pressed="${h}">${h ? 'Hotovo' : 'Označit jako hotové'}</button></div></section>`; }).join('')}</div>`;
  app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const i = +b.dataset.go; ride(p.l[i].x, `${p.n}: ${p.l[i].n}`, p.id + ':' + i, 'plan-' + p.id); });
  app.querySelectorAll('[data-my]').forEach(b => b.onclick = () => { if (S.plan.length && !confirm('Nahradit současný Můj trénink touto lekcí?')) return; S.plan = [...p.l[+b.dataset.my].x]; store.set('plan', S.plan); location.hash = 'trenink'; });
  app.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { const k = b.dataset.h, a = les(), y = scrollY; store.set('les', a.includes(k) ? a.filter(x => x !== k) : [...a, k]); planView(p); scrollTo(0, y); });
}

/* ---------- jízda s hlasem ---------- */
const csVoice = () => window.speechSynthesis?.getVoices().filter(v => /^cs/i.test(v.lang)).sort((a, b) => b.localService - a.localService)[0]; // hlas v zařízení mluví i bez signálu
const spoken = s => s.replace(/(\d)\s*×/g, '$1 krát').replace(/(\d)\s*m\b/g, '$1 metrů').replace(/(\d)\s*s\b/g, '$1 sekund').replace(/(\d)\s*min\b/g, '$1 minut').replace(/(\d)\s*%/g, '$1 procent').replace(/\s*\([^)]*\)/g, '');
let leave = null;
function ice() {
  const R = store.get('run', null), ids = (R?.ids || []).filter(x => BY[x]);
  if (!ids.length) { location.replace('#plany'); return; }
  document.body.classList.add('ride');
  let n = 0, mode = 'ready', k = -1, pause = false, left = 0, spent = 0, last = Date.now(), cue = -1, said = new Set, tok = 0, to = 0, lock = null, dead = false, voice = store.get('voice', true);
  const did = [], D = () => BY[ids[n]];
  app.innerHTML = `<div class="ice"><div class="itop"><span id="ic"></span><button id="ix">Ukončit</button></div><div id="ib"></div><div id="ip"></div><div class="ictl" id="ik"></div></div>`;
  const awake = async () => { try { if (!dead && document.visibilityState === 'visible') lock = await navigator.wakeLock?.request('screen'); } catch {} };
  const vis = () => { if (mode !== 'ready' && mode !== 'end') awake(); };
  document.addEventListener('visibilitychange', vis);
  const hush = () => { tok++; clearTimeout(to); try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch {} };
  // text se řekne, bez českého hlasu zůstane na displeji tak dlouho, aby šel přečíst
  function say(text, cb) {
    hush(); const my = tok, done = () => { if (my === tok) { tok++; clearTimeout(to); cb?.(); } }, est = 1400 + text.length * 72, v = csVoice();
    if (voice && window.speechSynthesis && v) { const u = new SpeechSynthesisUtterance(spoken(text)); u.voice = v; u.lang = v.lang; u.rate = .95; const t0 = Date.now(); let bad = false; const soon = () => { const w = est - (Date.now() - t0); clearTimeout(to); to = setTimeout(done, Math.max(0, w)); }; u.onerror = () => { if (my === tok && !bad) { bad = true; soon(); } }; u.onend = () => { if (my !== tok || bad) return; Date.now() - t0 < est * .2 ? soon() : done(); }; ice.u = u; speechSynthesis.speak(u); to = setTimeout(done, est * 2 + 4000); }
    else to = setTimeout(done, est);
  }
  const btns = a => { $('#ik').innerHTML = a.map(([t, , p], i) => `<button data-b="${i}" class="${p ? 'prim' : ''}">${t}</button>`).join(''); $('#ik').querySelectorAll('button').forEach((b, i) => b.onclick = a[i][1]); };
  const body = (h, p, big = '') => { $('#ib').innerHTML = `${big !== '' ? `<div class="iclk" role="timer">${big}</div>` : ''}<h1>${h}</h1><p>${p}</p>`; };
  const head = () => { $('#ic').textContent = `${n + 1}. z ${ids.length}: ${D().nazev}`; };
  const pbtn = () => [pause ? 'Pokračovat' : 'Pauza', () => { pause = !pause; if (pause) { hush(); player?.pause(); } else if (mode === 'tell') tell(); else if (mode === 'go') player?.play(); ctl(); }, 1];
  function ctl() {
    if (mode === 'tell') btns([pbtn(), ['Rovnou jet', () => { pause = false; go(); }]]);
    if (mode === 'go') btns([pbtn(), ['Zopakovat', () => { pause = false; k = 0; tell(true); }], ['Další', () => fin()]]);
    if (mode === 'rest') btns([['Začít hned', () => begin(), 1], pbtn()]);
  }
  function begin() { // načte nákres a řekne název
    pause = false; mode = 'tell'; k = -1; left = D().min * 60; spent = 0; said = new Set; head();
    player?.stop(); $('#ip').innerHTML = ''; player = makePlayer($('#ip'), D()); tell();
  }
  function tell() {
    mode = 'tell'; ctl(); const d = D();
    if (k < 0) { body(d.nazev, d.cil); player.play(); say(`${d.nazev}. ${d.cil}`, () => { k = 0; tell(); }); return; }
    if (k >= d.ph.length) { body('Kolik', d.davka); player.play(); say(`${d.davka}. Teď ty.`, go); return; }
    const p = d.ph[k]; body(p.nazev, p.text); player.phase(k); say(`${p.nazev}. ${p.text}`, () => { k++; tell(); });
  }
  function go() { hush(); mode = 'go'; cue = -1; last = Date.now(); player.play(); beep(); ctl(); tick(); }
  function fin() {
    hush(); if (spent >= 30) { addLog(D().id, spent / 60); const o = did.find(x => x.id === D().id); if (o) o.s += spent; else did.push({ id: D().id, s: spent }); }
    spent = 0; if (n + 1 >= ids.length) return end();
    n++; mode = 'rest'; pause = false; left = 20; last = Date.now(); head(); player?.stop(); $('#ip').innerHTML = ''; player = makePlayer($('#ip'), D()); ctl(); tick(); say(`Hotovo. Další cvičení: ${D().nazev}.`);
  }
  function end() {
    mode = 'end'; player?.stop(); player = null; $('#ip').innerHTML = ''; lock?.release?.().catch(() => {}); lock = null;
    const ok = did.length * 2 >= ids.length; if (R.key && ok && !les().includes(R.key)) store.set('les', [...les(), R.key]);
    const m = Math.round(did.reduce((a, x) => a + x.s, 0) / 60); $('#ic').textContent = R.name;
    body(did.length ? 'Hotovo' : 'Nic se nezapsalo', did.length ? `${count(did.length)}, ${m} min. Je to zapsané v Pokroku. Co už umíš?` : 'Cvičení se zapíše, až ho děláš aspoň půl minuty.');
    $('#ip').innerHTML = `<div class="row idone">${did.map(x => `<button data-d="${x.id}" aria-pressed="${S.done.includes(x.id)}">${BY[x.id].nazev}</button>`).join('')}</div>`;
    $('#ip').querySelectorAll('button').forEach(b => b.onclick = () => { toggleIn('done', b.dataset.d); b.setAttribute('aria-pressed', S.done.includes(b.dataset.d)); });
    btns([['Pokrok', () => location.hash = 'pokrok', 1], ['Zpět', () => location.hash = R.back || 'plany']]); if (did.length) say('Hotovo. Dobrá práce.');
  }
  function tick() {
    const now = Date.now(), dt = (now - last) / 1000; last = now; if (pause || mode !== 'go' && mode !== 'rest') return;
    left = Math.max(0, left - dt); const d = D(), sec = Math.ceil(left);
    if (mode === 'rest') { body(`Další: ${d.nazev}`, 'Vydýchej se. Začne to samo.', mmss(sec)); if (!sec) begin(); return; }
    const was = spent, tot = d.min * 60; spent = Math.min(tot, spent + dt); const mark = (key, at, text) => { if (was < at && spent >= at && !said.has(key)) { said.add(key); say(text); } };
    const c = Math.floor(spent / 12) % d.ph.length;
    if (c !== cue) { cue = c; body(d.ph[c].nazev, d.ph[c].text, mmss(sec)); } else $('.iclk').textContent = mmss(sec);
    d.ch.forEach((x, i) => mark('c' + i, 40 + i * 50, `Pozor na chybu: ${x[0].toLowerCase() + x.slice(1)}.`));
    mark('half', tot / 2, 'Polovina času.'); mark('end', tot - 15, 'Posledních patnáct sekund.');
    if (!sec) { beep(); fin(); }
  }
  timer = setInterval(tick, 250);
  $('#ix').onclick = () => { if (mode === 'go' || spent >= 30) { if (spent >= 30) { addLog(D().id, spent / 60); did.push({ id: D().id, s: spent }); } spent = 0; } hush(); if (did.length && mode !== 'end') end(); else location.hash = R.back || 'plany'; };
  const ready = () => {
    if (mode !== 'ready') return; const v = csVoice();
    $('#ic').textContent = R.name; body(ids.length > 1 ? `${count(ids.length)}, ${mins(ids)} min` : D().nazev, 'Ke každému cvičení nejdřív uslyšíš postup, pak se spustí čas. Displej zůstane svítit. Na telefon koukej, jen když stojíš.');
    $('#ip').innerHTML = `<div class="iset"><button id="iv" aria-pressed="${voice && !!v}" ${v ? '' : 'disabled'}>Český hlas: ${v ? voice ? 'zapnutý' : 'vypnutý' : 'není k dispozici'}</button>${v ? '' : '<p class="meta">Tento prohlížeč nemá český hlas. Pokyny uvidíš velkým písmem a konec času pípne.</p>'}</div>`;
    $('#iv').onclick = () => { voice = !voice; store.set('voice', voice); ready(); };
    btns([['Začít', () => { ac ??= window.AudioContext && new AudioContext(); ac?.resume?.(); awake(); begin(); }, 1]]);
  };
  ready(); window.speechSynthesis?.addEventListener?.('voiceschanged', ready);
  leave = () => { dead = true; hush(); lock?.release?.().catch(() => {}); document.removeEventListener('visibilitychange', vis); window.speechSynthesis?.removeEventListener?.('voiceschanged', ready); document.body.classList.remove('ride'); };
}

/* ---------- pokrok ---------- */
const share = (s, l) => { const a = DR.filter(d => d.sec === s && d.lvl === l); return a.length ? a.filter(d => S.done.includes(d.id)).length / a.length : 1; };
function suggest() {
  const L = log(), act = Object.keys(SEC).filter(s => S.done.concat(S.fav, L.map(x => x.id)).some(x => BY[x].sec === s)); if (!act.length) act.push('zaklady');
  // vyšší úroveň až po většině nižší, na ledě navíc až po základech
  const lvl = s => { let l = 1; while (l < 3 && share(s, l) >= .5 && ((s !== 'hokej' && s !== 'kraso') || share('zaklady', l) >= .4)) l++; return l; };
  const q = act.map(s => { const m = lvl(s); return DR.filter(d => d.sec === s && d.lvl <= m && !S.done.includes(d.id)).sort((a, b) => a.lvl - b.lvl); }), out = [];
  for (let i = 0; out.length < 4 && q.some(a => a[i]); i++) for (const a of q) if (a[i] && out.length < 4) out.push(a[i]);
  return out;
}
function progress() {
  const L = log(), by = {}; for (const x of L) if (!by[x.id] || x.d > by[x.id]) by[x.id] = x.d;
  const mon = new Date(day() + 'T12:00'); mon.setDate(mon.getDate() - (mon.getDay() + 6) % 7);
  const W = [...Array(8)].map((_, i) => { const a = new Date(mon); a.setDate(a.getDate() - 7 * (7 - i)); const b = new Date(a); b.setDate(b.getDate() + 6); const f = day(a), t = day(b), r = L.filter(x => x.d >= f && x.d <= t); return { f, t, m: r.reduce((s, x) => s + x.m, 0), n: new Set(r.map(x => x.d)).size }; });
  const mx = Math.max(...W.map(w => w.m), 30), old = Object.entries(by).filter(([, d]) => ago(d) >= 14).sort((a, b) => a[1] < b[1] ? -1 : 1).slice(0, 8), dni = n => n + (n === 1 ? ' den' : n > 1 && n < 5 ? ' dny' : ' dní');
  app.innerHTML = `<div class="in"><div class="head"><div><h1>Pokrok</h1><p>${L.length ? `Tento týden ${W[7].m} min, ${dni(W[7].n)} s tréninkem. Celkem ${L.reduce((a, x) => a + x.m, 0)} min.` : 'Zatím tu není žádný záznam. Zapíše se sám, když spustíš cvičení s hlasem nebo necháš doběhnout časovač.'}</p></div><a class="btn prim" href="#plany">Vybrat plán</a></div>
  ${L.length ? `<section><h2>Minuty za týden</h2><div class="wk">${W.map((w, i) => `<div title="${cz(w.f)} až ${cz(w.t)}: ${w.m} min, ${dni(w.n)}"><span>${w.m || ''}</span><i style="height:${w.m ? Math.max(3, w.m / mx * 120) : 0}px"></i><small>${i === 7 ? 'teď' : cz(w.f)}</small></div>`).join('')}</div></section>` : ''}
  <section><h2>Co umíš</h2><div class="kn">${Object.keys(SEC).map(s => { const a = DR.filter(d => d.sec === s), u = a.filter(d => S.done.includes(d.id)).length; return `<a href="#${s}"><span>${SEC[s].n}</span><i><b style="width:${u / a.length * 100}%"></b></i><span>${u} z ${a.length}</span></a>`; }).join('')}</div><p class="meta">Počítají se cvičení, která máš označená tlačítkem „Už umím“.</p></section>
  <section><h2>Zkus dál</h2><p class="meta">Nejnižší úroveň, kterou ještě nemáš hotovou, z částí, kterým se věnuješ.</p><div class="cards" style="margin-top:12px">${suggest().map(card).join('')}</div></section>
  ${old.length ? `<section><h2>Dlouho nezkoušené</h2><ol class="lx">${old.map(([x, d]) => `<li><a href="#${x}">${BY[x].nazev}</a> <span class="meta">${SEC[BY[x].sec].n}, naposledy ${agoT(ago(d))}</span></li>`).join('')}</ol><button id="ol">Spustit je s hlasem</button></section>` : ''}
  ${L.length ? `<section><h2>Poslední záznamy</h2><ol class="lx">${L.map((x, i) => [x, i]).slice(-10).reverse().map(([x]) => `<li><a href="#${x.id}">${BY[x.id].nazev}</a> <span class="meta">${cz(x.d)}, ${x.m} min</span></li>`).join('')}</ol><button id="un">Smazat poslední záznam</button></section>` : ''}</div>`;
  if (old.length) $('#ol').onclick = () => ride(old.map(x => x[0]), 'Dlouho nezkoušená', '', 'pokrok');
  if (L.length) $('#un').onclick = () => { const a = store.get('log', []); a.pop(); store.set('log', a); progress(); };
}

/* ---------- hlášení chyb a kontrola trenérem ---------- */
const REPO = 'https://github.com/gbread/na-hrane/issues/new';
const plain = d => `${d.nazev} (${SEC[d.sec].n}, #${d.id})\n` + d.ph.map((p, i) => `${i + 1}. ${p.nazev}: ${p.text}${p.air || p.floor ? '' : ` [váha levá ${p.w} %, pravá ${100 - p.w} %]`}`).join('\n');
const issue = d => `${REPO}?title=${encodeURIComponent('Chyba ve cvičení: ' + d.nazev)}&body=${encodeURIComponent('Co je špatně:\n\n\nJak to má být:\n\n\n---\n' + plain(d))}`;
const RISK = ['Skoky', 'Piruety', 'Zastavení a změny směru', 'Brzdění', 'Kroky a obraty', 'Obraty', 'Figury'];
function coach() {
  const rev = () => store.get('rev', {}), gr = {}; for (const d of DR) (gr[SEC[d.sec].n + ': ' + d.g] ??= []).push(d);
  const G = Object.entries(gr).sort((a, b) => { const r = x => { const i = RISK.indexOf(x[1][0].g); return i < 0 ? 99 : i; }; return r(a) - r(b); });
  app.innerHTML = `<div class="in"><div class="head"><div><h1>Kontrola trenérem</h1><p>Texty všech cvičení pohromadě. Trenér u každého označí, jestli sedí, a případně napíše opravu. Riziková cvičení jsou první. Výsledek zkopíruj a pošli.</p></div><div class="row"><button id="rc" class="prim">Zkopírovat výsledek</button></div></div><p id="rs" class="meta" role="status"></p>
  ${G.map(([n, a], i) => `<details class="rg" ${i ? '' : 'open'}><summary>${n} <span class="meta" data-g="${i}"></span></summary><div></div></details>`).join('')}</div>`;
  const stat = () => { const r = rev(), v = DR.filter(d => r[d.id]?.s); $('#rs').textContent = `Zkontrolováno ${v.length} z ${DR.length}, k opravě ${v.filter(d => r[d.id].s === 'ne').length}.`; G.forEach(([, a], i) => $(`[data-g="${i}"]`).textContent = `${a.filter(d => r[d.id]?.s).length} z ${a.length}`); };
  const put = (id, o) => { const r = rev(); r[id] = { ...r[id], ...o }; store.set('rev', r); stat(); };
  app.querySelectorAll('.rg').forEach((el, i) => { const open = () => { const box = $('div', el); if (!el.open || box.innerHTML) return; const r = rev();
    box.innerHTML = G[i][1].map(d => `<article data-r="${d.id}"><h3><a href="#${d.id}">${d.nazev}</a></h3><p>${d.cil} ${d.davka}.</p><ol>${d.ph.map(p => `<li><b>${p.nazev}.</b> ${p.text}${p.air || p.floor ? '' : ` <span class="meta">Levá ${p.w} %, pravá ${100 - p.w} %</span>`}</li>`).join('')}</ol><p class="meta">Chyby: ${d.ch.join('; ')}. Tip: ${d.tip}</p><div class="row"><button data-s="ok">Sedí</button><button data-s="ne">Opravit</button></div><textarea aria-label="Oprava: ${d.nazev}" placeholder="Co je špatně a jak to má být"></textarea></article>`).join('');
    box.querySelectorAll('article').forEach(a => { const id = a.dataset.r, t = $('textarea', a), paint = () => { const s = rev()[id]?.s; a.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s)); t.hidden = s !== 'ne'; }; t.value = r[id]?.t || ''; t.oninput = () => put(id, { t: t.value }); a.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { put(id, { s: rev()[id]?.s === b.dataset.s ? '' : b.dataset.s }); paint(); }); paint(); }); }; el.ontoggle = open; open(); });
  $('#rc').onclick = e => { const r = rev(), v = s => DR.filter(d => r[d.id]?.s === s); copy(`Na hraně, kontrola cvičení ${cz(day())}\n\nK opravě (${v('ne').length}):\n${v('ne').map(d => `- ${d.nazev} (#${d.id}): ${r[d.id].t || 'bez poznámky'}`).join('\n') || '-'}\n\nSedí (${v('ok').length}): ${v('ok').map(d => d.nazev).join(', ') || '-'}`, e.currentTarget); };
  stat();
}

/* ---------- instalace a práce bez signálu ---------- */
let inst = null; const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const web = !!$('link[rel=manifest]') && 'serviceWorker' in navigator;
function mob() {
  const el = $('#mob'); if (!el) return; if (!web || standalone) { el.hidden = true; return; }
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1, ready = !!navigator.serviceWorker.controller;
  el.hidden = false; el.innerHTML = `<div><h2>Do telefonu, i bez signálu</h2><p>${ready ? 'Aplikace je uložená v tomto zařízení a otevře se i na zimáku bez připojení.' : 'Aplikace se právě ukládá, aby šla otevřít i bez připojení.'} ${inst ? '' : ios ? 'Na plochu ji přidáš v Safari přes Sdílet a Přidat na plochu.' : 'Na plochu ji přidáš v nabídce prohlížeče, položka Nainstalovat nebo Přidat na plochu.'}</p></div>${inst ? '<button id="ins" class="prim">Přidat na plochu</button>' : ''}`;
  if (inst) $('#ins').onclick = async () => { const p = inst; inst = null; await p.prompt(); mob(); };
}
if (web) {
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); inst = e; mob(); }); addEventListener('appinstalled', () => { inst = null; mob(); });
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { mob(); if (!had) return; const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.innerHTML = 'Je tu nová verze. <button>Načíst</button>'; $('button', t).onclick = () => location.reload(); document.body.append(t); });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
}
function route() {
  const id = location.hash.slice(1); player?.stop(); player = null; clearInterval(timer); leave?.(); leave = null;
  const sec = SEC[id] ? id : BY[id] ? BY[id].sec : PL[id] ? 'plany' : ['trenink', 'plany', 'pokrok', 'jizda', 'trener'].includes(id) ? id : 'zaklady';
  $('#nav').innerHTML = [...Object.keys(SEC).map(s => [s, SEC[s].n]), ['plany', 'Plány'], ['trenink', 'Můj trénink'], ['pokrok', 'Pokrok']].map(([s, n]) => `<a href="#${s}" ${s === sec ? 'aria-current="page"' : ''}>${n}</a>`).join('');
  if (BY[id]) detail(BY[id]); else if (PL[id]) planView(PL[id]); else if (id === 'plany') plans(); else if (id === 'pokrok') progress(); else if (id === 'jizda') ice(); else if (id === 'trener') coach(); else if (id === 'trenink') training(); else { if (SEC[id]) { S.q = ''; S.only = ''; } home(sec); }
  const cur = $('#nav [aria-current]'); if (cur) $('#nav').scrollLeft = cur.offsetLeft - $('#nav').offsetLeft - 16;
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
window.claude?.hot?.snapshot?.(() => ({ q: S.q, lvl: S.lvl, only: S.only }));
const start = o => { S.q = o?.q || ''; S.lvl = o?.lvl || 0; S.only = o?.only || ''; const q = S.q, y = S.only; route(); if ((q || y) && $('#q')) { S.q = q; S.only = y; $('#q').value = q; app.querySelectorAll('[data-o]').forEach(x => x.setAttribute('aria-pressed', x.dataset.o === y)); list(SEC[location.hash.slice(1)] ? location.hash.slice(1) : 'zaklady'); } };
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start({});
}
