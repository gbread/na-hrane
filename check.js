const S=require('./data.js'),E=require('./engine.js');const D=E.loadDrills(S);const ids=new Set,c={};
for(const d of D){c[d.sec]=(c[d.sec]||0)+1;if(ids.has(d.id))console.log('dup',d.id);ids.add(d.id);
 if(d.ch.length<3||!d.tip||d.ph.length<2)console.log('neúplné',d.id);
 for(const v of[d,E.mirror(d)]){const b=E.build(v);if(b.box.some(x=>!isFinite(x)))console.log('NaN',d.id);
 if(v===d)d.ph.forEach((p,i)=>{const s=b.steps.find(s=>s.i===i);const t=d.id+' / '+p.nazev;
  if(!E.POSE[p.pose])console.log('pose',t,p.pose);
  if(p.air?(p.L||p.R):!p.floor&&(!p.L&&!p.R))console.log('noha',t);
  if(!p.air&&!p.floor&&((!p.L&&p.w>20)||(!p.R&&p.w<80)))console.log('váha',t,p.w);
  if(/ven|vnější/i.test(p.nazev)||/dovnitř|vnitřní/i.test(p.nazev)){const k=p.w>=50?'L':'R';console.log('   hrana',t,k,E.edge(s,k,.9))}
  for(const k of'LR')if(p[k]&&p[k].e&&'IO'.includes(p[k].e)&&p.len&&Math.abs(p.turn)/p.len>.3){const e=p[k].e;p[k].e=s[k].e='';const a=E.edge(s,k,.9);s[k].e=p[k].e=e;if(a!==e)console.log('   auto≠',t,k,'zápis',e,'oblouk',a)}
  if(E.POSE[p.pose].abs)return;const f=E.figure(E.POSE[p.pose],-9+.26*(p.w>=50?p.faL:p.faR));if(!p.air&&(Math.abs(f.c[0]-(-9+.26*(p.w>=50?p.faL:p.faR)))>1||f.hi[1]<12))console.log('postava',t,f.c)})}}
console.log(c,D.length);console.log(E.swapTxt('Levá vzad, vlevo, pravou doprava, upravit správně zleva pravidelně pravého'))

// plynulost: největší posun mezi sousedními snímky (60/s) přes celé cvičení i přes hranice fází
{let worst=[];for(const d0 of D)for(const d of[d0,E.mirror(d0)]){const b=E.build(d),n=b.steps.length;let pr=null,mx={p:0,a:0,w:0,f:0},at={};
 const cap=(i,t)=>({s:E.state(b,i,t),f:E.pose3(b,i,t)});const seq=[];for(let i=0;i<n;i++){const F=Math.round(E.stepDur(b.steps[i])*60);for(let j=0;j<=F;j++)seq.push([i,j/F])}if(b.loop)seq.push([0,0]);
 for(const[i,t]of seq){const c=cap(i,t);if(pr){const up=(k,v)=>{if(v>mx[k]){mx[k]=v;at[k]=i+'@'+t.toFixed(2)}};
  const home=i===0&&t===0;
  for(const k of'LR'){up('p',home&&0?0:Math.hypot(c.s[k].x-pr.s[k].x,c.s[k].y-pr.s[k].y));up('a',Math.abs(Math.atan2(Math.sin(c.s[k].ang-pr.s[k].ang),Math.cos(c.s[k].ang-pr.s[k].ang)))*57.3);up('w',Math.abs(c.s['w'+k]-pr.s['w'+k])*100);
   for(const j of['kn','an'])up('f',Math.hypot(c.f[k][j][0]-pr.f[k][j][0],c.f[k][j][1]-pr.f[k][j][1]))}
  for(const j of['sh','he','h1'])up('f',Math.hypot(c.f[j][0]-pr.f[j][0],c.f[j][1]-pr.f[j][1]))}
  if([c.s.L.x,c.s.R.x,c.f.sh[0]].some(x=>!isFinite(x)))console.log('NaN stav',d.id,i,t);pr=c}
 if(d===d0)worst.push([d.id,mx,at])}
 for(const[k,l]of[['p','noha shora'],['a','natočení'],['w','váha'],['f','postava']]){worst.sort((a,b)=>b[1][k]-a[1][k]);console.log(l+':',worst.slice(0,9).map(x=>x[0]+' '+x[1][k].toFixed(1)+' '+x[2][k]).join(', '))}}

