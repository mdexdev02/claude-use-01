/* 한성잇! 웹 프로토타입
   data/screens.json 에 담긴 화면 구조(글자, 상자, 색, 누름 동작)를 실제 HTML로 그립니다. */
(async () => {
  const RAW = new URLSearchParams(location.search).has('raw');
  /* 휴대폰: PC 화면을 폭에 맞춰 줄이고, 두 손가락이나 돋보기 버튼으로 키운다 */
  const PHONE = !RAW && matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 600;
  const FIXED = PHONE ? 'absolute' : 'fixed';
  if (PHONE) document.documentElement.classList.add('phone');
  const D = await (await fetch('data/screens.json')).json();
  const { N, I, X, G, A, AG, C, V } = D;
  const SC = {};
  for (const s of D.S) SC[s.id] = s;
  const stage = document.getElementById('stage');
  const layer = document.getElementById('layer');

  /* ---------- 상태 ---------- */
  let vals = {};        // 변수@모드 → 값
  let gmode = {};       // 모음 → 모드 (메뉴 접힘 등)
  let cs = {};          // 자리 → 바뀐 부품 상태
  let folds = new Set(); // 접어 둔 묶음의 자리
  let P = new Map();    // 자리 → 요소
  let cur = null;       // 지금 화면
  let pops = [];        // 열린 팝업
  let popSeq = 0;

  const modeOf = (col, sc) => gmode[col] || (sc && sc[col]) || (C[col] && C[col][0]);
  function val(id, sc) {
    const v = V[id];
    if (!v) return undefined;
    const m = modeOf(v[0], sc), k = id + '@' + m;
    if (k in vals) return vals[k];
    const x = m in v[2] ? v[2][m] : Object.values(v[2])[0];
    return x && typeof x === 'object' && x.a ? val(x.a, sc) : x;
  }
  function ev(e, sc) {
    if (e === null || typeof e !== 'object') return e;
    if (e.type === 'VARIABLE_ALIAS') return val((e.id || e.value.id).replace('VariableID:', ''), sc);
    if (e.type === 'EXPRESSION') {
      const f = e.value.expressionFunction, a = e.value.expressionArguments;
      switch (f) {
        case 'AND': return a.every(q => ev(q, sc));
        case 'OR': return a.some(q => ev(q, sc));
        case 'NOT': return !ev(a[0], sc);
        case 'EQUALS': return ev(a[0], sc) === ev(a[1], sc);
        case 'NOT_EQUAL': case 'NOT_EQUALS': return ev(a[0], sc) !== ev(a[1], sc);
        case 'ADDITION': { const p = a.map(q => ev(q, sc)); return p.slice(1).reduce((x, y) => x + y, p[0]); }
        case 'SUBTRACTION': return ev(a[0], sc) - ev(a[1], sc);
        case 'GREATER_THAN': return ev(a[0], sc) > ev(a[1], sc);
        case 'LESS_THAN': return ev(a[0], sc) < ev(a[1], sc);
        default: return undefined;
      }
    }
    return 'value' in e ? ev(e.value, sc) : e;
  }

  /* ---------- 칠 ---------- */
  const rgba = (h, a) => {
    if (h.length === 9) { a *= parseInt(h.slice(7), 16) / 255; h = h.slice(0, 7); }
    if (a >= 1) return h;
    const n = parseInt(h.slice(1), 16);
    return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${+a.toFixed(3)})`;
  };
  const inv = ([[a, c, e], [b, d, f]]) => {
    const t = a * d - b * c || 1e-9;
    return [d / t, -b / t, -c / t, a / t, (c * f - d * e) / t, (b * e - a * f) / t].map(q => +q.toFixed(4));
  };
  const gradDef = (p, id) => {
    const st = p[3].map(s => `<stop offset="${s[2]}" stop-color="${s[0]}" stop-opacity="${+(s[1] * p[2]).toFixed(3)}"/>`).join('');
    const m = `gradientTransform="matrix(${inv(p[1]).join(' ')})"`;
    return p[0] === 'l'
      ? `<linearGradient id="${id}" x1="0" y1=".5" x2="1" y2=".5" ${m}>${st}</linearGradient>`
      : `<radialGradient id="${id}" cx=".5" cy=".5" r=".5" ${m}>${st}</radialGradient>`;
  };
  const gc = new Map();
  function grad(p) {
    const k = JSON.stringify(p);
    let u = gc.get(k);
    if (!u) {
      u = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1 1" width="100%" height="100%"><defs>${gradDef(p, 'g')}</defs><rect width="1" height="1" fill="url(#g)"/></svg>`)}")`;
      gc.set(k, u);
    }
    return u;
  }
  const solid = (p, use) => rgba(p[3] ? (use(p[3]) || p[1]) : p[1], p[2]);
  const bgOf = (p, use) => p[0] === 'c' ? solid(p, use) : grad(p);
  const el = (cls, css) => { const e = document.createElement('div'); if (cls) e.className = cls; if (css) e.style.cssText = css; return e; };

  /* 첫 화면들의 바다 그림은 잘라 두지 않고 창 끝까지 이어 보이게 */
  const o1440 = e => { const w = e.style.width; return !RAW && cur && SC[cur].hero && parseFloat(w) * (w.endsWith('%') ? 14.4 : 1) >= 1439; };
  function paint(e, f, use) {
    const css = [];
    let over = false;
    for (const p of f) {
      if (p[0] === 'i') {
        over = true;
        const w = el(o1440(e) ? 'im big' : 'im'), g = new Image();
        g.decoding = 'async'; g.draggable = false; g.alt = ''; g.src = `img/${p[1]}.webp`;
        if (p[2] < 1) w.style.opacity = p[2];
        if (p[3] === 'CROP') {
          const [[a, , x], [, d, y]] = p[4];
          g.style.cssText = `object-fit:cover;left:${-x / a * 100}%;top:${-y / d * 100}%;width:${100 / a}%;height:${100 / d}%`;
        } else if (p[3] === 'FIT') g.style.objectFit = 'contain';
        else if (w.className === 'im big') {
          const [iw, ih] = D.IM[p[1]], pc = (v, t) => parseFloat(v) * (v.endsWith('%') ? t / 100 : 1), W = pc(e.style.width, 1440), H = pc(e.style.height, 900), k = Math.max(W / iw, H / ih);
          g.style.cssText = `left:${(W - iw * k) / 2}px;top:${(H - ih * k) / 2}px;width:${iw * k}px;height:${ih * k}px`;
        }
        w.append(g); e.append(w);
      } else if (over) {
        const b = bgOf(p, use);
        e.append(el('im', p[0] === 'c' ? `background:${b}` : `background:${b} 0 0/100% 100%`));
      } else css.unshift(p[0] === 'c' ? ['c', bgOf(p, use)] : ['g', bgOf(p, use)]);
    }
    if (css.length === 1 && css[0][0] === 'c') e.style.backgroundColor = css[0][1];
    else if (css.length) e.style.background = css.map(q => q[0] === 'c' ? `linear-gradient(${q[1]},${q[1]})` : `${q[1]} 0 0/100% 100% no-repeat`).join(',');
  }

  /* ---------- 글자 ---------- */
  const WG = { Light: 300, Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 };
  const seg = (s, use) => {
    const p = s[3] ? s[3][s[3].length - 1] : null;
    let c = `font-size:${s[1]}px;font-weight:${WG[s[2]] || 400};line-height:${s[5] ? (s[5] > 0 ? s[5] / 100 : -s[5] + 'px') : 'normal'};`;
    if (s[4]) c += `letter-spacing:${s[4] / 100}em;`;
    if (s[6]) c += `text-decoration:${s[6] === 'UNDERLINE' ? 'underline' : 'line-through'};`;
    if (!p) c += 'color:transparent;';
    else if (p[0] === 'c') c += `color:${solid(p, use)};`;
    else c += `background:${grad(p)} 0 0/100% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;`;
    return c;
  };
  function text(e, o, use) {
    if (o.g !== undefined) {
      const p = o.t[0][3] && o.t[0][3][0];
      e.innerHTML = `<svg width="${o.w}" height="${o.h}" viewBox="0 0 ${o.w} ${o.h}" role="img">${G[o.g].map(d => `<path d="${d}"/>`).join('')}</svg>`;
      e.firstChild.setAttribute('aria-label', o.t.map(s => s[0]).join(''));
      e.firstChild.style.fill = p && p[0] === 'c' ? solid(p, use) : '#fff';
      return;
    }
    if (!o.t.length) return;
    const s = e.style, al = o.a[0];
    let t = o.t;
    if (o.tb) { const v = use(o.tb); t = [[String(v === undefined ? '' : v), ...o.t[0].slice(1)]]; }
    let css = al === 'LEFT' ? '' : `text-align:${al.toLowerCase()};`;
    const lines = o.h / (t[0][1] * (t[0][5] > 0 ? t[0][5] / 100 : 1.2));
    const one = lines < 1.5 && !t.some(q => q[0].includes('\n'));
    if (o.tr) css += 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
    else css += `white-space:${o.a[2] === 'WIDTH_AND_HEIGHT' || (one && !(o.z && o.z[0] === 2)) ? 'pre' : 'pre-wrap'};`;
    if (o.a[1] === 'CENTER') css += 'display:flex;flex-direction:column;justify-content:center;';
    if (t.length === 1) { s.cssText += css + seg(t[0], use); e.textContent = t[0][0]; return; }
    s.cssText += css + (o.tr ? seg(t[0], use) : 'font-size:0;line-height:0;');
    for (const q of t) { const k = document.createElement('span'); k.style.cssText = seg(q, use); k.textContent = q[0]; e.append(k); }
  }

  /* ---------- 그림 선 ---------- */
  let gid = 0;
  function vector(e, o, use) {
    const f = o.f && o.f.find(p => p[0] === 'i');
    if (f) { e.style.borderRadius = '50%'; e.style.overflow = 'hidden'; paint(e, o.f, use); return; }
    let defs = '', out = '';
    const add = (g, ps, w, h) => {
      for (const p of ps) {
        let c;
        if (p[0] === 'c') c = solid(p, use);
        else { const id = 'v' + (++gid); defs += gradDef(p, id); c = `url(#${id})`; }
        for (const [d, r] of G[g]) out += `<path d="${d}" fill="${c}"${r ? ' fill-rule="evenodd"' : ''}/>`;
      }
    };
    if (o.p !== undefined && o.f) add(o.p, o.f);
    if (o.q !== undefined && o.s) add(o.q, o.s);
    const flex = (o.z && (o.z[0] === 2 || o.z[1] === 2)) || (o.cn && /ST|SC/.test(o.cn));
    const box = o.w > 0 && o.h > 0 ? ` viewBox="0 0 ${o.w} ${o.h}"${flex ? ' preserveAspectRatio="none"' : ''}` : '';
    e.innerHTML = `<svg width="${flex && box ? '100%' : Math.max(o.w, 1)}" height="${flex && box ? '100%' : Math.max(o.h, 1)}"${box} aria-hidden="true">${defs ? `<defs>${defs}</defs>` : ''}${out}</svg>`;
  }

  const px = v => +(+v).toFixed(2) + 'px';
  const JU = ['flex-start', 'center', 'flex-end', 'space-between'];
  const AI = ['flex-start', 'center', 'flex-end', '', 'baseline'];

  /* ---------- 창 크기에 맞추기 ---------- */
  const isShell = o => o._sh === undefined ? (o._sh = !!(o.w === 1440 && o.c && o.c.some(k => N[k].ab && N[k].h === 72 && N[k].w === 1440))) : o._sh;
  /* 지도는 카드 너비만큼 통째로 커짐 */
  const isMap = o => o.w > 400 && !!(o.c && o.c.some(k => N[k].c && N[k].c.some(q => N[q].f && N[q].f[0] && N[q].f[0][1] === '76b53d09')));
  /* 왼쪽 메뉴를 접으면 본문이 그만큼 왼쪽으로 */
  const RAIL = '1170:60098', SLIDE = 172;
  const hasRail = o => o._rl === undefined ? (o._rl = !!(o.l && o.c && o.c.some(k => N[k].vb === RAIL))) : o._rl;
  /* 휴대폰은 왼쪽 메뉴와 대화 목록 칸 없이 그리고, 둘 다 화면을 덮는 메뉴 안에 둔다 */
  const SIDE = 248, isChats = o => !o.ab && o.w === 240 && o.h > 700;
  const shellOf = id => { let i = SC[id].r; if (!isShell(N[i]) && N[i].c && isShell(N[N[i].c[0]])) i = N[i].c[0]; return isShell(N[i]) && hasRail(N[i]) ? N[i] : null; };
  const slide = e => {
    const { o, sc } = e._fd;
    if (PHONE) {
      e.style.paddingLeft = px(o.c.some(k => isChats(N[k])) ? 48 : Math.max(0, (o.l[4] < SIDE ? o.l[4] + SLIDE : o.l[4]) - SIDE));
      for (const k of e.children) if (k._r && N[k._r.i].fs) k.style.translate = px(N[k._r.i].fs * SIDE / SLIDE);
      return;
    }
    const on = val(RAIL, sc); e.style.paddingLeft = px((o.l[4] < 248 ? o.l[4] + SLIDE : o.l[4]) - (on ? SLIDE : 0)); for (const k of e.children) if (k._r && N[k._r.i].fs) k.style.translate = on ? px(N[k._r.i].fs) : '';
  };
  const zw = o => o.k === 'T' ? (o.a[2] === 'WIDTH_AND_HEIGHT' ? 1 : (o.z || [0])[0]) : (o.z || [0])[0];
  function wide(o, po, css, root, path) {
    const deep = path.split('.').length;
    if (isShell(o)) css.push('width:100%', 'height:auto', 'min-height:var(--vh)');
    if (PHONE && isShell(po) && hasRail(po) && ((o.ab && o.x === 0 && ((o.y === 0 && o.h === 72) || o.w === 248 || o.w === 76)) || isChats(o))) css.push('display:none!important');
    else if (isShell(po)) {
      if (o.ab && o.x === 0 && o.y === 0 && o.h === 72) css.push(`position:${FIXED};left:0;right:0;top:0;width:auto`);
      else if (o.ab && o.x === 0 && (o.w === 248 || o.w === 76)) css.push(PHONE ? 'position:absolute;top:72px;overflow:hidden' : 'position:fixed;top:72px;bottom:0;height:auto;overflow-y:auto;overflow-x:hidden');
      else if (o.ab && o.w >= 1440 && o.h >= po.h - 1) css.push(o.k === 'R' ? 'left:0;right:0;width:auto;top:0;bottom:0;height:auto' : `position:${FIXED};left:0;right:0;top:0;bottom:0;width:auto;height:auto;overflow:auto`);
      else if (!o.ab && o.z && o.z[1] !== 1 && o.h > 600 && po.h <= 900) css.push(`height:calc(var(--vh) - ${px(po.h - o.h)})`, 'min-height:600px');
    }
    /* 첫 화면들의 위아래 어두운 그라디언트는 그림과 함께 창 끝까지 */
    if (SC[cur].hero && path[0] === 's' && o.k === 'R' && o.w === 1440 && o.f && o.f.every(p => p[0] === 'l')) css.push('left:-1200px;right:auto;width:3840px');
    /* 화면을 덮는 메뉴 판 */
    if (deep === 2 && path[0] === 'p' && po.w === 1440) {
      if (o.y + o.h === 900) css.push('bottom:0;height:auto');
      if (o.x + o.w === 1440) css.push('right:0;width:auto');
    }
    /* 큰 카드 두 장이 나란하면 창이 넓어져도 처음 비율 그대로 */
    if (po.l && po.l[0] === 'H' && !o.ab && o.k === 'F' && po.w > 900) {
      const zh = k => N[k].z ? N[k].z[0] : 0, big = k => !N[k].ab && zh(k) === 0 && N[k].w >= 360;
      if (po.c.some(big) && po.c.some(k => !N[k].ab && zh(k) === 2)) {
        const z = o.z ? o.z[0] : 0;
        if (z === 2) css.push(`flex:${o.w} 1 ${o.w}px;min-width:0`);
        else if (z === 0 && o.w >= 360) css.push(`flex:${o.w} 0 ${o.w}px`);
      }
    }
    /* 부모를 꽉 채우던 칸은 메뉴를 접거나 창이 넓어지면 같이 늘어남 */
    if (po.l && !o.ab && path[0] === 's' && SC[cur].w >= 1440 && zw(po) !== 1 && po.wr === undefined) {
      const room = po.w - po.l[2] - po.l[4], near = (a, b) => Math.abs(a - b) < 2.5;
      const box = o.k === 'F' && (o.l || (o.c && o.c.length === 1 && N[o.c[0]].cn === 'SCSC' && N[o.c[0]].k === 'R'));
      if (po.l[0] === 'V') { if (box && zw(o) === 0 && o.w >= 240 && near(o.w, room)) css.push('width:auto;align-self:stretch'); }
      else if (!po.of && zw(o) === 0 && box) {
        const kin = po.c.map(k => N[k]).filter(k => !k.ab), top = Math.max(...kin.map(k => k.w));
        if (!kin.some(k => zw(k) === 2) && o.w >= top * .95 && near(kin.reduce((s, k) => s + k.w, 0) + po.l[5] * (kin.length - 1), room)) css.push(`flex:${o.w} 1 ${o.w}px;min-width:0`);
      }
    }
    if (o.w === 752 && po.w === 1096 && po.l && po.l[0] === 'V' && zw(o) === 0) css.push('width:calc(100% - 344px)');
    /* 대화 폭: 메뉴를 접거나 창이 넓어지면 답변과 입력 칸도 함께 */
    if (o.w === 760 && po.l) {
      if (o.maxWidth === 760) css.push('max-width:1120px');
      else if (o.ab) css.push('left:0;right:0;margin:0 auto;width:min(100% - 192px,1120px)');
      else if (zw(o) === 0 && po.w === 952) css.push('width:min(100% - 96px,1120px)');
    }
    if (o.w === 560 && po.w === 760 && po.l && po.l[0] === 'V' && zw(o) === 0) css.push('width:min(100% - 200px,800px)');
    /* 대화 화면: 입력 칸은 창 맨 아래로 */
    if (o.l && o.l[0] === 'V' && o.l[5] >= 160 && o.c.length === 2) css.push('justify-content:space-between');
  }
  let zoom = 1, big = 1;   // big: 휴대폰에서 키운 배율
  /* 오래된 사파리는 zoom을 건 요소의 크기를 줄이기 전 값으로 알려 준다 */
  const OLDZOOM = (() => { const t = el('', 'position:absolute;width:100px;height:1px;zoom:.5'); document.body.append(t); const w = t.getBoundingClientRect().width; t.remove(); return w > 75; })();
  const rect = e => { const b = e.getBoundingClientRect(), k = OLDZOOM ? zoom : 1; return { top: b.top * k, bottom: b.bottom * k, width: b.width * k }; };
  /* 휴대폰을 눕혔을 때 카메라 쪽 여백: 그림 화면은 끝까지 채우고 나머지는 비켜 둔다 */
  const notch = el('', 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) 0 env(safe-area-inset-left,0px)');
  if (PHONE) document.body.append(notch);
  const safe = () => { const c = getComputedStyle(notch); return PHONE ? [parseFloat(c.paddingLeft) || 0, parseFloat(c.paddingRight) || 0] : [0, 0]; };
  let gapL = 0, gapT = 0;
  const TOP = 52;
  /* 휴대폰용 한 줄 배치가 따로 있는 화면(m)은 폭 393으로 짠 것을 실제 크기로 그린다 */
  const REAL = id => PHONE && id && SC[id].m !== undefined, MOB = 393;
  const popFit = p => {
    if (!PHONE || p.full) return;
    const [l, r] = safe(), room = document.documentElement.clientWidth - l - r, w = SC[p.id].w, k = Math.min(1, (room - (p.bar ? 0 : 24)) / w);
    p.e.style.zoom = k * p.big;
    if (p.bar) { p.bar.style.width = k * w + 'px'; p.bar.style.left = l + (room - k * w) / 2 + 'px'; }
  };
  /* 휴대폰: 과목 정보 창의 버튼 줄은 창 아래에 실제 크기로 고정하고, 창은 그 위에 붙임 */
  const dock = p => {
    if (!PHONE || p.full) return;
    const d = p.e.querySelector('.dock');
    if (!d) return;
    if (!p.bar) { p.w.append(p.bar = el('bar')); p.w.classList.add('sheet'); }
    p.bar.replaceChildren(d);
  };
  function fit() {
    if (RAW) return;
    const hero = cur && SC[cur].hero, [l, r0] = hero ? [0, 0] : safe();
    const vw = document.documentElement.clientWidth - l - r0, vh = window.innerHeight;
    const real = REAL(cur), sh = PHONE && cur ? shellOf(cur) : null, page = real ? MOB : sh ? 1440 - SIDE - (sh.c.some(k => isChats(N[k])) ? 240 : 0) : 1440;
    zoom = hero ? Math.max(vw / hero, Math.min(vh / 900, vw / 1180)) : real && vw > 480 ? 1 : vw < 1400 ? vw / page : vw > 1920 ? vw / 1920 : 1;
    const r = document.documentElement.style;
    let tall = vh / zoom;
    if (PHONE) {
      stage.style.width = vw / zoom + 'px';
      if (real) tall = (vh - TOP) / zoom;
      else if (!hero) tall = page < 1000 ? Math.max(900, (vh - TOP) / zoom + 72) : 900;   // 대화 화면은 입력 칸이 창 맨 아래로
      zoom *= big;
      gapT = sh ? TOP + (parseFloat(getComputedStyle(notch).paddingTop) || 0) : 0;
      document.body.style.margin = `${sh ? gapT - (real ? 0 : 72 * zoom) : 0}px ${r0}px 0 ${gapL = l}px`;
      pops.forEach(popFit);
    }
    if (PHONE) { document.documentElement.classList.toggle('chat', !real && page < 1000); document.documentElement.classList.toggle('real', real); }
    r.setProperty('--z', zoom); r.setProperty('--vh', tall + 'px');
    stage.className = hero ? 'hero' : '';
    if (!hero) stage.style.height = '';
    else {
      /* 아래쪽은 바다뿐이면 자르고, 글자나 버튼이 있으면 스크롤 */
      let low = 0;
      const top = rect(stage).top;
      for (const t of stage.querySelectorAll('.hit,.tx')) { const b = rect(t); if (b.width < 1200 * zoom) low = Math.max(low, b.bottom - top); }
      stage.style.height = Math.max(tall * zoom, Math.min(low + 24, 900 * zoom)) / zoom + 'px';
    }
    for (const m of stage.querySelectorAll('.map')) { const w = m.parentNode.clientWidth; if (w) { r.setProperty('--mz', w / parseFloat(m.dataset.w)); break; } }
  }
  window.addEventListener('resize', fit);

  /* ---------- 요소 하나 그리기 ---------- */
  function R(i, path, po, sc, root) {
    const i0 = i, dep = [];
    const use = id => { dep.push(id); return val(id, sc); };
    let o = N[i];
    const reg = e => { e._r = { i, i0, path, po, sc, root, dep, ints: o.i ? o.i.map(q => I[q]) : null }; P.set(path, e); return e; };
    if (o.vb && !use(o.vb)) return reg(document.createComment(''));
    const grp = A[i] !== undefined ? AG[A[i]] : null;
    if (grp) {
      let want = o.m;
      if (o.vp) { const k = o.vp[1][o.vp[0].map(use).join('|')]; if (k) want = k; }
      const ov = cs[path];
      if (ov && ov.from === want && grp[ov.to] !== undefined) i = grp[ov.to];
      else { if (ov) delete cs[path]; if (want && grp[want] !== undefined) i = grp[want]; }
      o = N[i];
      o._want = want;
    }
    let sc2 = sc;
    if (o.em) sc2 = Object.assign({}, sc, o.em);

    const z = o.z || [0, 0], flow = po && po.l && !o.ab, T = o.k === 'T';
    const css = [];
    let ints = o.i ? o.i.map(q => I[q]) : null;
    if (i !== i0 && N[i0].i) {
      /* 모양이 바뀌어도 화면 이동 같은 원래 동작은 그대로 이어받음 */
      const own = N[i0].i.map(q => I[q]).filter(q => /CLICK|DRAG/.test(q[0]) && !(ints || []).some(k => k[0] === q[0])
        && q[1].some(a => (typeof a === 'number' ? X[a] : a)[0] !== 'C'));
      if (own.length) ints = [...(ints || []), ...own];
    }
    const hugW = T ? o.a[2] === 'WIDTH_AND_HEIGHT' : z[0] === 1;
    const hugH = T ? o.a[2] !== 'NONE' : z[1] === 1;

    if (root) {
      if (root.pop) css.push(`width:${root.full ? '100%' : px(o.w)}`, root.full ? 'height:var(--vh)' : 'height:auto', 'flex:none');
      else if (RAW) css.push(`width:${px(o.w)}`, `height:${px(o.h)}`);
      else if (root.hero) css.push('width:1440px', 'height:900px', 'margin:0 auto');
      else css.push('width:100%', 'min-height:var(--vh)', root.real ? 'max-width:480px;margin:0 auto' : isShell(o) || o.c.some(k => isShell(N[k])) ? '' : 'max-width:1440px;margin:0 auto');
    } else if (flow) {
      const H = po.l[0] === 'H';
      const M = H ? 0 : 1, K = 1 - M;
      if (z[M] === 2) css.push(H ? 'flex:1 1 0;min-width:0' : 'flex:1 1 0%;min-height:0');
      else css.push('flex:none');
      if (z[K] === 2) css.push(o[H ? 'maxHeight' : 'maxWidth'] ? `align-self:${AI[po.l[7]]};${H ? 'height' : 'width'}:100%` : 'align-self:stretch');
      if (z[0] === 0 && !hugW) css.push(`width:${px(o.w)}`);
      if (z[1] === 0 && !hugH) css.push(`height:${px(o.h)}`);
      if (z[0] === 2 && H === false) css.push('min-width:0');
      if (po.l[5] < 0 && po.l[6] !== 3) css.push(H ? `margin-left:${px(po.l[5])}` : `margin-top:${px(po.l[5])}`);
    } else if (po) {
      css.push('position:absolute');
      const c = o.cn || 'MIMI', pw = po.w, ph = po.h;
      const ax = (k, a, b, dim, x, w, p, hug) => {
        if (k === 'ST') css.push(`${a}:${px(x)}`, `${b}:${px(p - x - w)}`);
        else if (k === 'SC') css.push(`${a}:${x / p * 100}%`, `${dim}:${w / p * 100}%`);
        else {
          if (k === 'MA') css.push(`${b}:${px(p - x - w)}`);
          else if (k === 'CE') css.push(`${a}:calc(50% + ${px(x - p / 2)})`);
          else css.push(`${a}:${px(x)}`);
          css.push(hug ? (dim === 'width' ? 'width:max-content' : '') : `${dim}:${px(w)}`);
        }
      };
      ax(c.slice(0, 2), 'left', 'right', 'width', o.x, o.w, pw, hugW);
      ax(c.slice(2), 'top', 'bottom', 'height', o.y, o.h, ph, hugH);
    }
    const shell = !RAW && isShell(o);
    if (o.minWidth) css.push(`min-width:${px(o.minWidth)}`);
    if (o.maxWidth) css.push(`max-width:${px(o.maxWidth)}`);
    if (o.minHeight && !shell) css.push(`min-height:${px(o.minHeight)}`);
    if (o.maxHeight) css.push(`max-height:${px(o.maxHeight)}`);
    if (o.op !== undefined && !o.hl) css.push(`opacity:${o.op}`);
    if (o.r) css.push(`border-radius:${o.r.map(px).join(' ')}`);

    if (o.l) {
      const [d, pt, pr, pb, pl, gap, main, cross] = o.l;
      const b = o.sl && o.s && o.sw ? o.sw : [0, 0, 0, 0];
      const ng = gap < 0 && main !== 3 ? -gap : 0;
      css.push('display:flex', d === 'V' ? 'flex-direction:column' : '',
        `padding:${px(pt + b[0] + (d === 'V' ? ng : 0))} ${px(pr + b[1])} ${px(pb + b[2])} ${px(pl + b[3] + (d === 'H' ? ng : 0))}`,
        main ? `justify-content:${JU[main]}` : '', `align-items:${AI[cross]}`);
      if (o.wr !== undefined) css.push('flex-wrap:wrap', 'align-content:flex-start', `gap:${d === 'H' ? `${px(o.wr)} ${px(gap)}` : `${px(gap)} ${px(o.wr)}`}`);
      else if (gap > 0 && main !== 3) css.push(`gap:${px(!RAW && d === 'V' && gap >= 160 && o.c.length === 2 ? 24 : gap)}`);
    }
    if (o.of && !(root && !root.pop)) css.push(o.of === 'H' ? 'overflow-x:auto;overflow-y:hidden' : o.of === 'V' ? 'overflow-y:auto;overflow-x:hidden' : 'overflow:auto');
    else if (o.cl && !(!RAW && cur && SC[cur].hero && o.w >= 1440 && path[0] === 's') && !((root && !root.pop && !RAW) || shell)) css.push('overflow:clip');

    let gloss = null;
    if (o.e) {
      const sh = [], fl = [];
      for (const [t, r, c, a, off, sp] of o.e) {
        if (t === 'DROP_SHADOW') {
          if (o.k === 'V' || T || !o.f) fl.push(`drop-shadow(${off[0]}px ${off[1]}px ${r / 2}px ${rgba(c, a)})`);
          else sh.push(`${off[0]}px ${off[1]}px ${r}px ${sp}px ${rgba(c, a)}`);
        } else if (t === 'INNER_SHADOW') gloss = `inset ${off[0]}px ${off[1]}px ${r}px ${sp}px ${rgba(c, a)}`;
        else if (t === 'LAYER_BLUR') fl.push(`blur(${r / 2}px)`);
        else if (t === 'BACKGROUND_BLUR' && r) css.push(`-webkit-backdrop-filter:blur(${r / 2}px);backdrop-filter:blur(${r / 2}px)`);
      }
      if (sh.length) css.push(`box-shadow:${sh.join(',')}`);
      if (fl.length) css.push(`filter:${fl.join(' ')}`);
    }

    if (!RAW && po) wide(o, po, css, root, path);
    let e = el('n', css.filter(Boolean).join(';')), out = e;
    if (o.rt) {
      const [[a, c, x], [b, d, y]] = o.rt;
      const m = `transform-origin:0 0;transform:matrix(${a},${b},${c},${d},0,0);`;
      if (flow) {
        const xs = [0, a * o.w, c * o.h, a * o.w + c * o.h], ys = [0, b * o.w, d * o.h, b * o.w + d * o.h];
        const mx = Math.min(...xs), my = Math.min(...ys);
        out = el('n', `flex:none;width:${px(Math.max(...xs) - mx)};height:${px(Math.max(...ys) - my)}`);
        e.style.cssText += `;position:absolute;left:${px(-mx)};top:${px(-my)};width:${px(o.w)};height:${px(o.h)};${m}`;
        out.append(e);
      } else e.style.cssText += ';' + m;
    }

    if (!RAW && po && isShell(po) && o.ab && o.x === 0 && (o.w === 248 || o.w === 76)) e.classList.add('side');

    if (o.hl) { e.className = 'n sl'; paint(e, o.f || [], use); }
    else if (T) { e.classList.add('tx'); text(e, o, use); }
    else if (o.k === 'V') vector(e, o, use);
    else {
      if (o.f) paint(e, o.f, use);
      if (o.c) {
        const spin = ints && ints.some(q => q[0] === 'AFTER_DELAY' && q[2] < .01);
        const fx = root && root.fx ? o.c.length - root.fx : 1e9;
        const fold = folds.has(path);
        o.c.forEach((k, j) => {
          if (fold && j && !N[k].ab) return;
          const c = R(k, path + '.' + j, o, sc2);
          if (fold && !j) c.querySelectorAll('svg[width="8"]').forEach(q => { q.style.transform = 'rotate(180deg)'; });
          if (o.of === 'H' && N[k].x < 0 && !RAW) { c.style.left = 0; e._sx = -N[k].x; }
          if (o.rz && c.style) c.style.zIndex = o.c.length - j;
          if (spin && c.style) c.classList.add('flow');
          if (j >= fx && c.style && !RAW) {
            const q = N[k];
            c.style.position = FIXED;
            if ((q.y + q.h / 2) > 450) { c.style.top = 'auto'; c.style.bottom = px(Math.max(24, 900 - q.y - q.h)); }
          }
          e.append(c);
        });
      }
    }
    if (!RAW && hasRail(o)) { e._fd = { o, sc: sc2 }; e.classList.add('rail'); slide(e); }
    if (gloss) {
      /* 반투명 유리 카드: 뒤에 깔린 그림자가 비치고 안쪽 빛이 글자 위에 얹힘 */
      const back = el('im');
      for (const [t, r, c, a, off] of o.e) if (t === 'DROP_SHADOW' && c !== '#000000') back.append(el('sh', `background:${rgba(c, a)};filter:blur(${r / 2}px);transform:translate(${off[0]}px,${off[1]}px)`));
      back.append(el('im', `background:${e.style.backgroundColor}`));
      e.style.backgroundColor = 'transparent';
      e.prepend(back);
      e.append(el('st', `box-shadow:${gloss}`));
    }
    if (o.s && o.sw && o.k !== 'V') {
      const p = o.s[o.s.length - 1], w = o.sw;
      const b = el('st', p[0] === 'c'
        ? `border-style:${o.da ? 'dashed' : 'solid'};border-color:${solid(p, use)};border-width:${w.map(px).join(' ')}`
        : `padding:${w.map(px).join(' ')};background:${grad(p)} 0 0/100% 100%;-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude`);
      e.append(b);
    }
    if (o.id) out.dataset.at = o.id;
    if (o.dk) out.classList.add('dock');
    if (!RAW && po && isMap(o)) { e.classList.add('map'); e.dataset.w = po.w; e.style.width = px(po.w); }
    if (ints) {
      if (ints.some(q => q[0] === 'ON_CLICK')) { out.classList.add('hit'); out.tabIndex = 0; out.setAttribute('role', 'button'); }
      if (ints.some(q => q[0] === 'ON_DRAG')) out.classList.add('drag');
      for (const q of ints) if (q[0] === 'AFTER_DELAY' && q[2] >= .01) setTimeout(() => { if (out.isConnected) run(q[1], out); }, q[2] * 1000);
    }
    /* 머리줄, 메뉴, 펼친 목록은 본문 위 */
    if (!RAW && po && o.ab && hasRail(po) && o.fs !== -86 && !(o.w >= 1440 && o.h > 72)) out.style.zIndex = 20;
    out._r = { i, i0, path, po, sc, root, dep, ints, want: o._want, grp };
    P.set(path, out);
    return out;
  }

  /* 학기 보드처럼 가로로 긴 곳은 지금 학기부터 보이게 */
  const place = e => { if (e.querySelectorAll) for (const q of [e, ...e.querySelectorAll('.n')]) if (q._sx) q.scrollLeft = q._sx; };

  /* ---------- 바뀐 곳만 다시 그리기 ---------- */
  function redraw(e) {
    const r = e._r;
    if (!r || !e.parentNode) return e;
    const keep = [];
    if (e.querySelectorAll) for (const s of [e, ...e.querySelectorAll('.n')]) if (s._r && (s.scrollTop || s.scrollLeft || s._sx)) keep.push([s._r.path, s.scrollLeft, s.scrollTop]);
    const act = document.activeElement && document.activeElement._r && e.contains(document.activeElement) ? document.activeElement._r.path : null;
    const n = R(r.i0, r.path, r.po, r.sc, r.root);
    if (e.style && e.style.zIndex && n.style) n.style.zIndex = e.style.zIndex;
    else if (n.style && r.po && r.po.rz && !n.style.zIndex) n.style.zIndex = r.po.c.length - +r.path.split('.').pop();
    if (e.classList && e.classList.contains('flow') && n.classList) n.classList.add('flow');
    e.replaceWith(n);
    pops.forEach(dock);
    place(n);
    for (const [p, x, y] of keep) { const q = P.get(p); if (q && q.isConnected) { q.scrollLeft = x; q.scrollTop = y; } }
    if (act) { const q = P.get(act); if (q && q.focus) q.focus({ preventScroll: true }); }
    return n;
  }
  function refresh(ch) {
    if (!ch.size) return;
    const walk = n => {
      let k = n.firstChild;
      while (k) {
        const nx = k.nextSibling;
        if (k._r && k._r.dep.some(d => hit(d, ch))) redraw(k);
        else if (k.firstChild && k.nodeType === 1) walk(k);
        k = nx;
      }
    };
    walk(stage); walk(layer); if (PHONE) walk(topbar);
    if (hit(RAIL, ch)) { document.querySelectorAll('.rail').forEach(slide); fit(); }
  }
  const hit = (id, ch) => {
    if (ch.has(id)) return true;
    const v = V[id];
    if (!v) return false;
    if (ch.has('#' + v[0])) return true;
    return Object.values(v[2]).some(x => x && x.a && ch.has(x.a));
  };

  /* ---------- 동작 ---------- */
  let ch = null;
  function run(acts, src) {
    const top = !ch;
    if (top) ch = new Set();
    for (const a of acts) act(typeof a === 'number' ? X[a] : a, src);
    if (top) { const c = ch; ch = null; refresh(c); }
  }
  function flush() { if (ch) { const c = ch; ch = new Set(); refresh(c); } }
  function act(a, src) {
    const sc = src && src._r ? src._r.sc : null;
    switch (a[0]) {
      case 'S': { const v = V[a[1]]; if (!v) break; const k = a[1] + '@' + modeOf(v[0], sc), n = ev(a[2], sc); if (val(a[1], sc) !== n) { vals[k] = n; ch.add(a[1]); } break; }
      case 'M': if (gmode[a[1]] !== a[2]) { gmode[a[1]] = a[2]; ch.add('#' + a[1]); } break;
      case 'I': for (const [c, l] of a[1]) if (!c || ev(c, sc)) { for (const q of l) act(q, src); break; } break;
      case 'C': change(src, a[1]); break;
      case 'N': flush(); go(a[1], a[2]); break;
      case 'O': flush(); open(a[1]); break;
      case 'W': flush(); pops.length && shut(true); open(a[1], true); break;
      case 'X': shut(); break;
      case 'B': if (noHist) { const b = trail.pop(); if (b) show(b); } else history.back(); break;
      case 'U': window.open(a[1], '_blank', 'noopener'); break;
      case 'L': {
        flush();
        const t = document.querySelector(`[data-at="${a[1]}"]`);
        if (!t) break;
        let q = t.parentNode;
        while (q && q !== document && !(q._r && N[q._r.i].of)) q = q.parentNode;
        const side = q && q._r && N[q._r.i].of === 'H';
        requestAnimationFrame(() => t.scrollIntoView({ behavior: 'smooth', block: side ? 'nearest' : 'start', inline: side ? 'start' : 'nearest' }));
      }
    }
  }
  function change(src, to) {
    let e = src;
    while (e && !(e._r && e._r.grp && e._r.grp[to] !== undefined)) e = e.parentNode;
    if (!e) return foldAt(src);
    cs[e._r.path] = { from: e._r.want, to };
    redraw(e);
  }
  function foldAt(src) {
    let e = src;
    while (e && e._r) {
      const p = e.parentNode;
      if (p && p._r && N[p._r.i].l && N[p._r.i].l[0] === 'V' && p.firstChild === e) {
        const k = p._r.path;
        folds.has(k) ? folds.delete(k) : folds.add(k);
        redraw(p);
        return;
      }
      e = p;
    }
  }
  function restore(path) { if (cs[path]) { delete cs[path]; const e = P.get(path); if (e && e.isConnected) redraw(e); } }

  const trail = [];
  let noHist = false;
  const FULL = id => SC[id].w >= 1440;
  function open(id, swap) {
    if (!SC[id]) return;
    if (PHONE && FULL(id)) return drawer(true);
    const s = SC[id], full = FULL(id), w = el('pop' + (full ? ' full' : '') + (swap ? ' swap' : ''));
    const e = R(s.r, 'p' + (++popSeq), null, null, { pop: 1, full });
    w.append(e); layer.append(w); place(w);
    const p = { id, w, e, full, big: 1, from: document.activeElement };
    pops.push(p);
    dock(p); popFit(p);
    if (!full) { e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); }
  }
  function shut(quick) {
    const p = pops.pop();
    if (!p) return;
    p.w.remove();
    if (!quick && p.from && p.from.isConnected && p.from !== document.body) p.from.focus({ preventScroll: true });
  }
  function show(id, tr) {
    const s = SC[id];
    if (!s) return;
    while (pops.length) shut(true);
    cs = {}; folds = new Set(); P = new Map(); hov = new Map(); entered = new Set(); wasHover.clear();
    cur = id;
    fit();
    const real = REAL(id), e = R(real ? s.m : s.r, 's', null, null, { fx: s.fx, hero: s.hero, real });
    stage.replaceChildren(e);
    if (PHONE) { drawer(false); header(); }
    fit();
    place(e);
    if (tr && tr[0] === 'DISSOLVE') e.animate([{ opacity: .4 }, { opacity: 1 }], { duration: Math.min(tr[1] * 1000, 300), easing: 'ease-out' });
    window.scrollTo(PHONE ? window.scrollX : 0, 0);
  }
  function go(id, tr) {
    if (!SC[id]) return;
    if (id !== cur) { trail.push(cur); try { history.pushState(null, '', '#' + id.replace(':', '-')); } catch (e) { noHist = true; } }
    show(id, tr);
  }
  window.addEventListener('popstate', () => show(fromHash() || D.start));
  const fromHash = () => { const h = location.hash.slice(1).replace('-', ':'); return SC[h] ? h : null; };

  /* ---------- 마우스와 키보드 ---------- */
  const chain = t => { const l = []; for (; t && t !== document; t = t.parentNode) if (t._r) l.push(t); return l; };
  let hov = new Map(), down = null, skip = false;
  const has = (e, k) => e._r.ints && e._r.ints.find(q => q[0] === k);
  function hover(t) {
    const now = new Map(chain(t).map(e => [e._r.path, e]));
    const out = [...hov.keys()].filter(p => !now.has(p));
    hov = now;
    for (const p of out) {
      const e = P.get(p);
      if (!e || !e.isConnected || !e._r) continue;
      const l = has(e, 'MOUSE_LEAVE');
      if (l) run(l[1], e);
      if (wasHover.has(p)) { wasHover.delete(p); restore(p); }
    }
    for (const p of now.keys()) {
      if (entered.has(p)) continue;
      const e = P.get(p); if (!e || !e._r) continue;
      const h = has(e, 'ON_HOVER'), m = has(e, 'MOUSE_ENTER');
      if (h) { wasHover.add(p); run(h[1], e); }
      if (m) run(m[1], P.get(p));
    }
    entered = new Set(now.keys());
  }
  let entered = new Set();
  const wasHover = new Set();
  /* 손가락은 닿는 순간 모양이 바뀌면 누름이 사라지므로 손을 뗄 때 한꺼번에 처리 */
  document.addEventListener('pointerover', e => { if (!down && e.pointerType !== 'touch') hover(e.target); });
  document.addEventListener('pointerleave', () => hover(null));

  const scroller = t => { for (; t && t.nodeType === 1; t = t.parentNode) if (t._r && t.scrollWidth > t.clientWidth + 2 && /auto/.test(getComputedStyle(t).overflowX)) return t; return null; };
  document.addEventListener('pointerdown', e => {
    if (e.button) return;
    skip = false;
    const l = chain(e.target);
    const d = l.find(q => has(q, 'ON_DRAG')), s = scroller(e.target);
    down = { x: e.clientX, y: e.clientY, drag: d && d._r.path, sc: s, sx: s ? s.scrollLeft : 0, press: null };
    const p = l.find(q => has(q, 'ON_PRESS') || has(q, 'ON_CLICK'));
    if (p && has(p, 'ON_PRESS') && e.pointerType !== 'touch') { down.press = p._r.path; run(has(p, 'ON_PRESS')[1], p); }
  });
  document.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    /* 손가락으로 위아래로 넘기는 중이면 밀기가 아님 */
    if (down.drag && Math.hypot(dx, dy) > 8 && (e.pointerType !== 'touch' || Math.abs(dx) > Math.abs(dy))) {
      const q = P.get(down.drag), l = q && q._r ? q._r.ints.filter(k => k[0] === 'ON_DRAG') : [];
      /* 앞뒤가 다 있으면 내용은 왼쪽으로 밀 때 다음, 손잡이는 오른쪽으로 끌 때 다음 */
      const a = l.length > 1 && (dx < 0) === N[q._r.i].h > 24 ? l[1] : l[0];
      down = null; skip = true;
      if (a) run(a[1], q);
    } else if (down.sc && e.pointerType === 'mouse' && (Math.abs(dx) > 5 || skip)) { skip = true; down.sc.scrollLeft = down.sx - dx; }
  });
  const release = () => { if (down && down.press) restore(down.press); };
  /* 누르는 순간 모양이 바뀌면 브라우저가 click을 안 보내므로 손을 뗄 때 직접 처리 */
  document.addEventListener('pointerup', e => {
    const d = down;
    release(); down = null;
    if (PHONE && e.target.closest && e.target.closest('.top,.menu')) return;
    if (e.button || !d || skip) { skip = false; return; }
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) return;
    const hit = press(e.pointerType === 'touch' ? near(e.clientX, e.clientY) : document.elementFromPoint(e.clientX, e.clientY));
    if (e.pointerType === 'touch' && !hit) hover(document.elementFromPoint(e.clientX, e.clientY));
    if (PHONE) {
      /* 빈 곳을 두 번 두드리면 그 자리를 키우거나 되돌림 */
      const now = e.timeStamp;
      if (!hit && !pops.length && !REAL(cur) && now - tapAt < 320) { zoomTo(big > 1.2 ? 1 : BIG(), e.clientX, e.clientY); tapAt = 0; } else tapAt = hit ? 0 : now;
    }
    if (e.pointerType === 'mouse') hover(document.elementFromPoint(e.clientX, e.clientY));
  });
  document.addEventListener('pointercancel', () => { release(); down = null; skip = false; });
  /* 손가락으로 눌렀을 때 12px 안에 아주 작은 버튼(눈, 닫기)이 있으면 그 버튼으로 봄 */
  function near(x, y) {
    const t = document.elementFromPoint(x, y), of = n => n && chain(n).find(k => has(k, 'ON_CLICK')), me = of(t);
    const tiny = n => { const r = n.getBoundingClientRect(); return r.width < 28 && r.height < 28; };
    if (me && tiny(me)) return t;
    /* 실제 크기 화면: 글자 링크처럼 낮은 버튼은 위아래 14px까지 받아 줌 */
    if (!me && !pops.length && REAL(cur)) for (const d of [6, 10, 14]) for (const k of [-d, d]) { const n = document.elementFromPoint(x, y + k); if (of(n)) return n; }
    for (const d of [6, 10, 14]) for (let i = 0; i < 8; i++) {
      const n = document.elementFromPoint(x + d * Math.cos(i * Math.PI / 4), y + d * Math.sin(i * Math.PI / 4)), q = of(n);
      if (q && q !== me && tiny(q) && (!me || me.contains(q))) return n;
    }
    return t;
  }
  function press(t) {
    if (t && t.classList.contains('pop') && !t.classList.contains('full')) return shut();
    const q = chain(t).find(k => has(k, 'ON_CLICK'));
    if (q) { window.__hs.last = q._r.path; run(has(q, 'ON_CLICK')[1], q); }
    return !!q;
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.isConnected && !pops.length) return drawer(false);
    if (e.key === 'Escape' && pops.length) return shut();
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement && document.activeElement.classList.contains('hit')) { e.preventDefault(); press(document.activeElement); }
  });
  /* 팝업이 열려 있으면 뒤 화면은 굴러가지 않게 */
  document.addEventListener('wheel', e => {
    if (!pops.length) return;
    let t = e.target;
    for (; t && t !== layer; t = t.parentNode) if (t.nodeType === 1 && t.scrollHeight > t.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(t).overflowY)) return;
    e.preventDefault();
  }, { passive: false });
  document.addEventListener('dragstart', e => e.preventDefault());

  /* ---------- 휴대폰 머리줄과 메뉴 ---------- */
  const topbar = el('top'), menu = el('menu');
  let burger = null, links = false;
  const LINE = {
    menu: 'M4 7h16M4 12h16M4 17h16', x: 'M6 6l12 12M18 6L6 18', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14',
    go: 'M8 16l8-8M9.5 8H16v6.5', pen: 'M12 5H7.5A2.5 2.5 0 005 7.5v9A2.5 2.5 0 007.5 19h9a2.5 2.5 0 002.5-2.5V12M10 14l.6-2.8L17.8 4a1.55 1.55 0 012.2 2.2l-7.2 7.2z',
  };
  const line = (n, w = 24) => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${LINE[n]}"/></svg>`;
  const kids = i => N[i].c || [];
  const down1 = (i, f) => { if (f(N[i])) return i; for (const k of kids(i)) { const q = down1(k, f); if (q !== undefined) return q; } };
  const all = (i, f, out = []) => { if (N[i].vb && !val(N[i].vb)) return out; if (f(N[i])) out.push(i); else for (const k of kids(i)) all(k, f, out); return out; };
  const word = i => { const t = down1(i, o => o.k === 'T'); return t === undefined ? '' : N[t].t.map(q => Array.isArray(q) ? q[0] : q).join('').trim(); };
  const tap = i => { const q = (N[i].i || []).map(k => I[k]).find(k => k[0] === 'ON_CLICK'); return q ? q[1] : null; };
  const lead = i => { const a = tap(i); return a ? X[a[0]] : []; };
  const art = (i, k) => { const b = el('art'), e = R(i, 'm' + i, null, null, { pop: 1 }); e.style.height = px(N[i].h); b.style.zoom = k; b.append(e); return b; };
  function btn(cls, inner, fn, label) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = cls;
    for (const x of [].concat(inner)) typeof x === 'string' ? b.insertAdjacentHTML('beforeend', x) : b.append(x);
    if (label) b.setAttribute('aria-label', label);
    b.addEventListener('click', fn);
    return b;
  }
  const plain = t => { const s = document.createElement('span'); s.textContent = t; return s; };
  function header() {
    const sh = shellOf(cur);
    topbar.remove();
    if (!sh) return;
    const h = sh.c.find(k => N[k].ab && N[k].h === 72 && N[k].w === 1440), [logo, ...rest] = all(h, o => !!o.i && !!o.c);
    burger = btn('ic', line('menu'), () => drawer(true), '메뉴 열기');
    topbar.replaceChildren(burger, btn('logo', art(kids(logo)[0], .84), () => run(tap(logo)), '홈'), el('gap'));
    for (const q of rest) {
      const face = N[q].w === 130;
      topbar.append(btn(face ? 'face' : 'note', art(face ? kids(q)[0] : q, face ? .8 : .85), () => run(tap(q)), face ? '마이페이지' : word(q)));
    }
    document.body.append(topbar);
  }
  /* 메뉴 항목은 화면 자료에 있는 메뉴 판에서 그대로 읽는다 */
  const boards = D.S.filter(s => s.n.startsWith('P-M'));
  const board = t => boards.find(s => s.n.endsWith(t));
  const part = q => { const n = SC[q].s.slice(0, 2); return /^0[567]$/.test(n) ? '05' : n; };
  function drawer(on) {
    if (!on) { if (menu.isConnected) { menu.remove(); document.documentElement.classList.remove('lock'); if (burger && burger.isConnected) burger.focus({ preventScroll: true }); } return; }
    const leave = a => () => { drawer(false); run(a); };
    const site = board('학교 바로가기'), more = board('탐색');
    const side = down1(site.r, o => o.w === 248 && o.h > 700), rows = kids(side).filter(k => N[k].i && tap(k));
    const main = rows.filter(k => lead(k)[0] === 'N'), big = main.filter(k => !/설정|마이페이지/.test(word(k))), small = main.filter(k => !big.includes(k));
    const icon = k => down1(k, o => o.w === 16 && o.h === 16 && o.k === 'F');
    const list = el('list');
    for (const k of big) {
      const here = part(lead(k)[1]) === part(cur), b = btn('row' + (here ? ' here' : ''), [art(icon(k), 1.5), plain(word(k))], leave(tap(k)));
      if (here) b.setAttribute('aria-current', 'page');
      list.append(b);
    }
    const group = t => { const h = el('head'); h.append(plain(t)); h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '2'); list.append(h); };
    /* 한성잇 AI에서는 지난 대화를 여기서 고른다 */
    const sh = shellOf(cur), panel = sh && sh.c.find(k => isChats(N[k]));
    if (panel) {
      const chats = all(panel, o => o.w === 208 && o.h === 56 && !!o.i).filter(k => tap(k).some(a => X[a][0] === 'N'));
      if (chats.length) { group('대화'); for (const k of chats) list.append(btn('item', plain(word(k)), leave(tap(k)))); }
    }
    group('탐색');
    for (const k of all(more.r, o => o.w === 196 && !!o.i)) if (lead(k)[0] !== 'X') {
      const a = tap(k).filter(q => X[q][0] === 'N'), here = part(X[a[0]][1]) === part(cur);
      const b = btn('item' + (here ? ' here' : ''), plain(word(k)), leave(a));
      if (here) b.setAttribute('aria-current', 'page');
      list.append(b);
    }
    const box = el('links'), fold = btn('head fold', plain('학교 바로가기'), () => { links = !links; mark(); });
    const mark = () => { box.hidden = !links; fold.setAttribute('aria-expanded', links); fold.lastChild.tagName === 'svg' && fold.lastChild.remove(); fold.insertAdjacentHTML('beforeend', line(links ? 'minus' : 'plus', 20)); };
    for (const g of all(site.r, o => o.w === 196 && o.l && kids(D.N.indexOf(o)).length > 2 && !o.i && N[o.c[0]].w === 164)) {
      const h = el('sub'); h.append(plain(word(kids(g)[0]))); box.append(h);
      for (const k of kids(g).slice(1)) if (tap(k)) box.append(btn('item', [plain(word(k)), line('go', 18)], () => run(tap(k))));
    }
    mark();
    const out = rows.find(k => word(k) === '로그아웃');
    list.append(fold, box, btn('item out', plain('로그아웃'), leave(tap(out))));
    const fresh = D.S.find(s => s.n === '한성잇 AI'), foot = el('foot'), pill = el('pair');
    pill.append(...small.reverse().map(k => btn('ic', art(icon(k), 1.5), leave(tap(k)), word(k))));
    foot.append(btn('new', [line('pen', 22), plain('새 대화')], () => { drawer(false); if (cur !== fresh.id) go(fresh.id); }), pill);
    const x = btn('ic x', line('x'), () => drawer(false), '메뉴 닫기');
    menu.replaceChildren(list, x, foot);
    menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-modal', 'true'); menu.setAttribute('aria-label', '메뉴');
    document.body.append(menu);
    document.documentElement.classList.add('lock');
    x.focus({ preventScroll: true });
  }
  /* 왼쪽으로 밀면 닫힘 */
  let pull = null;
  menu.addEventListener('pointerdown', e => { pull = [e.clientX, e.clientY]; });
  menu.addEventListener('pointermove', e => { if (pull && pull[0] - e.clientX > 64 && Math.abs(e.clientY - pull[1]) < 48) { pull = null; drawer(false); } });
  menu.addEventListener('pointercancel', () => { pull = null; });

  /* ---------- 휴대폰 확대 ---------- */
  let tapAt = 0;
  const BIG = () => Math.max(2, .8 / (zoom / big));   // 글자가 제 크기의 80%로 보이는 배율
  const glass = document.createElement('button');
  function zoomTo(to, x, y, x2 = x, y2 = y) {
    to = Math.min(Math.max(to, 1), Math.max(BIG() * 1.6, 3));
    if (to < 1.08) to = 1;
    const k = to / big, sx = (window.scrollX + x - gapL) * k + gapL - x2, sy = (window.scrollY + y - gapT) * k + gapT - y2;
    big = to;
    fit();
    window.scrollTo(sx, sy);
    glass.setAttribute('aria-label', big > 1 ? '화면 전체 보기' : '크게 보기');
    glass.classList.toggle('on', big > 1);
  }
  if (PHONE) {
    glass.className = 'glass'; glass.type = 'button';
    glass.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="9" cy="9" r="5.5"/><path d="M13 13l4 4M6.8 9h4.4"/><path class="v" d="M9 6.8v4.4"/></svg>';
    glass.setAttribute('aria-label', '크게 보기');
    glass.addEventListener('click', () => {
      /* 로그인처럼 그림이 큰 화면은 입력 칸 쪽을, 나머지는 위쪽 가운데를 키움 */
      const h = SC[cur].hero && stage.querySelector('.hit'), b = h && h.getBoundingClientRect(), k = OLDZOOM ? zoom : 1;
      const x = b ? (b.left + b.width / 2) * k : innerWidth / 2, y = b ? Math.max(0, b.top * k - 60) : 0;
      if (big > 1) zoomTo(1, 0, 0); else zoomTo(BIG(), x, y, innerWidth / 2, 0);
    });
    document.body.append(glass);
    let g = null;
    const mid = t => ({ d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) || 1, x: (t[0].clientX + t[1].clientX) / 2, y: (t[0].clientY + t[1].clientY) / 2 });
    document.addEventListener('touchstart', e => {
      if (e.touches.length !== 2 || menu.isConnected) return;
      e.preventDefault(); release(); down = null; skip = true;
      const p = pops[pops.length - 1], a = mid(e.touches), pop = p && !p.full ? p : null;
      g = { a, b: a, k: 1, pop, t: pop ? pop.e : document.body };
      const o = g.t.getBoundingClientRect();
      g.t.style.transformOrigin = pop ? '50% 50%' : `${a.x - o.left}px ${a.y - o.top}px`;
    }, { passive: false });
    document.addEventListener('touchmove', e => {
      if (!g || e.touches.length !== 2) return;
      e.preventDefault();
      g.b = mid(e.touches); g.k = g.b.d / g.a.d;
      g.t.style.transform = `translate(${g.b.x - g.a.x}px,${g.b.y - g.a.y}px) scale(${g.k})`;
    }, { passive: false });
    const end = e => {
      if (!g || e.touches.length > 1) return;
      const { a, b, k, pop, t } = g;
      g = null; t.style.transform = t.style.transformOrigin = '';
      if (pop) { pop.big = Math.min(Math.max(pop.big * k, 1), 3); popFit(pop); } else zoomTo(big * k, a.x, a.y, b.x, b.y);
    };
    document.addEventListener('touchend', end);
    document.addEventListener('touchcancel', end);
    document.addEventListener('gesturestart', e => e.preventDefault());
  }

  /* ---------- 시작 ---------- */
  window.__hs = { go, open, shut, SC, val, state: () => ({ cur, pops: pops.map(p => p.id) }) };
  const first = fromHash() || D.start;
  try { history.replaceState(null, '', location.search + '#' + first.replace(':', '-')); } catch (e) { noHist = true; }
  if (RAW && !FULL(first)) { document.body.classList.add('bare'); show(first); } else show(first);
  document.documentElement.classList.add('ready');
})();
