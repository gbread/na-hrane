/* Výpočet stopy, brusle, váhy a postavy ze zápisu v data.js */
const RAD = Math.PI / 180;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// kol = pokrčení stojného kolene, trup = předklon, fh/fk = volná noha (kyčel, koleno), dve = obě nohy stejně, a1/a2 = paže
const P = (kol, trup, fh, fk, o = {}) => ({ kol, trup, fh, fk, dve: 0, let: 0, hul: 0, a1: 55, a2: -30, ...o });
const POSE = {
  up: P(12, 4, 0, 0, { dve: 1, a1: 60, a2: 40 }), st: P(45, 22, 0, 0, { dve: 1 , a2: 35}), lo: P(75, 36, 0, 0, { dve: 1, a1: 70, a2: 45 }),
  dp: P(112, 48, 0, 0, { dve: 1, a1: 88, a2: 75 }), gl: P(55, 32, -42, 8), pass: P(45, 18, -8, 55), gu: P(28, 6, -36, 0, { a1: 78, a2: -55 }),
  ba: P(38, 8, 34, 6, { a1: 70, a2: -60 }), lf: P(20, 4, 62, 45, { a1: 75, a2: -50 }), sm: P(18, 45, -55, 0, { a1: 85, a2: -60 }),
  sp: P(6, 82, -98, 0, { a1: 105, a2: -70 }), sd: P(118, 50, 84, 0, { a1: 90, a2: 78 }), lu: P(92, 8, -58, 12, { a1: 80, a2: -80 }),
  lo1: P(65, 26, 5, 60), up1: P(10, 1, 14, 28, { a1: 28, a2: 14 }), ld: P(50, 12, -46, 0, { a1: 80, a2: -72 }), tk: P(16, 0, 78, 85, { a1: 105, a2: 70 }),
  air: P(14, 2, -22, 5, { let: 1, a1: 80, a2: -40 }), airx: P(6, 0, 10, 22, { let: 1, a1: 25, a2: 12 }), airk: P(85, 28, 0, 0, { dve: 1, let: 1, a1: 85, a2: 60 }),
  hs: P(50, 32, 0, 0, { dve: 1, hul: 1, a1: 48, a2: 20 }), hl: P(82, 42, 0, 0, { dve: 1, hul: 1, a1: 52, a2: 25 }), hg: P(70, 42, -46, 6, { hul: 1, a1: 55, a2: -35 }),
  hp: P(58, 34, -12, 50, { hul: 1, a1: 50, a2: 15 }), hb: P(68, 26, 0, 0, { dve: 1, hul: 1, a1: 45, a2: -20 }), hgx: P(82, 55, -46, 6, { a1: 40, a2: -65 }),
  hr: P(34, 36, 76, 84, { hul: 1, a1: 60, a2: -30 }), hgy: P(84, 55, -14, 60, { a1: 30, a2: -65 }),
  hy: P(108, 74, -74, 0, { a1: 60, a2: -80 }), spl: P(8, 26, -74, 4, { let: 1, a1: 85, a2: -85 }),
  hrn: P(34, 36, 76, 84, { a1: 70, a2: -45 }), vy: { abs: 1, s: [176, 184, 38], v: [176, 184, 38], trup: 0, a1: 60, a2: 40, dve: 1 },
  // cviky na zemi
  kn2: { abs: 1, s: [180, 268, 165], v: [180, 268, 165], trup: 101, a1: 6, a2: -4, lez: 1, dve: 1 }, se0: { abs: 1, s: [88, 88, -70], v: [88, 88, -70], trup: 4, a1: 40, a2: 30, lez: 1, dve: 1 },
  br0: { abs: 1, s: [52, 160, 0], v: [52, 160, 0], trup: -92, a1: 88, a2: 90, lez: 1, dve: 1 }, kp0: { abs: 1, s: [176, 176, 0], v: [184, 184, 0], trup: 0, a1: 60, a2: 20, al: .7, rl: 96, rt: 66, yaw: 65, lez: 1 }, kp: { abs: 1, s: [176, 176, 0], v: [184, 184, 0], trup: 0, a1: 60, a2: 20, al: .7, rl: 78, rt: 78, yaw: 65, lez: 1 },
  pl: { abs: 1, s: [252, 252, 60], v: [252, 252, 60], trup: 86, a1: 2, a2: -2, lez: 1, dve: 1 }, br: { abs: 1, s: [65, 165, 0], v: [65, 165, 0], trup: -115, a1: 85, a2: 88, lez: 1, dve: 1 },
  brj: { abs: 1, s: [65, 165, 0], v: [65, 65, -60], trup: -115, a1: 85, a2: 88, lez: 1 }, db: { abs: 1, s: [4, 92, -60], v: [80, 86, -70], trup: -90, a1: 178, a2: 140, lez: 1 }, db0: { abs: 1, s: [4, 92, -60], v: [4, 92, -60], trup: -90, a1: 178, a2: 176, lez: 1, dve: 1 },
  se: { abs: 1, s: [88, 88, -70], v: [88, 88, -70], trup: 48, a1: 102, a2: 96, lez: 1, dve: 1 }, ws: { abs: 1, s: [92, 180, 0], v: [92, 180, 0], trup: 0, a1: 25, a2: 18, dve: 1 },
  mc: { abs: 1, s: [252, 252, 60], v: [80, 235, 40], trup: 86, a1: 2, a2: -2, lez: 1 },
  dq: P(112, 48, 0, 0, { dve: 1, a1: 88, a2: 75, yaw: 50 }),
  // polohy na zemi: směry článků zadané přímo (0 nahoru, 90 vpřed, 180 dolů, 270 vzad): stehno, holeň, sklon boty; s = přední/horní noha, v = druhá
  fall: { abs: 1, s: [128, 196, 20], v: [146, 176, 0], trup: 24, a1: 62, a2: 48, al: .62, rl: 97, rt: 56, yaw: 50, lez: 1 },
  kn: { abs: 1, s: [180, 268, 165], v: [180, 268, 165], trup: 94, a1: 6, a2: -4, lez: 1, dve: 1 },
  hk: { abs: 1, s: [80, 180, 0], v: [186, 268, 165], trup: 12, a1: 42, a2: 34, lez: 1 }
};

