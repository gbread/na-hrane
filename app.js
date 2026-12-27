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
  return { stop() { cancelAnimationFrame(raf); ro.disconnect(); }, phase(n) { one(b.steps.findIndex(s => s.i === n)); } };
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
  <div class="fil" id="seznam"><input type="search" id="q" placeholder="Hledat ve všech ${DR.length} cvičeních" aria-label="Hledat cvičení"><div class="row" id="lv">${['Vše', ...LVL.slice(1)].map((x, i) => `<button data-l="${i}" aria-pressed="${S.lvl === i}">${x}</button>`).join('')}</div></div>
  <div class="row"><button data-o="fav" aria-pressed="${S.only === 'fav'}">Oblíbené</button><button data-o="done" aria-pressed="${S.only === 'done'}">Umím</button></div><div id="list"></div></div>`;
  $('#q').value = S.q; $('#q').oninput = e => { S.q = e.target.value; list(sec); };
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { S.lvl = +b.dataset.l; app.querySelectorAll('[data-l]').forEach(x => x.setAttribute('aria-pressed', x === b)); list(sec); });
  app.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { S.only = S.only === b.dataset.o ? '' : b.dataset.o; app.querySelectorAll('[data-o]').forEach(x => x.setAttribute('aria-pressed', x.dataset.o === S.only)); list(sec); });
  list(sec); player = makePlayer($('#pl'), h);
}
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
let ac; const beep = () => { try { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 880; g.gain.value = .15; o.connect(g).connect(ac.destination); o.start(); o.stop(ac.currentTime + .5); } catch {} };
function detail(d) {
  const pi = S.plan.indexOf(d.id), next = pi >= 0 ? BY[S.plan[pi + 1]] : null, same = DR.filter(x => x.sec === d.sec), k = same.indexOf(d);
  app.innerHTML = `<div class="in"><div class="head"><div><a href="#${d.sec}">‹ ${SEC[d.sec].n}</a><h1>${d.nazev}</h1><p id="cil"></p></div><div class="row"><button id="fav"></button><button id="done"></button><button id="add"></button></div></div>
  <div id="pl" data-big="1"></div><div class="cols"><section><h2>Jak na to</h2><p class="meta">Klepni na fázi a nákres se na ní zastaví.</p><ol class="st" id="st"></ol></section>
  <section><h2>Kolik</h2><p id="dav" style="margin:8px 0 20px"></p><h2>Časté chyby</h2><ul class="ch" id="ch"></ul><p class="tip" id="tip"></p>
  <h2>Časovač</h2><div class="big" id="tm" role="timer">${mmss(d.min * 60)}</div><div class="row"><button id="ts" class="prim">Spustit</button><button id="tr">Znovu</button><button id="tp">+1 min</button></div>
  ${pi >= 0 ? `<p style="margin-top:16px">${pi + 1}. z ${S.plan.length} v tréninku. ${next ? `Dál: <a href="#${next.id}">${next.nazev}</a>` : 'Poslední cvičení, hotovo.'} <a href="#trenink">Celý trénink</a></p>` : ''}</section></div>
  <div class="row" style="justify-content:space-between">${same[k - 1] ? `<a class="btn" href="#${same[k - 1].id}">‹ ${same[k - 1].nazev}</a>` : '<span></span>'}${same[k + 1] ? `<a class="btn" href="#${same[k + 1].id}">${same[k + 1].nazev} ›</a>` : ''}</div></div>`;
  const tog = (id, arr, a, b) => { const el = $('#' + id), r = () => { const o = S[arr].includes(d.id); el.textContent = o ? b : a; el.setAttribute('aria-pressed', o); }; el.onclick = () => { S[arr] = S[arr].includes(d.id) ? S[arr].filter(x => x !== d.id) : [...S[arr], d.id]; store.set(arr, S[arr]); r(); }; r(); };
  tog('fav', 'fav', 'Do oblíbených', 'Oblíbené'); tog('done', 'done', 'Už umím', 'Umím'); tog('add', 'plan', 'Přidat do tréninku', 'V tréninku');
  let sec = d.min * 60, run = false, end = 0; const tm = $('#tm'), ts = $('#ts');
  const show = () => { tm.textContent = mmss(sec); ts.textContent = run ? 'Pauza' : 'Spustit'; };
  ts.onclick = () => { ac ??= window.AudioContext && new AudioContext(); if (!sec) sec = d.min * 60; run = !run; end = Date.now() + sec * 1000; show(); };
  $('#tr').onclick = () => { run = false; sec = d.min * 60; show(); }; $('#tp').onclick = () => { sec += 60; end += 60000; show(); };
  timer = setInterval(() => { if (!run) return; sec = Math.max(0, Math.ceil((end - Date.now()) / 1000)); if (!sec) { run = false; beep(); } show(); }, 250);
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
  app.innerHTML = `<div class="in"><div class="head"><div><h1>Můj trénink</h1><p>Nech si sestavit jednotku podle času, nebo si cvičení přidávej z jejich detailu.</p></div></div>
  <div class="form"><label>Zaměření<select id="g1">${Object.keys(SEC).map(s => `<option value="${s}">${SEC[s].n}</option>`).join('')}</select></label><label>Délka<select id="g2">${[15, 30, 45, 60].map(m => `<option value="${m}">${m} minut</option>`).join('')}</select></label><label>Nejvýš úroveň<select id="g3">${[1, 2, 3].map(l => `<option value="${l}">${LVL[l]}</option>`).join('')}</select></label><button id="g4" class="prim">Sestavit nový</button></div><div id="pn"></div></div>`;
  $('#g1').value = o.s; $('#g2').value = o.m; $('#g3').value = o.l;
  let undo = null;
  const show = () => {
    store.set('plan', S.plan); const t = S.plan.reduce((a, x) => a + BY[x].min, 0);
    $('#pn').innerHTML = (S.plan.length ? `<div class="row" style="justify-content:space-between"><div class="big">${t} min</div><a class="btn prim" href="#${S.plan[0]}">Začít prvním cvičením</a></div><ol class="plan">${S.plan.map((x, i) => `<li><a href="#${x}">${BY[x].nazev}</a><span class="meta">${SEC[BY[x].sec].n}, ${BY[x].min} min</span><span class="row"><button data-u="${i}" aria-label="Posunout výš: ${BY[x].nazev}" ${i ? '' : 'disabled'}>↑</button><button data-x="${i}">Odebrat</button></span></li>`).join('')}</ol>` : '<p style="padding:20px 0">Trénink je zatím prázdný. Vyber zaměření a délku a stiskni Sestavit nový.</p>') + (undo ? '<button id="un">Vrátit poslední změnu</button>' : '');
    $('#pn').querySelectorAll('[data-x]').forEach(b => b.onclick = () => { undo = S.plan; S.plan = S.plan.filter((_, i) => i !== +b.dataset.x); show(); });
    $('#pn').querySelectorAll('[data-u]').forEach(b => b.onclick = () => { const i = +b.dataset.u; undo = S.plan; S.plan = [...S.plan]; [S.plan[i - 1], S.plan[i]] = [S.plan[i], S.plan[i - 1]]; show(); });
    if (undo) $('#un').onclick = () => { S.plan = undo; undo = null; show(); };
  };
  $('#g4').onclick = () => { const v = { s: $('#g1').value, m: +$('#g2').value, l: +$('#g3').value }; store.set('gen', v); undo = S.plan; S.plan = gen(v.s, v.m, v.l); show(); };
  show();
}
function route() {
  const id = location.hash.slice(1); player?.stop(); player = null; clearInterval(timer);
  const sec = SEC[id] ? id : BY[id] ? BY[id].sec : id === 'trenink' ? 'trenink' : 'zaklady';
  $('#nav').innerHTML = [...Object.keys(SEC).map(s => [s, SEC[s].n]), ['trenink', 'Můj trénink']].map(([s, n]) => `<a href="#${s}" ${s === sec ? 'aria-current="page"' : ''}>${n}</a>`).join('');
  if (BY[id]) detail(BY[id]); else if (id === 'trenink') training(); else { if (SEC[id]) { S.q = ''; S.only = ''; } home(sec); }
  const cur = $('#nav [aria-current]'); if (cur) $('#nav').scrollLeft = cur.offsetLeft - $('#nav').offsetLeft - 16;
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
window.claude?.hot?.snapshot?.(() => ({ q: S.q, lvl: S.lvl, only: S.only }));
const start = o => { S.q = o?.q || ''; S.lvl = o?.lvl || 0; S.only = o?.only || ''; const q = S.q, y = S.only; route(); if ((q || y) && $('#q')) { S.q = q; S.only = y; $('#q').value = q; app.querySelectorAll('[data-o]').forEach(x => x.setAttribute('aria-pressed', x.dataset.o === y)); list(SEC[location.hash.slice(1)] ? location.hash.slice(1) : 'zaklady'); } };
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start({});
}