// návaznost kroků: noha s váhou se nesmí zvednout ani přitáhnout po ledě a mimo skok je vždy aspoň jedna noha dole
for(const d0 of D)for(const d of[d0,E.mirror(d0)]){const b=E.build(d),pre=d===d0?'':'(zrc.) ';b.steps.forEach((s,i)=>{const p=s.p,t=pre+d.id+' / '+i+' '+p.nazev;if(p.floor)return;let both=0,ld=0;
 for(let j=0;j<=60;j++){const q=E.state(b,i,j/60);if(!p.air&&q.L.lift>.02&&q.R.lift>.02)both++}
 if(both)console.log('OBĚ VE VZDUCHU',t,both);
 const pv=i?b.steps[i-1]:b.loop?b.steps[b.steps.length-1]:null;
 for(const k of'LR'){const o=s.o[k],w=k==='L'?p.w:100-p.w;if(s[k]&&o.w)console.log('přešlap po ledu',t,k,w+'%');
  if(s[k]&&s[k].mid===null&&w>=60&&Math.abs(s[k].b[0]-s[k].a[0])>18&&Math.abs(s[k].a[0])>Math.abs(s[k].b[0]))console.log('přitažení zatížené nohy',t,k);
  if(pv&&!pv.p.air&&!p.air&&!pv.p.floor&&!pv[k]&&!s[k]===false&&!pv[k==='L'?'R':'L'])console.log('bez opory',t)}
 if(pv&&Math.abs(s.dr)>.3)console.log('dotočení',t,(s.dr*57.3).toFixed(0))})}

// kruh: odchylka stopy nesoucí nohy od kružnice a zlomy směru stopy
for(const d of D){const b=E.build(d);if(b.rings.length){let mx=0;b.steps.forEach((s,i)=>{for(let j=0;j<=40;j++){const q=E.state(b,i,j/40);const k=q.wL>.6?'L':q.wR>.6?'R':'';if(k)mx=Math.max(mx,Math.min(...b.rings.map(r=>Math.abs(Math.hypot(q[k].x-r.x,q[k].y-r.y)-r.r))))}});console.log('kruh',d.id,'r',b.rings.map(r=>r.r.toFixed(0))+'','uzavřený',b.loop,'odchylka nosné nohy',mx.toFixed(1))}}

// popis × pohyb: noha se na ledě nesmí protočit o víc než 60°, pokud nejde o trojku (c), piruetu nebo obrat na dvou
for(const d of D){const b=E.build(d);d.ph.forEach((p,i)=>{if(p.air||p.floor||p.cusp||!p.len)return;const n=b.steps.findIndex(s=>s.i===i),s=b.steps[n];for(const k of'LR')if(s[k]){let tot=0,pr=null;for(let j=0;j<=60;j++){const q=E.state(b,n,j/60),a=q[k].ang-(q.B.h);if(q[k].lift<.02){if(pr!==null)tot+=Math.atan2(Math.sin(a-pr),Math.cos(a-pr));pr=a}else pr=null}if(Math.abs(tot)>1.05)console.log('nůž se protáčí',d.id,'/',p.nazev,k,(tot*57.3).toFixed(0)+'°')}})}

// plány: všechna cvičení existují, v lekci se neopakují a sedí číslo v názvu
{const P=require('./plans.js');for(const p of P){if(ids.has(p.id)||ids.has('plan-'+p.id))console.log('PLÁN kolize',p.id);p.l.forEach((l,i)=>{for(const x of l.x)if(!ids.has(x))console.log('PLÁN chybí cvičení',p.id,i+1,x);if(new Set(l.x).size<l.x.length)console.log('PLÁN dvakrát',p.id,i+1)});
 console.log('plán',p.id,p.l.map(l=>l.x.reduce((a,x)=>a+(D.find(d=>d.id===x)?.min||0),0)+' min').join(', '))}}