function parsePhase(line) {
  const [nazev, text, w, fa, pose, m] = line.split('|');
  const f = fa.split('/').map(Number);
  const p = { nazev, text, w: +w, faL: f[0], faR: f[1] ?? f[0], pose: pose.trim(), L: null, R: null, back: false, rot: null, cusp: 0, toeL: null, toeR: null, cone: '', puck: false, air: false, floor: '', rep: 1, grp: '', tf: false };
  const t = m.trim().split(/\s+/);
  p.len = +t[0]; p.turn = +t[1];
  for (const k of t.slice(2)) {
    let r;
    if (k === 'b') p.back = true;
    else if (k === 't') p.tf = true;   // nohy zapsané vůči směru jízdy: tělo se otáčí, nože drží stopu
    else if (k === 'air') p.air = true;
    else if (k === 'k' || k === 'kc') p.cone = k;
    else if (k[0] === 'x' || k[0] === 'X') { p.rep = +k.slice(1); p.grp = k; }
    else if (k[0] === 'z') p.floor = k.slice(1).replace(/_/g, ' ');
    else if (k === 'p') p.puck = true;
    else if (k[0] === 'r') p.rot = k.slice(1).split(',').map(Number);
    else if (k[0] === 'c') p.cusp = +k.slice(1);
    else if ((r = k.match(/^\^([LR]?)(-?\d+)$/))) { const a = +r[2]; if (!r[1]) { p.toeL = a; p.toeR = -a; } else p['toe' + r[1]] = a; }
    else if ((r = k.match(/^([LR])(-?\d+)(?:,(-?\d+))?(?:>(-?\d+)(?:,(-?\d+))?)?(?:~(-?\d+))?(?::([IOFT]))?$/))) {
      const has = r[4] !== undefined;
      p[r[1]] = { from: has ? [+r[2], +(r[3] || 0)] : null, to: has ? [+r[4], +(r[5] || 0)] : [+r[2], +(r[3] || 0)], mid: r[6] === undefined ? null : +r[6], e: r[7] || '' };
    } else throw Error('Neznámý zápis: ' + k + ' v ' + line);
  }
  return p;
}

const SEC = {
  zaklady: { n: 'Základy', d: 'Postoj, odraz, brzda, hrany a první obraty. Tudy začíná každý.', g: 'led' },
  hokej: { n: 'Hokejové bruslení', d: 'Starty, brzdy, těsné zatáčky, jízda vzad a práce s pukem.', g: 'led' },
  kraso: { n: 'Krasobruslení', d: 'Čisté hrany, obraty, figury, piruety a skoky.', g: 'led' },
  inline: { n: 'Inline', d: 'Bezpečné brzdění, technika na kolečkách a slalom.', g: 'kolecka' },
  sucho: { n: 'Na suchu', d: 'Pohyblivost, rovnováha, síla a odraz bez bruslí.', g: 'zem' }
};

function loadDrills(src) {
  const out = [];
  for (const sec in src) {
    let g = '', d;
    for (const l of src[sec].split('\n')) {
      const c = l[0], r = l.slice(1).trim();
      if (c === '=') g = r;
      else if (c === '#') { const [id, lvl, min, cy, nazev, cil, davka] = r.split('|'); d = { id, sec, g, lvl: +lvl, min: +min, cyk: cy === 'c', nazev, cil, davka, ph: [], ch: [], tip: '', gear: SEC[sec].g }; out.push(d); }
      else if (c === '>') d.ph.push(parsePhase(r));
      else if (c === '!') d.ch = r.split(';').map(s => s.trim());
      else if (c === '?') d.tip = r;
    }
  }
  return out;
}

// Zrcadlení: prohodí levou a pravou v pohybu i v textu
const swapTxt = s => s.replace(/(?<!\p{L})(v|do|na|z)?(lev|prav)(ou|ého|ému|ých|ým|ém|á|é|ý|a|o)(?!\p{L})/giu, (m, a = '', b, c) => {
  let n = b.toLowerCase() === 'lev' ? 'prav' : 'lev';
  if (b[0] !== b[0].toLowerCase()) n = n[0].toUpperCase() + n.slice(1);
  return a + n + c;
});
function mirror(d) {
  const f = o => o && { ...o, from: o.from && [-o.from[0], o.from[1]], to: [-o.to[0], o.to[1]], mid: o.mid === null ? null : -o.mid };
  const neg = v => v === null ? null : -v;
  return { ...d, cil: swapTxt(d.cil), davka: swapTxt(d.davka), tip: swapTxt(d.tip), ch: d.ch.map(swapTxt), ph: d.ph.map(p => ({ ...p, nazev: swapTxt(p.nazev), text: swapTxt(p.text), w: 100 - p.w, floor: swapTxt(p.floor), faL: p.faR, faR: p.faL, L: f(p.R), R: f(p.L), turn: -p.turn, rot: p.rot && p.rot.map(neg), cusp: -p.cusp, toeL: neg(p.toeR), toeR: neg(p.toeL) })) };
}

function build(d) {
  // x2 u sousedních fází = celá skupina se v nákresu opakuje
  const seq = []; for (let i = 0; i < d.ph.length;) { let j = i; while (j < d.ph.length && d.ph[j].grp === d.ph[i].grp) j++; for (let r = 0; r < d.ph[i].rep; r++) for (let k = i; k < j; k++) seq.push([d.ph[k], k]); i = j; }
  const T = seq.reduce((a, [p]) => a + p.turn, 0), len = seq.reduce((a, [p]) => a + p.len, 0);
  let reps = 1;
  if (d.cyk && len) reps = Math.abs(T) > 20 ? clamp(Math.ceil(360 / Math.abs(T) - .01), 1, 5) : len > 420 ? 1 : len < 120 ? 3 : 2;
  const steps = []; let x = 0, y = 0, h = 0, prev = null;
  for (let r = 0; r < reps; r++) seq.forEach(([p, i]) => {
    const s = { p, i, x, y, h, L: null, R: null };
    for (const k of 'LR') if (p[k]) {
      const was = prev && prev[k];
      s[k] = { a: p[k].from || (was ? was.b : p[k].to), b: p[k].to, mid: p[k].mid, e: p[k].e };
      const pt = prev && prev.p['toe' + k];
      s['t' + k] = [p['toe' + k] === null ? null : (was && !p.tf ? pt || 0 : p['toe' + k]), p['toe' + k]];
    }
    steps.push(s); prev = s;
    const e = body(s, 1); x = e.x; y = e.y; h = e.h;
  });
  // natoč dráhu na šířku
  if (Math.hypot(x, y) > 60 && Math.abs(T * reps) < 300) {
    const a = Math.atan2(y, x), c = Math.cos(-a), n = Math.sin(-a);
    for (const s of steps) { const X = s.x * c - s.y * n; s.y = s.x * n + s.y * c; s.x = X; s.h -= a; }
  }
  const e0 = body(steps[0], 0), e1 = body(steps[steps.length - 1], 1);
  const loop = Math.hypot(e1.x - e0.x, e1.y - e0.y) < 3 && Math.abs(wrap(e1.h - e0.h)) < .03;
  const B = { d, steps, reps, loop };
  link(B);
  const N = 32, b = [1e9, 1e9, -1e9, -1e9], see = (q, m) => { b[0] = Math.min(b[0], q.x - m); b[1] = Math.min(b[1], q.y - m); b[2] = Math.max(b[2], q.x + m); b[3] = Math.max(b[3], q.y + m); };
  const line = pts => 'M' + pts.map(q => q.x.toFixed(1) + ' ' + q.y.toFixed(1)).join('L');
  steps.forEach((s, i) => {
    s.tr = {}; s.fly = {}; s.sk = {};
    const m0 = stat(s.p).lez ? 92 : 26; see(body(s, 0), m0); see(body(s, 1), m0);
    const all = []; for (let j = 0; j <= N; j++) all.push(state(B, i, j / N));
    for (const k of 'LR') {
      const up = []; let on = [], was = false;
      all.forEach((q, j) => {
        const f = q[k]; see(f, 20);
        if (f.lift > .02) { up.push(f); was = true; return; }
        if (was) { if (!s[k]) return; on = []; was = false; }   // po přenosu začíná nová stopa
        on.push({ x: f.x, y: f.y, t: j / N });
      });
      if (on.length > 1 && !s.p.floor) {
        const cum = [0]; let skid = 0; on.forEach((q, j) => { if (j) cum.push(cum[j - 1] + Math.hypot(q.x - on[j - 1].x, q.y - on[j - 1].y)); if (s[k] && foot(s, k, warp(s, q.t)).skid) skid++; });
        s.tr[k] = { d: line(on), skid: skid > on.length * .6, t0: on[0].t, t1: on[on.length - 1].t, cum };
      }
      // smyk: kde nůž nejede ve směru špičky, zapamatuj polohu nože; šířka stopy = plocha, kterou nůž přejel
      if (d.gear !== 'zem' && slips(s, k) && !s.p.floor && !s.p.cusp && (s.p.tf || Math.abs(s.p.rot ? s.p.rot[1] - s.p.rot[0] : 0) < 100)) {
        let sk = [], run = [], far = 0, top = 0;
        const end = () => { if (far > 10 && top > .4) sk.push(...run); run = []; far = top = 0; };   // drobné srovnání nohy není smyk
        for (let j = 1; j <= N; j++) {
          const p = all[j - 1][k], q = all[j][k], l = Math.hypot(q.x - p.x, q.y - p.y);
          if (p.lift > .02 || q.lift > .02) { end(); continue; } if (l < .08) continue;
          const tan = Math.atan2(q.y - p.y, q.x - p.x), off = Math.max(Math.abs(Math.sin(p.ang - tan)), Math.abs(Math.sin(q.ang - tan)));
          if (off > .26) { run.push({ t: (j - 1) / N, p, q }); far += l; top = Math.max(top, off); } else end();
        }
        end(); if (sk.length > 1) s.sk[k] = sk;
      }
      if (up.length > 2) s.fly[k] = line(up);
    }
    if (s.p.cone) { const m = body(s, .5), c = s.p.cone === 'kc' ? 0 : 27 * Math.sign(s.p.turn); s.cone = { x: m.x - Math.sin(m.h) * c, y: m.y + Math.cos(m.h) * c }; see(s.cone, 14); }
  });
  // vodicí kruh: souvislý oblouk stejné křivosti aspoň přes 300°
  B.rings = [];
  for (let i = 0; i < steps.length;) {
    const c = steps[i].p.len && steps[i].p.turn / steps[i].p.len; let j = i, sum = 0;
    while (j < steps.length && c && Math.abs(steps[j].p.turn / (steps[j].p.len || 1) / c - 1) < .02) sum += Math.abs(steps[j++].p.turn);
    if (sum >= 300) { const s = steps[i], r = 1 / (c * RAD); B.rings.push({ x: s.x - Math.sin(s.h) * r, y: s.y + Math.cos(s.h) * r, r: Math.abs(r) }); }
    i = Math.max(j, i + 1);
  }
  B.box = b;
  return B;
}
// smýká se nůž záměrně? Jinak jede po své stopě: natočená špička, bokem otočené tělo, nebo na místě odtlačená jedna noha
function slips(s, k) {
  const f = s[k], o = s[k === 'L' ? 'R' : 'L'], toe = s['t' + k] && s['t' + k][1];
  if (!f || f.e === 'T' || s.p.pose === 'hr' || s.p.pose === 'hrn') return false;
  if (!s.p.len) return !s.p.turn && !s.p.rot && !!o && Math.hypot(f.a[0] - f.b[0], f.a[1] - f.b[1]) > 5 && Math.hypot(o.a[0] - o.b[0], o.a[1] - o.b[1]) < 3;
  return s.p.tf ? toe !== null && Math.abs(Math.sin(toe * RAD)) > .2 : toe !== null || !!s.p.rot;
}
// plocha smyku do času t: čtyřúhelníky mezi po sobě jdoucími polohami nože (z = měřítko brusle)
function swept(sk, gear, z, t = 1, now) {
  const [h, f] = gear === 'led' ? [-16, 17] : [-14, 14.5], E = (q, a) => [q.x + Math.cos(q.ang) * a * z, q.y + Math.sin(q.ang) * a * z];
  let o = '';
  const tri = (a, b, c) => { if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0) [b, c] = [c, b]; o += 'M' + [a, b, c].map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z'; };
  for (const { t: s, p, q } of sk) {
    if (s >= t) break;
    const e = now && t - s < 1 / 32 ? now : q, A = E(p, h), B = E(p, f), C = E(e, f), D = E(e, h);
    tri(A, B, C); tri(A, C, D);
  }
  return o;
}
// jaká část stopy je v čase t nakreslená
function drawn(tr, t) {
  if (t <= tr.t0) return 0; if (t >= tr.t1) return 1;
  const u = (t - tr.t0) / (tr.t1 - tr.t0) * (tr.cum.length - 1), j = Math.floor(u);
  return lerp(tr.cum[j], tr.cum[Math.min(j + 1, tr.cum.length - 1)], u - j) / (tr.cum[tr.cum.length - 1] || 1);
}

/* ---------- souvislý pohyb ----------
   Pořadí kroku: noha došlápne přesně na konci fáze, na začátku další se přenese váha a teprve potom se druhá zvedne. */
const win = (t, a, b) => ease(clamp((t - a) / (b - a), 0, 1));
const stepDur = s => Math.max(2.6, Math.abs(s.p.len) / 55);
// plynulá rychlost: na hranici fází navazuje, před stáním dobrzdí
function warp(s, t) {
  const [a, b] = s.sl; return t * (a + t * (3 - 2 * a - b + t * (a + b - 2)));
}
const side = k => k === 'R' ? 1 : -1;
function raw(s, k, t) {
  const b = body(s, t), q = footXY(s, k, t), dx = q.x - b.x, dy = q.y - b.y, c = Math.cos(b.bh), n = Math.sin(b.bh);
  return { X: dy * c - dx * n, Y: dx * c + dy * n, a: wrap(foot(s, k, t).ang - b.bh) };
}
function free(s, k) {
  const o = s[k === 'L' ? 'R' : 'L'], v = stat(s.p), me = skel(v), j = k === 'L' ? 'R' : 'L';
  if (s.p.air || !o) return { X: side(k) * 8, Y: s.p.air ? (me[k].an[0] - me[j].an[0]) * .25 : 0, a: 0 };
  const Y = clamp((me[k].an[0] - me[j].an[0]) * .6, -44, 44);
  const e = raw(s, j, 1);
  return { X: e.X + side(k) * (Math.abs(Y) > 20 ? 7 : 13), Y: e.Y + Y, a: side(k) * .2 };
}
function link(B) {
  const S = B.steps, n = S.length, at = i => B.loop ? S[(i + n) % n] : S[i];
  S.forEach((s, i) => {
    const pv = at(i - 1), nx = at(i + 1), v = s.p.len / stepDur(s), m = o => !s.p.len ? 0 : !o ? 1 : !o.p.len ? 0 : clamp((v + o.p.len / stepDur(o)) / 2 / v, 0, 2.4);
    s.sl = [m(pv), m(nx)];
    s.dr = pv ? wrap(body(pv, 1).bh - body(s, 0).bh) : 0; if (Math.abs(s.dr) < .01) s.dr = 0;
  });
  // sklon dráhy nohy na hranicích fází (na jednotku ujeté délky)
  S.forEach((s, i) => {
    const pv = at(i - 1), nx = at(i + 1), sl = (f, c, len) => len ? (f.b[c] - f.a[c]) / len : 0, cont = (p, q) => p && q && Math.hypot(p.b[0] - q.a[0], p.b[1] - q.a[1]) < .5;
    const mean = (a, b) => a * b > 0 ? 2 * a * b / (a + b) : 0;
    for (const k of 'LR') { const f = s[k]; if (!f || !s.p.len || f.mid !== null) continue;
      f.m = [0, 1].map(c => { const v = sl(f, c, s.p.len); return [pv && pv[k] ? cont(pv[k], f) ? pv.p.tf === s.p.tf ? mean(sl(pv[k], c, pv.p.len), v) : 0 : 0 : v, nx && nx[k] ? cont(f, nx[k]) ? nx.p.tf === s.p.tf ? mean(v, sl(nx[k], c, nx.p.len)) : 0 : 0 : v].map(m => m * s.p.len); });
    }
  });
  let crosser = '';
  const cross = (A, C, xo, k) => { // křížení nohou: došlap jde přední stranou, podtažená noha zadem
    const p = side(k) * (A.X - xo) < -2, q = side(k) * (C.X - xo) < -2;
    if (p === q) return 0; if (q) { crosser = k; return 24; } return crosser === k ? 24 : -24;
  };
  S.forEach((s, i) => {
    const pv = at(i - 1); s.o = {}; let lifts = [];
    for (const k of 'LR') if (s[k]) {
      const r = raw(s, k, 0), j = k === 'L' ? 'R' : 'L', o = s.o[k] = { dX: 0, dY: 0, da: 0 };
      if (pv && pv[k]) {
        const e = raw(pv, k, 1); o.E = e; o.dX = e.X - r.X; o.dY = e.Y - r.Y; o.da = wrap(e.a - r.a);
        if (Math.hypot(o.dX, o.dY) > 14) lifts.push(k);
      } else if (pv && pv[j]) {
        const e = raw(pv, j, 1), dx = r.X - e.X;
        if (Math.abs(dx) < 11 && Math.abs(r.Y - e.Y) < 22) o.dX = e.X + (Math.abs(dx) > 3 ? Math.sign(dx) : side(k)) * 13 - r.X;
      }
      if (!(pv && pv[k])) o.da = -s.dr;   // došlápnutá noha míří rovnou do nového směru
      o.S = { X: r.X + o.dX, Y: r.Y + o.dY, a: r.a + o.da };
    }
    // přejezd na druhou stranu: celé tělo se překlopí nad nohama, nic se nezvedá
    if (lifts.length && s.o.L && s.o.R && s.o.L.E && s.o.R.E && Math.abs(s.o.L.dX - s.o.R.dX) < 6) lifts = [];
    // lehčí noha se přesouvá první
    lifts.sort((a, b) => (a === 'L' ? s.p.w : 100 - s.p.w) - (b === 'L' ? s.p.w : 100 - s.p.w));
    lifts.forEach((k, n) => { const j = k === 'L' ? 'R' : 'L', o = s.o[k]; o.w = lifts.length > 1 ? [[.04, .36], [.4, .72]][n] : [.06, .46]; o.arc = s[j] ? cross(o.E, raw(s, k, .4), raw(s, j, .3).X, k) : 0; });
  });
  S.forEach((s, i) => {
    const pv = at(i - 1), nx = at(i + 1);
    for (const k of 'LR') if (!s[k]) {
      const j = k === 'L' ? 'R' : 'L', F = free(s, k), g = pv && pv[k], A = !pv ? F : g ? raw(pv, k, 1) : free(pv, k), C = nx && nx[k] ? nx.o[k].S : null;
      const gm = g && g.m && pv.p.len ? [0, 1].map(c => g.m[c][1] / pv.p.len * s.p.len) : [0, 0]; // noha doznívá ve směru odrazu, stopa nekončí háčkem
      s.o[k] = { F, A, C, g, gm, a1: s[j] && g ? cross(A, F, raw(s, j, 1).X, k) : 0, a2: s[j] && C ? cross(F, C, raw(s, j, 1).X, k) : 0 };
    }
  });
}
const mixL = (a, b, u) => ({ X: lerp(a.X, b.X, u), Y: lerp(a.Y, b.Y, u), a: a.a + wrap(b.a - a.a) * u });
function local(s, k, t, hold) {
  const o = s.o[k], w = warp(s, t), bump = u => Math.sin(Math.PI * u);
  if (s[k]) {
    const r = raw(s, k, w);
    if (o.w) { const u = win(t, ...o.w), q = mixL(o.E, r, u); q.Y += o.arc * bump(u); q.lift = bump(u); return q; }
    const d = 1 - ease(w), c = 1 - win(t, 0, .5); return { X: r.X + o.dX * d, Y: r.Y + o.dY * d, a: r.a + o.da * c, lift: 0 };
  }
  // zvedne se i došlápne v jedné fázi: jeden plynulý oblouk bez zastávky
  if (o.g && o.C && !s.p.air) {
    const u = win(t, .16, 1) * (1 - hold * win(t, .5, 1) * .45), f = 1 - Math.abs(2 * u - 1) ** 2, q = mixL(o.A, o.C, u); q.X += o.gm[0] * w * (1 - u); q.Y += o.gm[1] * w * (1 - u); q.a += s.dr * win(t, 0, .5) * (1 - u);
    if (o.a1 || o.a2) q.Y += (o.a1 || o.a2) * bump(u); else { q.X += (o.F.X - (o.A.X + o.C.X) / 2) * .5 * f; q.Y += (o.F.Y - (o.A.Y + o.C.Y) / 2) * .7 * f; }
    q.lift = win(t, .16, .4) * (1 - (1 - hold) * win(t, .72, 1)); return q;
  }
  const air = s.p.air, u1 = o.g ? air ? win(t, 0, .45) : win(t, .16, .55) : win(t, 0, .5), u2 = o.C ? win(t, .55, 1) * (1 - hold) : 0;
  const q = mixL(mixL(o.A, o.F, u1), o.C || o.F, u2); if (o.g) { q.X += o.gm[0] * w * (1 - u1); q.Y += o.gm[1] * w * (1 - u1); } if (o.g) q.a += s.dr * win(t, 0, .5) * (1 - u1); q.Y += o.a1 * bump(u1) + o.a2 * bump(u2);
  q.lift = (o.g ? air ? win(t, 0, .3) : win(t, .16, .4) : 1) * (o.C ? 1 - (1 - hold) * (air ? win(t, .7, 1) : win(t, .72, 1)) : 1);
  return q;
}
function state(B, i, t, hold = 0) {
  const s = B.steps[i], b = body(s, warp(s, t)); b.bh += s.dr * (1 - win(t, 0, .5));
  const out = { B: b };
  for (const k of 'LR') { const q = local(s, k, t, hold); out[k] = { x: b.x - Math.sin(b.bh) * q.X + Math.cos(b.bh) * q.Y, y: b.y + Math.cos(b.bh) * q.X + Math.sin(b.bh) * q.Y, ang: b.bh + q.a, lift: q.lift }; }
  // váha: přenos na začátku fáze; noha ve vzduchu nenese nic
  const pv = i ? B.steps[i - 1] : B.loop ? B.steps[B.steps.length - 1] : s, W = p => p.air || p.floor ? 50 : p.w;
  let wL = lerp(W(pv.p), W(s.p), win(t, 0, .24)) / 100, L = 1 - out.L.lift, R = 1 - out.R.lift, one = Math.max(L, R);
  const a = wL * L, c = (1 - wL) * R; out.wL = a + c > 1e-4 ? a / (a + c) * one : 0; out.wR = a + c > 1e-4 ? c / (a + c) * one : 0;
  const fl = x => x.p.floor ? (x.L || x.R ? .5 : 0) : 1, g = lerp(fl(pv), fl(s), win(t, 0, .24)); out.wL *= g; out.wR *= g;
  return out;
}

function body(s, t) {
  const p = s.p, a = p.turn * RAD, h = s.h + a * t;
  let x, y;
  if (Math.abs(a) < 1e-3 || !p.len) { x = s.x + Math.cos(s.h) * p.len * t; y = s.y + Math.sin(s.h) * p.len * t; }
  else { const r = p.len / a; x = s.x + r * (Math.sin(h) - Math.sin(s.h)); y = s.y - r * (Math.cos(h) - Math.cos(s.h)); }
  const rot = p.rot ? lerp(p.rot[0], p.rot[1], Math.abs(p.rot[1] - p.rot[0]) > 400 ? t : ease(t)) : p.back ? 180 : 0;
  if (p.cusp) { const c = p.cusp * (1 - Math.abs(2 * t - 1)) ** 2; x -= Math.sin(h) * c; y += Math.cos(h) * c; }
  return { x, y, h, rot, bh: h + rot * RAD };
}
// boční poloha nohy vůči tělu; sklony f.m navazují mezi fázemi, aby stopa neměla hrboly
function coord(f, t) {
  const r = [0, 1].map(c => { const a = f.a[c], b = f.b[c], m = f.m ? f.m[c] : [0, 0]; return a + (b - a) * ease(t) + m[0] * t * (1 - t) ** 2 - m[1] * t * t * (1 - t); });
  if (f.mid !== null) r[0] += (f.mid - (f.a[0] + f.b[0]) / 2) * Math.sin(Math.PI * t) ** 2;
  return r;
}
function footXY(s, k, t) {
  const b = body(s, t), [x, y] = coord(s[k], t), fr = s.p.tf ? b.h : b.bh;
  return { x: b.x - Math.sin(fr) * x + Math.cos(fr) * y, y: b.y + Math.cos(fr) * x + Math.sin(fr) * y, b };
}
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
function foot(s, k, t) {
  const q = footXY(s, k, t), toe = s['t' + k];
  const t0 = clamp(t - .02, 0, .96), A = footXY(s, k, t0), B = footXY(s, k, t0 + .04);
  const mv = Math.hypot(B.x - A.x, B.y - A.y) > .3 && s.p.len;
  const tan = Math.atan2(B.y - A.y, B.x - A.x);
  let ang = s.p.tf ? q.b.h : q.b.bh;
  if (toe && toe[1] !== null) ang += lerp(toe[0], toe[1], ease(Math.min(1, t * 2))) * RAD;
  else if (mv && !s.p.rot) { ang = tan; if (Math.cos(ang - q.b.bh) < 0) ang += Math.PI; }
  const off = Math.abs(Math.sin(wrap(ang - tan)));
  return { x: q.x, y: q.y, ang, skid: !!mv && off > .25 && !s.p.cusp && Math.abs(s.p.rot ? s.p.rot[1] - s.p.rot[0] : 0) < 100 };
}
function edge(s, k, t) {
  const p = s.p, f = s[k];
  if (!f) return p.air ? 'A' : p.floor ? 'G' : '-';
  if (f.e) return f.e;
  if (!p.len || Math.abs(p.turn) / p.len * 100 < 20) return 'F';
  const rot = p.rot ? p.rot[t < .5 ? 0 : 1] : p.back ? 180 : 0;
  const right = p.turn * Math.cos(rot * RAD) > 0;      // střed oblouku vpravo od těla
  return (k === 'R') === right ? 'O' : 'I';
}

// Postava z boku: úhel holeně se dopočítá tak, aby těžiště leželo přesně nad bodem tlaku
function figure(q, px) {
  const S = Math.sin, C = Math.cos, seg = (o, l, a) => [o[0] + l * S(a * RAD), o[1] + l * C(a * RAD)];
  const pose = (s, trup) => {
    const an = [0, 14], kn = seg(an, 40, s), hi = seg(kn, 40, s - q.kol), sh = seg(hi, 46, trup), he = seg(sh, 17, trup * .75);
    const th = s - q.kol + 180, fa = lerp(180 - q.fh, th, q.dve), fb = lerp(180 - (q.fh - q.fk), s + 180, q.dve);
    const fk = seg(hi, 40, fa), fan = seg(fk, 40, fb);
    const m = (a, b, u = .5) => lerp(a[0], b[0], u);
    const h1 = seg(sh, 38, 180 - q.a1), h2 = seg(sh, 38, 180 - q.a2);
    const cx = .56 * m(hi, he, .55) + .1 * m(hi, kn) + .07 * m(kn, an) + .1 * m(hi, fk) + .07 * m(fk, fan) + .05 * m(sh, h1) + .05 * m(sh, h2);
    const mid = (a, b, u = .5) => lerp(a[1], b[1], u);
    const cy = .56 * mid(hi, he, .55) + .1 * mid(hi, kn) + .07 * mid(kn, an) + .1 * mid(hi, fk) + .07 * mid(fk, fan) + .05 * mid(sh, h1) + .05 * mid(sh, h2);
    return { an, kn, hi, sh, he, fk, fan, h1, h2, c: [cx, cy], fb };
  };
  let a = -35, b = 48;
  for (let i = 0; i < 18; i++) { const m = (a + b) / 2; pose(m, q.trup).c[0] < px ? a = m : b = m; }
  let s = (a + b) / 2, r = pose(s, q.trup);
  if (Math.abs(r.c[0] - px) > .5) { a = -20; b = 95; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; pose(s, m).c[0] < px ? a = m : b = m; } r = pose(s, (a + b) / 2); }
  return r;
}

// Kostra: každá noha má vlastní úhly, takže se při výměně stojné nohy plynule vymění
const memo = {};
function stat(p) {
  const L = p.w >= 50, fa = L ? p.faL : p.faR, key = p.pose + fa + L; if (memo[key]) return memo[key];
  const q = POSE[p.pose], v = { a1: q.a1, a2: q.a2, al: q.al || 1, rl: 0, rt: 0, yaw: q.yaw || 0, lez: q.lez || 0, hul: q.hul || 0, dve: q.dve || 0 };
  let s, f;
  if (q.abs) { s = q.s; f = q.v; v.tr = q.trup; v.rl = (q.rl || 0) * (L ? 1 : -1); v.rt = (q.rt || 0) * (L ? 1 : -1); }
  else {
    const r = figure(q, -9 + .26 * fa), A = (a, b) => { const x = Math.atan2(b[0] - a[0], b[1] - a[1]) / RAD; return x < 0 ? x + 360 : x; };
    v.tr = A(r.hi, r.sh); if (v.tr > 180) v.tr -= 360;
    s = [A(r.hi, r.kn), A(r.kn, r.an), 0]; f = q.dve ? s : [A(r.hi, r.fk), A(r.fk, r.fan), (r.fb - 180) * .8];
  }
  const [l, r] = L ? [s, f] : [f, s];
  [v.Lt, v.Ls, v.Lp] = l; [v.Rt, v.Rs, v.Rp] = r;
  return memo[key] = v;
}
function skel(v, up = 0) {
  const D = (l, a) => [l * Math.sin(a * RAD), l * Math.cos(a * RAD)], cy = Math.cos(v.yaw * RAD), sy = Math.sin(v.yaw * RAD);
  const roll = (x, y, z, r) => [x, y * Math.cos(r * RAD) - z * Math.sin(r * RAD), y * Math.sin(r * RAD) + z * Math.cos(r * RAD)];
  const o = {}, add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  for (const k of 'LR') {
    const z = 8 * side(k), th = D(40, v[k + 't']), an = add(th, D(40, v[k + 's']));
    o[k] = { hi: roll(0, 0, z, v.rl), kn: roll(...th, z, v.rl), an: roll(...an, z, v.rl), p: v[k + 'p'] };
  }
  const sh = D(46, v.tr), he = add(sh, D(17, v.tr * .75)), arm = a => add(sh, D(38 * v.al, 180 - a));
  o.hi = [0, 0, 0]; o.sh = roll(...sh, 0, v.rt); o.he = roll(...he, 0, v.rt); o.h1 = roll(...arm(v.a1), 11, v.rt); o.h2 = roll(...arm(v.a2), -11, v.rt);
  const m = (a, b, u) => a.map((x, i) => lerp(x, b[i], u)), W = [[.56, m(o.hi, o.he, .55)], [.05, m(o.sh, o.h1, .5)], [.05, m(o.sh, o.h2, .5)]];
  for (const k of 'LR') W.push([.1, m(o[k].hi, o[k].kn, .5)], [.07, m(o[k].kn, o[k].an, .5)]);
  o.c = [0, 1, 2].map(i => W.reduce((a, [w, p]) => a + w * p[i], 0));
  const c = Math.abs(Math.cos(v.rl * RAD)); let g = 1e9;
  for (const k of 'LR') { const bent = clamp(Math.abs(o[k].p) / 165, 0, 1); g = Math.min(g, o[k].an[1] - lerp(6, 14, c * (1 - bent)), o[k].kn[1] - 7, o[k].hi[1] - 9); }
  const cx = o.c[0], cz = o.c[2], pts = [o.hi, o.sh, o.he, o.h1, o.h2, o.c, ...['L', 'R'].flatMap(k => [o[k].hi, o[k].kn, o[k].an])];
  // těžiště uprostřed, nejnižší část těla na zemi (y = -14); [0..1] pro obrázek z boku, top pro pohled shora
  for (const q of pts) { const x = q[0] - cx, z = q[2] - cz; q.top = [z, x]; q[0] = x * cy + z * sy; q[1] += -14 - g + up; }
  return o;
}
function pose3(B, i, t, hold = 0) {
  const n = B.steps.length, at = j => B.loop ? B.steps[(j + n) % n] : B.steps[j], s = B.steps[i], c = stat(s.p);
  const pv = at(i - 1), nx = at(i + 1), v = { ...c };
  // noha, která přebírá váhu, došlápne do konce fáze; ta, která ji odevzdá, se zvedne až po něm
  const role = (x, k) => { const q = POSE[x.p.pose]; return q.abs || x.p.air ? 'x' : q.dve || (x.p.w >= 50) === (k === 'L') ? 's' : 'f'; };
  const go = (o, u, keys) => { const q = stat(o.p); for (const k of keys) v[k] = lerp(c[k], q[k], u); };
  const rest = ['a1', 'a2', 'al', 'rl', 'rt', 'yaw', 'lez', 'hul', 'dve', 'tr'];
  if (pv && t < .4) {
    go(pv, .5 - win2(t), rest);
    for (const k of 'LR') { const r = role(pv, k) + role(s, k); go(pv, r === 'fs' ? 0 : r === 'sf' ? 1 - win(t, .06, .4) : .5 - win2(t), [k + 't', k + 's', k + 'p']); }
  }
  if (nx && t > .6) {
    go(nx, (.5 - win2(1 - t)) * (1 - hold), rest);
    for (const k of 'LR') { const r = role(s, k) + role(nx, k); go(nx, (r === 'fs' ? win(t, .6, 1) : r === 'sf' ? 0 : .5 - win2(1 - t)) * (1 - hold), [k + 't', k + 's', k + 'p']); }
  }
  const r = skel(v, s.p.air ? 26 * 4 * t * (1 - t) : 0); r.v = v; return r;
}
const win2 = t => ease(clamp(.5 + t / .64, 0, 1)) - .5;
if (typeof module !== 'undefined') module.exports = { loadDrills, build, mirror, foot, edge, figure, state, pose3, drawn, stepDur, stat, swept, POSE, SEC, swapTxt };
