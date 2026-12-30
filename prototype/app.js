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
  /* 따로 짠 배치가 없는 화면(LINE1)은 PC 배치를 아래 reflow()가 한 줄로 다시 놓는다 */
  const LINE1 = id => PHONE && !!id && SC[id].m === undefined && !SC[id].hero && SC[id].w >= 1440;
  const SEA = id => PHONE && !!id && !!SC[id].hero && innerWidth < 600 && innerHeight > innerWidth;
  let wasSea = false;
  const REAL = id => PHONE && !!id && (SC[id].m !== undefined || LINE1(id) || SEA(id)), MOB = 393;
  const popFit = p => {
    if (!PHONE || p.full) return;
    const [l, r] = safe(), room = document.documentElement.clientWidth - l - r, full = p.bar && p.bar.querySelector('.tx'), w = Math.min(SC[p.id].w, room - (full ? 0 : 24));
    p.e.style.zoom = p.big;
    if (p.width !== w) { p.width = w; reflow(p.e, w); }
    if (p.bar) { p.bar.style.width = w + 'px'; p.bar.style.left = l + (room - w) / 2 + 'px'; }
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
    const sea1 = SEA(cur), hero = cur && !sea1 && SC[cur].hero, [l, r0] = hero ? [0, 0] : safe();
    const vw = document.documentElement.clientWidth - l - r0, vh = window.innerHeight;
    const real = REAL(cur), sh = PHONE && cur ? shellOf(cur) : null, page = real ? MOB : sh ? 1440 - SIDE - (sh.c.some(k => isChats(N[k])) ? 240 : 0) : 1440;
    zoom = hero ? Math.max(vw / hero, Math.min(vh / 900, vw / 1180)) : real && vw > 480 ? 1 : vw < 1400 ? vw / page : vw > 1920 ? vw / 1920 : 1;
    const r = document.documentElement.style;
    let tall = vh / zoom;
    if (PHONE) {
      stage.style.width = vw / zoom + 'px';
      if (real) tall = (vh - (sea1 ? 0 : TOP)) / zoom;
      else if (!hero) tall = page < 1000 ? Math.max(900, (vh - TOP) / zoom + 72) : 900;   // 대화 화면은 입력 칸이 창 맨 아래로
      zoom *= big;
      gapT = sh ? TOP + (parseFloat(getComputedStyle(notch).paddingTop) || 0) : 0;
      document.body.style.margin = `${sh ? gapT - (real ? 0 : 72 * zoom) : 0}px ${r0}px 0 ${gapL = l}px`;
      pops.forEach(popFit);
    }
    if (PHONE) { document.documentElement.classList.toggle('chat', !real && page < 1000); document.documentElement.classList.toggle('real', real); }
    r.setProperty('--z', zoom); r.setProperty('--vh', tall + 'px');
    stage.className = hero ? 'hero' : sea1 ? 'sea' : '';
    if (!hero) stage.style.height = '';
    else {
      /* 아래쪽은 바다뿐이면 자르고, 글자나 버튼이 있으면 스크롤 */
      let low = 0;
      const top = rect(stage).top;
      for (const t of stage.querySelectorAll('.hit,.tx')) { const b = rect(t); if (b.width < 1200 * zoom) low = Math.max(low, b.bottom - top); }
      stage.style.height = Math.max(tall * zoom, Math.min(low + 24, 900 * zoom)) / zoom + 'px';
    }
    if (!LINE1(cur)) for (const m of stage.querySelectorAll('.map')) { const w = m.parentNode.clientWidth; if (w) { r.setProperty('--mz', w / parseFloat(m.dataset.w)); break; } }
  }
  window.addEventListener('resize', () => { fit(); if (LINE1(cur) && stage.firstChild && stage.firstChild._w !== lineW()) reflow(stage.firstChild, lineW()); if (cur && SC[cur].hero && PHONE) { if (SEA(cur) !== wasSea) show(cur); else if (wasSea) sea(stage.firstChild); } });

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
    if (PHONE) again(n);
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

  /* ---------- 휴대폰: PC 배치를 한 줄로 다시 놓기 ----------
     크기를 줄이지 않고 놓는 방법만 바꾼다. 카드는 위아래로, 표는 두 줄 목록으로, 학기 보드는 한 학기씩 옆으로. */
  const lineW = () => Math.min(480, Math.round(document.documentElement.clientWidth - safe()[0] - safe()[1] > 480 ? 480 : MOB));
  const ink = document.createElement('canvas').getContext('2d'), inkC = new Map();
  const nd = e => N[e._r.i];
  const nodes = e => [...e.children].filter(k => k._r);
  const inFlow = e => nodes(e).filter(k => !nd(k).ab);
  function textW(e, o) {
    if (o.g !== undefined) return o.w;
    const runs = o.tb ? [[e.textContent, ...o.t[0].slice(1)]] : o.t;
    let w = 0, top = 0;
    for (const q of runs) q[0].split(/[\n\u2028]/).forEach((t, j) => {
      const k = q[2] + q[1] + t;
      if (!inkC.has(k)) { ink.font = `${WG[q[2]] || 400} ${q[1]}px "Pretendard Variable",Pretendard,sans-serif`; inkC.set(k, ink.measureText(t).width + t.length * (q[4] || 0) / 100 * q[1]); }
      if (j) w = 0;
      w += inkC.get(k); top = Math.max(top, w);
    });
    return Math.ceil(top) + 1;
  }
  /* 줄바꿈 없이 다 보이려면 필요한 폭 */
  function need(e) {
    const o = nd(e);
    if (o.k === 'T') return textW(e, o);
    const f = (o.z || [0])[0] === 2;
    if (!o.c || !o.l) return f ? 0 : o.w;
    const k = inFlow(e);
    if (!k.length) return f ? 0 : o.w;
    const pad = o.l[2] + o.l[4], gap = o.l[6] === 3 ? 8 : Math.max(o.l[5], 0), all = k.map(need);
    return pad + (o.l[0] === 'H' ? all.reduce((a, b) => a + b, 0) + gap * (all.filter(v => v > 0).length - 1) : Math.max(...all));
  }
  const css = (e, m) => { if (e._was === undefined) e._was = e.style.cssText; for (const k in m) e.style.setProperty(k, m[k]); };
  const wordy = e => /\S/.test(e.textContent);
  const lineOf = o => (o.k !== 'T') && !(o.c && o.c.length) && (o.w <= 1.5 || o.h <= 1.5);
  const hollow = e => nd(e).k === 'T' ? !wordy(e) : !wordy(e) && !e.querySelector('svg,img') && !nd(e).i && !(nd(e).f && nd(e).f.length) && !nd(e).s;
  const wrapT = (e, w) => { const o = nd(e); css(e, { 'white-space': 'normal', 'word-break': 'keep-all', 'overflow-wrap': 'anywhere', height: 'auto', 'min-width': '0', 'max-width': px(w), overflow: 'visible', 'text-overflow': 'clip' }); if (o.t.length > 1) css(e, { 'line-height': 'normal' }); };

  /* 표의 한 줄인지: 가로로 셋 이상 나란한, 낮고 긴 줄 */
  const isRow = e => { const o = nd(e); return !!(o.l && o.l[0] === 'H' && !(o.s && o.r && o.r[0]) && o.w > 480 && o.h <= 84 && cellsOf(e).length >= 3 && cellsOf(e).filter(chipish).length < 3); };
  const chipish = q => { const c = nd(q); if (c.k !== 'F') return false; if (c.s && c.r && c.r[0] >= 12 && c.h >= 28) return true; const z = inFlow(q); return !(c.f && c.f.length) && z.length > 0 && z.length < 4 && chipish(z[0]); };
  const gather = e => {
    if (isRow(e)) return [e];
    const o = nd(e);
    if (o.k !== 'F' || !o.l || o.l[0] !== 'V' || o.s || o.w < 480 || o.l[4] > 8) return null;
    const out = [];
    for (const k of inFlow(e)) { if (lineOf(nd(k)) || nd(k).h < 1) continue; const r = gather(k); if (!r) return null; out.push(...r); }
    return out.length ? out : null;
  };
  const cellsOf = e => inFlow(e).filter(k => !lineOf(nd(k)));
  const plainRow = e => cellsOf(e).every(k => { const c = nd(k), z = c.k === 'F' && !c.i && !(c.f && c.f.length) ? inFlow(k) : []; return c.k === 'T' || hollow(k) || (z.length === 1 && nd(z[0]).k === 'T'); }) && !nd(e).i;

  const bare = e => { const o = nd(e); return need(e) - (o.k === 'F' && o.l ? o.l[2] + o.l[4] : 0); };
  function table(rows, W, head) {
    const n = Math.max(...rows.map(r => cellsOf(r).length)), same = rows.length > 1 && rows.every(r => cellsOf(r).length === n);
    if (same && n >= 3) {
      const col = [...Array(n)].map((_, j) => Math.max(...rows.map(r => Math.max(bare(cellsOf(r)[j]), 12)))), gap = 8;
      const sum = col.reduce((a, b) => a + b, 0) + gap * (n - 1), pad = r => Math.min(nd(r).l[4], 8) + Math.min(nd(r).l[2], 8);
      if (sum + Math.max(...rows.map(pad)) <= W) {
        const big = col.indexOf(Math.max(...col.slice(0, 2)));
        for (const r of rows) {
          css(r, { width: 'auto', 'align-self': 'stretch', 'padding-left': px(Math.min(nd(r).l[4], 8)), 'padding-right': px(Math.min(nd(r).l[2], 8)), gap: px(gap), 'justify-content': 'flex-start' });
          cellsOf(r).forEach((k, j) => css(k, { flex: j === big ? `1 1 ${px(col[j])}` : `0 0 ${px(col[j])}`, width: 'auto', 'min-width': '0', 'padding-left': '0', 'padding-right': '0' }));
        }
        return;
      }
    }
    for (const r of rows) for (const q of nodes(r)) { const c = nd(q); if (c.ab && c.y >= 24 && c.h > 60 && c.w > 100 && c.w < 340) menuAt(r, q, nd(r), c); }
    const title = head ? cellsOf(head).map(k => k.textContent.trim()) : [];
    for (const r of rows) {
      if (r === head) { css(r, { display: 'none' }); continue; }
      const o = nd(r), k = cellsOf(r), names = k.map((_, j) => title[j - k.length + title.length]), lead = Math.max(0, k.findIndex(wordy)), before = k.slice(0, lead), off = before.reduce((a, q) => a + nd(q).w + 8, 0);
      const shut = nodes(r).find(q => nd(q).ab && nd(q).i && nd(q).w <= 44 && nd(q).x > o.w / 2);
      const pl = Math.min(o.l[4], 12), pr = Math.min(o.l[2], 12);
      css(r, { width: 'auto', 'align-self': 'stretch', height: 'auto', 'min-height': '56px', 'flex-wrap': 'wrap', 'align-items': 'center', 'align-content': 'center', 'justify-content': 'flex-start', gap: '6px 12px', padding: `12px ${px(pr)} 12px ${px(pl)}` });
      for (const q of inFlow(r)) if (lineOf(nd(q)) || (hollow(q) && wordy(r) && nd(q).w > 20)) css(q, { display: 'none' });
      before.forEach(q => css(q, { 'margin-right': '-4px' }));
      const nameW = W - pl - pr - off - 2 - before.length * 4 - (shut ? 40 : 0);
      css(k[lead], { flex: `1 1 ${px(nameW)}`, width: 'auto', 'min-width': '0', 'max-width': px(nameW) });
      flow(k[lead], nameW);
      let first = true;
      let rest = k.slice(lead + 1).filter(q => q.style.display !== 'none');
      const lone = names[lead] && /^[0-9A-Z]$/.test((k[lead].classList.contains('tx') ? k[lead] : k[lead].querySelector('.tx')).textContent.trim());
      if (lone) { k[lead].dataset.lab = names[lead]; k[lead].classList.add('lab'); }
      /* 합계처럼 마지막에 오는 수는 이름과 같은 줄 오른쪽에 */
      const sum = [...rest].reverse().find(wordy);
      if (rest.length >= 4 && sum && /^[\d.,/ ]+[^\d\s]{0,3}$/.test(sum.textContent.trim()) && need(k[lead]) + need(sum) + 16 <= nameW) {
        css(k[lead], { flex: `1 1 ${px(nameW - need(sum) - 24)}`, 'max-width': 'none' });
        css(sum, { width: 'auto', flex: 'none', order: '1' });
        rest = rest.filter(q => q !== sum); rest.forEach(q => css(q, { order: '2' }));
      }
      rest.forEach((q, j) => {
        const c = nd(q), t = q.textContent.trim(), lab = names[k.indexOf(q)];
        css(q, { flex: '0 1 auto', width: c.k === 'T' || c.l ? 'auto' : px(c.w), 'min-width': '0' });
        if (need(q) > W - 24) css(q, { height: 'auto' });
        if (first && off) css(q, { 'margin-left': px(off) });
        first = false;
        if (lab && /^[\d.,/ ]+[^\d\s]{0,3}$/.test(t)) { q.dataset.lab = lab; q.classList.add('lab'); }
        if (j && j === rest.length - 1 && (q.querySelector('.hit') || q.classList.contains('hit') || (c.k !== 'T' && q.querySelector('svg')))) css(q, { 'margin-left': 'auto' });
        flow(q, Math.min(need(q), W - 24));
      });
    }
  }

  function menuAt(e, k, o, c) {
    let x = o.l[4], cell = null, d = 1e9;
    for (const q of inFlow(e)) { if (Math.abs(x - c.x) < d) { d = Math.abs(x - c.x); cell = q; } x += nd(q).w + (o.l[6] === 3 ? 0 : Math.max(o.l[5], 0)); }
    after.push(() => {
      if (!k.offsetWidth) return;
      const at = o.w > 400 && cell;
      css(k, { left: '0', right: 'auto', width: px(c.w), top: at ? px(cell.offsetTop + cell.offsetHeight + 6) : px(e.offsetHeight + 6), 'z-index': '6' });
      const f = e.getBoundingClientRect(), s = f.width / e.offsetWidth || 1, want = f.left / s + (at ? cell.offsetLeft : c.x < -20 ? e.offsetWidth - c.w : 0), room = document.documentElement.clientWidth / s;
      css(k, { left: px(Math.max(12, Math.min(want, room - 12 - c.w)) - f.left / s) });
    });
  }

  const hasMap = e => !!e.querySelector('.map') || e.classList.contains('map');
  const cardish = e => { const o = nd(e); if (o.k === 'F' && o.w >= 200 && o.h >= 72 && o.s && o.f && o.f.length && o.r && o.r[0]) return true; return o.w >= 200 && o.h >= 88 && (o.k === 'F') && !o.g; };

  /* 학기 보드: 한 학기씩 옆으로 넘기고, 위에서 학기를 바로 고른다 */
  function terms(e, W) {
    const strip = nd(e).of === 'H' ? nodes(e)[0] : e, cols = inFlow(strip).filter(k => wordy(k)), w = W - 24;
    css(e, { width: `calc(100% + 32px)`, 'margin-left': '-16px', 'align-self': 'auto', flex: 'none', height: 'auto', 'scroll-snap-type': 'x mandatory', 'scroll-padding-left': '16px', 'overflow-y': 'hidden' });
    css(strip, { left: '0', padding: '0 16px', gap: '12px', 'align-items': 'flex-start', ...(strip === e ? { 'overflow-x': 'auto', 'justify-content': 'flex-start', 'scrollbar-width': 'none' } : { width: 'max-content' }) });
    for (const c of cols) {
      flow(c, w);
      css(c, { width: px(w), 'padding-top': '0', 'scroll-snap-align': 'start', flex: 'none' });
      for (const q of nodes(c)) if (nd(q).ab && nd(q).w <= 44 && !nd(q).i && !wordy(q)) css(q, { display: 'none' });
    }
    const title = c => { const t = [...c.querySelectorAll('.tx')].find(q => /\S/.test(q.textContent)); return t ? t.textContent.trim() : ''; };
    const bar = el('terms'), tab = cols.map(c => { const b = btn('', plain(title(c)), () => e.scrollTo({ left: c.offsetLeft - 16, behavior: 'smooth' })); bar.append(b); return b; });
    bar.setAttribute('role', 'tablist');
    let on = -1;
    const sync = () => {
      const x = e.scrollLeft + 24, j = Math.max(0, cols.findLastIndex(c => c.offsetLeft - 16 <= x));
      if (j === on) return;
      on = j;
      tab.forEach((b, i) => { b.classList.toggle('on', i === j); b.setAttribute('aria-selected', i === j); });
      const b = tab[j]; if (b) bar.scrollTo({ left: b.offsetLeft - (bar.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
      e._at = title(cols[j]);
      e.style.height = cols[j].offsetHeight + 'px';
    };
    let t = 0;
    e.onscroll = () => { clearTimeout(t); t = setTimeout(sync, 60); };
    for (let q = e.parentNode; q && q._r && !isShell(nd(q)); q = q.parentNode) css(q, { overflow: 'visible' });
    e.before(bar); extra.push(bar);
    after.push(() => { const s = nd(strip).ab ? -nd(strip).x : 0;
      let x = nd(strip).l[4];
      const at = cols.map(c => { const v = x; x += nd(c).w + nd(strip).l[5]; return v; });
      const k = cols.find(c => title(c) === (aim || keepAt.get(e._r.path))) || (s > 40 ? cols[at.findIndex(v => v >= s - 48)] : cols.find(c => c.textContent.includes('이번 학기'))) || cols[0]; if (k) e.scrollLeft = k.offsetLeft - 16; sync(); });
  }

  let extra = [], after = [];
  const keepAt = new Map();
  let aim = null;

  /* 상자 하나: 바깥 폭 W 안에 자식을 놓는다 */
  function flow(e, W) {
    const o = nd(e);
    if (o.k === 'T') { if (textW(e, o) > W) wrapT(e, W); return; }
    if (e.classList.contains('map')) return mapBox(e, W);
    if (!o.c) return;
    /* 겹쳐 놓은 것들: 부모를 덮는 판은 같이 줄고, 옆에 붙은 것은 오른쪽 끝에 */
    for (const k of nodes(e)) {
      const c = nd(k);
      if (c.w >= 1600 && c.h >= 1600) { css(k, { position: 'fixed', left: '-10px', top: '-10px', right: '-10px', bottom: '-10px', width: 'auto', height: 'auto' }); continue; }
      /* 칩 아래로 열리는 목록: 폭은 그대로, 누른 칸 아래에 맞추고 화면 밖으로 나가지 않게 */
      if (c.ab && o.l && c.y >= o.h * .6 && c.h > 60 && c.w > 100 && c.w < 340 && o.h <= 80) { menuAt(e, k, o, c); continue; }
      if (!c.ab || !o.l || Math.abs(o.w - W) <= 1) continue;
      if (Math.abs(c.x) < 12 && c.x + c.w >= o.w - 2) { css(k, { left: px(c.x), right: px(c.w >= o.w ? Math.min(0, Math.max(o.w - c.x - c.w, c.x)) : o.w - c.x - c.w), width: 'auto' }); if (c.y <= 1 && Math.abs(c.h - o.h) < 3) css(k, { top: '0', bottom: '0', height: 'auto' }); }
      else if (c.x + c.w > W && o.w > W) { css(k, { left: 'auto', right: px(Math.min(Math.max(o.w - c.x - c.w, 0), 8)) }); if (c.y > o.h - 16 && c.h > 40) css(k, { top: 'calc(100% - 4px)' }); }
    }
    if (o.of === 'H' && o.w > 500 && nodes(e).length === 1 && nd(nodes(e)[0]).w > W * 2) return terms(e, W);
    if (!o.l) {
      const far = nodes(e).filter(k => nd(k).x + nd(k).w > W + 1);
      if (o.w > W + 1 && far.length && far.every(k => nd(k).w > W || o.w - nd(k).x - nd(k).w < 4)) {
        for (const k of far) { const c = nd(k), z = W / c.w; if (/^(ST|SC)/.test(c.cn || '')) continue; css(k, c.w > W ? { zoom: String(z), left: '0', top: px(c.y / z) } : { left: 'auto', width: 'max-content', right: px(Math.max(0, o.w - c.x - c.w)) }); }
        return;
      }
      const hold = nodes(e).filter(k => nd(k).x + nd(k).w > W + 1);
      if (o.w > W + 1 && hold.length && !/ST|SC/.test(((nd(hold[0]).cn || 'MIMI').slice(0, 2)))) {
        const k = W / o.w;
        css(e, { width: px(o.w), zoom: String(Math.max(k, .72)), flex: 'none' });
        if (k < .72 && e.parentNode._r) css(e.parentNode, { 'overflow-x': 'auto' });
      }
      for (const k of nodes(e)) if (nd(k).cn && /^(ST|SC)/.test(nd(k).cn) && nd(k).w > W) flow(k, W);
      return;
    }
    const cap = o.w > 480 ? 16 : 20, pl = Math.min(o.l[4], cap), pr = Math.min(o.l[2], cap), I = W - pl - pr;
    if (pl !== o.l[4]) css(e, { 'padding-left': px(pl) });
    if (pr !== o.l[2]) css(e, { 'padding-right': px(pr) });
    if (o.of) css(e, { overflow: 'visible' });
    if (inFlow(e).length && (o.of === 'V' || (o.z && o.z[1] === 0 && o.h > 48) || o.maxHeight)) css(e, { height: 'auto', 'max-height': 'none', 'min-height': o.h <= 100 ? px(o.h) : '0' });
    if (parseFloat(e.style.minHeight) > 200) css(e, { 'min-height': '0' });
    /* 비었거나 끊겼을 때의 안내는 가운데에 숨 쉴 자리를 두고 */
    if (o.l[0] === 'V' && o.l[6] === 1 && o.l[7] === 1 && o.w > 480 && o.h > 200) css(e, { 'min-height': o.h > 440 ? '400px' : '200px' });
    const kids = inFlow(e);
    /* 이름만 줄지어 있는 표: 두 칸으로 빈칸 없이 */
    if (o.l[0] === 'V' && o.w > 480) {
      const leaf = [], mid = [];
      const dig = q => { const c = nd(q); if (c.k === 'T') return leaf.push(q); if (c.k !== 'F' || c.i || c.s || (c.f && c.f.length) || !c.l || c.l[0] !== 'H') return leaf.push(null); if (!inFlow(q).length) return leaf.push(q); mid.push(q); inFlow(q).forEach(dig); };
      kids.forEach(dig);
      if (mid.length && leaf.length > 1 && leaf.every(q => q && nd(q).w >= 150) && leaf.filter(q => Math.abs(nd(q).w - nd(leaf[0]).w) < 12).length >= leaf.length - 1) {
        const w = (I - 16) / 2;
        css(e, { display: 'grid', 'grid-template-columns': 'minmax(0,1fr) minmax(0,1fr)', gap: '12px 16px', height: 'auto' });
        mid.forEach(q => css(q, { display: 'contents' }));
        leaf.forEach(q => { if (!wordy(q)) return css(q, { display: 'none' }); const two = need(q) > w; css(q, { width: 'auto', 'min-width': '0', ...(two ? { 'grid-column': '1 / -1' } : {}) }); flow(q, two ? I : w); });
        return;
      }
    }
    if (o.l[0] === 'V') {
      const set = new Set(), list = [];
      if (o.w > 480) for (const k of kids) { const r = gather(k); if (r) { set.add(k); list.push(...r); for (const q of [k, ...k.querySelectorAll('.n')]) if (q._r && !nd(q).ab && r.some(z => z !== q && q.contains(z))) css(q, { width: 'auto', 'align-self': 'stretch', height: 'auto' }); } }
      const by = new Map();
      /* 묶음 제목 줄: 이름 옆에 개수, 오른쪽 끝에 접기 */
      const short = r => { const c = cellsOf(r).filter(wordy); if (!nd(r).i || c.length < 2 || c.length > 3 || !/^\d+\S{1,2}$/.test(c[1].textContent.trim()) || need(r) > I) return false;
        css(r, { width: 'auto', 'align-self': 'stretch', gap: '8px', 'justify-content': 'flex-start' }); cellsOf(r).forEach(q => css(q, wordy(q) ? { width: 'auto', flex: 'none' } : { display: 'none' })); if (c[2]) css(c[2], { 'margin-left': 'auto' }); return true; };
      for (const r of list) {
        if (short(r)) continue;
        if (rowKind(r)) { css(r, { width: 'auto', 'align-self': 'stretch' }); across(r, I); continue; }
        const n = cellsOf(r).length;
        by.has(n) ? by.get(n).push(r) : by.set(n, [r]);
      }
      const one = r => { css(r, { width: 'auto', 'align-self': 'stretch' }); across(r, I); };
      const tint = r => { const t = r && r.querySelector('.tx'), p = t && nd(t).t[0] && nd(t).t[0][3]; return p ? p[p.length - 1][1] : ''; };
      const headOfTable = g => g.length > 1 && plainRow(g[0]) && !g[0].classList.contains('hit') && !g[0].querySelector('.hit') && tint(g[0]) !== tint(g[1]) ? g[0] : null;
      /* 칸 수가 다른 제목 줄은 아래 줄들의 이름표로만 쓰고 감춘다 */
      const lone = list.length > 1 && plainRow(list[0]) && by.get(cellsOf(list[0]).length) && by.get(cellsOf(list[0]).length)[0] === list[0] && !list[0].querySelector('.hit') && tint(list[0]) !== tint(list[1]) && (by.get(cellsOf(list[0]).length).length === 1) ? list[0] : null;
      if (lone) { css(lone, { display: 'none' }); by.delete(cellsOf(lone).length); }
      for (const [n, g] of by) if (n === 3 && g.every(r => need(r) - nd(r).l[2] - nd(r).l[4] <= I - 8)) g.forEach(one);
        else if (g.length > 1 || n > 3) table(g, I, headOfTable(g) || lone); else one(g[0]);
      /* 꼬리표와 이름이 짝인 줄: 하나라도 넘치면 모두 꼬리표를 위로 */
      const duo = kids.filter(k => { const c = nd(k); return !set.has(k) && c.l && c.l[0] === 'H' && c.h <= 40 && cellsOf(k).length === 2 && nd(cellsOf(k)[1]).k === 'T' && nd(cellsOf(k)[0]).k === 'F' && wordy(k); });
      if (duo.length > 1 && o.w > I + 60 && duo.some(k => need(k) > I)) for (const k of duo) { set.add(k); css(k, { width: 'auto', 'align-self': 'stretch', 'flex-direction': 'column', 'align-items': 'flex-start', height: 'auto', gap: '4px', padding: '8px 0' }); css(cellsOf(k)[1], { width: 'auto', flex: 'none', 'align-self': 'stretch' }); flow(cellsOf(k)[1], I); }
      for (const k of kids) {
        if (set.has(k)) continue;
        const c = nd(k), n = need(k), full = c.w >= (o.w - o.l[2] - o.l[4]) * .6 || n > I;
        const f = (c.z || [0])[0] === 2;
        if ((c.z || [0, 0])[1] === 2 && c.h <= 100) css(k, { 'min-height': px(c.h) });
        if (c.k === 'T') { if (textW(k, c) > I) wrapT(k, I); else if (!f && c.w > I) css(k, { width: 'auto' }); continue; }
        if (c.k !== 'F' || !c.l) { if (c.w > I && !f) css(k, { 'max-width': '100%' }); flow(k, I); continue; }
        if (f || full) { if (!f) css(k, { width: 'auto', 'align-self': 'stretch', 'max-width': 'none' }); flow(k, I); }
        else flow(k, Math.min(I, (c.z || [0])[0] === 1 ? n : c.w));
      }
      return;
    }
    across(e, I);
  }

  const evenT = k => k.length >= 2 && k.every(q => nd(q).k === 'T' && Math.abs(nd(q).w - nd(k[0]).w) < 12 && nd(q).w >= 120);
  const seven = k => k.length === 7 && k.every(q => Math.abs(nd(q).w - nd(k[0]).w) < nd(k[0]).w * .1 + 2);
  const rowKind = e => { const k = cellsOf(e); return seven(k) || evenT(k) || pairOf(k) || k.some(cardish) || statsOf(k) || isTabs(e) || !plainish(e); };
  const tagish = q => { const c = nd(q); return !!(c.f && c.f.length && c.h <= 32); };
  const plainish = e => nd(e).l[6] !== 3 || cellsOf(e).length > 3;
  const pairOf = k => (k.length === 3 || (k.length === 2 && nd(k[1]).w > 440 && nd(k[1]).w < 520)) && nd(k[1]).w > 280 && (!k[2] || Math.abs(nd(k[1]).w - nd(k[2]).w) < 60) && nd(k[0]).w < 200;
  const statsOf = k => k.length >= 3 && k.length <= 6 && k.every(q => { const c = nd(q); return c.k === 'F' && c.l && !(c.f && c.f.length) && c.l[0] === 'V' && c.w >= 110 && c.h >= 28 && c.h <= 130 && q.querySelectorAll('.tx').length >= 2 && !q.querySelector('.hit'); });
  const isTabs = e => { const k = cellsOf(e); if (nd(e).f && nd(e).f.length && nd(e).r && nd(e).r[0] && nd(e).h <= 52 && k.length >= 2 && k.every(q => nd(q).l && nd(q).l[0] === 'H' && nd(q).h >= 28 && Math.abs(nd(q).h - nd(k[0]).h) < 1)) return true;
    if (k.length >= 4 && k.filter(q => q.classList.contains('hit')).length >= k.length - 1 && k.every(q => nd(q).l && nd(q).h >= 28 && Math.abs(nd(q).h - nd(k[0]).h) < 3 && !(nd(q).s && nd(q).r && nd(q).r[0]) && inFlow(q).filter(z => nd(z).k === 'T').length === 1 && !(nd(q).f && nd(q).f.length))) return true; return k.length >= 2 && k.every(q => nd(q).l && nd(q).l[0] === 'H' && nd(q).l[6] === 1 && Math.abs(nd(q).h - nd(k[0]).h) < 1 && nd(q).h >= 28 && nd(q).h <= 48) && (nd(e).l[5] <= 4); };

  /* 가로로 놓은 줄 */
  function across(e, I) {
    const o = nd(e), all = inFlow(e), k = cellsOf(e), gap = o.l[6] === 3 ? 8 : Math.max(o.l[5], 0);
    if (!k.length) return;
    const wide = o.w > I + 1;
    /* 세로로 쓴 옆 손잡이는 눕혀서 위에 */
    if (statsOf(k) && wide) {
      css(e, { display: 'grid', 'grid-template-columns': '1fr 1fr', gap: '20px 16px', 'padding-top': px(Math.min(o.l[1], 20)), 'padding-bottom': px(Math.min(o.l[3], 20)), height: 'auto' });
      all.filter(q => !k.includes(q)).forEach(q => css(q, { display: 'none' }));
      k.forEach((q, j) => { const two = k.length % 2 && !j; css(q, { width: 'auto', 'min-width': '0', height: 'auto', 'align-self': 'start', 'padding-left': '0', 'padding-right': '0' }); if (two) css(q, { 'grid-column': '1 / -1' }); flow(q, (two ? I : (I - 16) / 2) + Math.min(nd(q).l[4], 20) + Math.min(nd(q).l[2], 20)); css(q, { 'padding-left': '0', 'padding-right': '0' }); for (const z of q.children) if (z.className === 'st') css(z, { display: 'none' }); });
      return;
    }
    if (pairOf(k) && wide) {
      const tight = k.slice(1).some(q => inFlow(q).some(r => need(r) > (I - 16) / 2));
      css(e, { display: 'grid', 'grid-template-columns': tight ? 'minmax(0,1fr)' : '1fr 1fr', gap: '10px 16px', height: 'auto', 'align-items': 'start' });
      if (hollow(k[0])) css(k[0], { display: 'none' }); else css(k[0], { 'grid-column': '1 / -1', width: 'auto' });
      k.slice(1).forEach(q => { css(q, { width: 'auto', 'min-width': '0' }); flow(q, tight ? I : (I - 16) / 2); });
      return;
    }
    if (wide && k.length >= 4 && k.every(q => nd(q).h >= 120 && nd(q).w <= 300) && k.some(q => q.querySelector('img'))) return slideRow(e, k, I, 168);
    if (seven(k) && wide && o.wr === undefined) return week(e, k, I);
    if (wide && evenT(k)) return halves(e, k, I);
    if (o.wr !== undefined && k.length > 1 && nd(k[0]).h < 72 && nd(k[0]).w > I * .45 && k.every(q => Math.abs(nd(q).w - nd(k[0]).w) < 12)) return halves(e, k, I, 8);
    if (wide && k.length >= 2 && k.every(q => { const c = nd(q); return c.k === 'F' && c.w >= 200 && c.w <= 320 && c.h > 480 && /학기/.test(q.textContent.slice(0, 40)); })) return terms(e, I);
    const cards = k.filter(cardish);
    if (wide && cards.length >= (k.length > 1 ? 1 : 2)) {
      if (0 && k.every(q => nd(q).w <= 300)) return slideRow(e, k, I, 168);
      const w0 = nd(cards[0]).w, even = cards.length === k.length && k.length >= 4 && k.every(q => Math.abs(nd(q).w - w0) < w0 * .08) && w0 <= 300;
      if (even) return halves(e, k, I);
      css(e, { 'flex-direction': 'column', 'align-items': 'stretch', gap: px(Math.max(Math.min(gap, 16), 12)), height: 'auto' });
      for (const q of all) {
        const c = nd(q);
        if (lineOf(c) || hollow(q)) { css(q, { display: 'none' }); continue; }
        css(q, { width: 'auto', flex: 'none', 'align-self': 'stretch', height: c.k === 'F' && c.l && c.h > 60 ? 'auto' : px(c.h) });
        if (hasMap(q)) css(q, { order: '-1' });
        if (c.w <= 60 && c.h >= 100 && wordy(q)) { css(q, { 'flex-direction': 'row', 'justify-content': 'center', height: '44px', padding: '0 16px', gap: '8px', order: '-1' }); q.querySelectorAll('.tx').forEach(t => { if (/\n/.test(t.textContent)) { t.textContent = t.textContent.replace(/\n/g, '').replace('추가', ' 추가'); css(t, { height: 'auto', 'white-space': 'pre' }); } }); continue; }
        const b = c.sw; if (c.s && b && !b[0] && !b[2]) for (const z of q.children) if (z.className === 'st') css(z, { display: 'none' });
        if (c.l && c.l[0] === 'H') for (const z of inFlow(q)) if (lineOf(nd(z)) && nd(z).w <= 1.5) { css(z, { display: 'none' }); css(q, { 'padding-right': '0' }); inFlow(q).filter(y => y !== z).forEach(y => css(y, { width: 'auto', flex: '1 1 0', 'min-width': '0' })); }
        q._col = e;
        flow(q, I);
      }
      return;
    }
    /* 층, 주차처럼 짧은 이름표가 앞에 오는 줄: 이름표 폭은 그대로, 내용만 줄을 바꾼다 */
    if (k.length === 2 && nd(k[0]).k === 'T' && nd(k[1]).k === 'T' && nd(k[0]).z && nd(k[0]).z[0] === 0 && nd(k[0]).w <= 48 && nd(k[1]).z && nd(k[1]).z[0] === 2) {
      css(e, { height: 'auto', 'min-height': px(o.h), 'padding-top': '4px', 'padding-bottom': '4px', 'align-items': 'baseline', 'flex-wrap': 'nowrap' }); css(k[0], { flex: 'none', width: px(nd(k[0]).w) }); css(k[1], { flex: '1 1 0', 'min-width': '0', width: 'auto' }); return;
    }
    const n = k.map(need), sum = n.reduce((a, b) => a + b, 0) + gap * (k.length - 1);
    if (sum <= I) {
      for (let j = 0; j < k.length; j++) {
        const q = k[j], c = nd(q), z = (c.z || [0])[0];
        if (wide && c.k !== 'T' && c.l && z === 0) css(q, { width: 'auto', flex: isTabs(e) ? `1 1 ${px(n[j])}` : `0 1 ${px(Math.max(n[j], Math.min(c.w, n[j] + (I - sum) / k.length)))}`, 'min-width': px(n[j]) });
        else if (wide && c.k === 'T' && z === 0) { const keep = c.w <= 96 && sum - n[j] + c.w <= I; css(q, { width: keep ? px(c.w) : 'auto', 'min-width': px(n[j]) }); }
        else if (wide && c.k === 'F' && z === 2 && k.filter(r => (nd(r).z || [0])[0] === 2).length > 1) css(q, { flex: `1 1 ${px(n[j])}`, 'min-width': px(n[j]) });
        flow(q, z === 2 ? Math.max(n[j], I - (sum - n[j])) : Math.max(n[j], 0));
      }
      return;
    }
    if (isTabs(e)) {
      css(e, { 'overflow-x': 'auto', 'overflow-y': 'hidden', 'max-width': '100%', 'justify-content': 'flex-start' });
      k.forEach((q, j) => { css(q, { width: 'auto', flex: 'none', 'min-width': px(n[j]) }); });
      after.push(() => { const s = k.find(q => q.querySelector && nd(q).f && nd(q).f.length && !hollow(q)); if (s) e.scrollLeft = s.offsetLeft - 24; });
      return;
    }
    const w0 = nd(k[0]).w;
    /* 같은 폭의 알약 줄: 나란히 고르게 줄인다 */
    if (k.length >= 3 && k.length <= 5 && w0 <= 120 && k.every(q => chipish(q) && Math.abs(nd(q).w - w0) < 4) && I / k.length > 64) { k.forEach(q => css(q, { width: 'auto', flex: '1 1 0', 'min-width': '0' })); return; }
    if (k.length >= 4 && wide && w0 >= 100 && w0 <= 300 && nd(k[0]).h >= 72 && k.every(q => Math.abs(nd(q).w - w0) < w0 * .08)) return halves(e, k, I);
    /* 두 덩어리에 글이 길면 한쪽만 줄바꿈, 나머지는 다음 줄로 */
    const fixed = k.filter(q => nd(q).k !== 'T' && !nd(q).c).reduce((a, q) => a + nd(q).w + gap, 0);
    const text = k.filter(q => nd(q).k === 'T' || (nd(q).c && nd(q).l)), last = text[text.length - 1];
    if (text.length === 1) { css(text[0], { flex: '1 1 0', 'min-width': '0', width: 'auto' }); if (nd(e).z && nd(e).z[1] === 0) css(e, { height: 'auto', 'min-height': px(o.h) }); return flow(text[0], I - fixed); }
    /* 이름과 값 줄이 두 묶음으로 나란한데 폭이 모자라면 한 묶음으로 이어 붙인다 */
    if (k.length === 2 && k.every(q => nd(q).k === 'F' && nd(q).l && nd(q).l[0] === 'V' && inFlow(q).length > 1 && inFlow(q).every(z => nd(z).k === 'F' && nd(z).l && nd(z).l[0] === 'H' && inFlow(z).length === 2 && inFlow(z).every(y => nd(y).k === 'T')))) {
      css(e, { 'flex-direction': 'column', 'align-items': 'stretch', height: 'auto', gap: px(nd(k[0]).l[5]) }); k.forEach(q => { css(q, { width: '100%', flex: 'none' }); flow(q, I); }); return;
    }
    if (k.length === 2 && k.every(q => nd(q).k === 'F' && nd(q).l) && sum > I && (n.every(v => v > I * .5) || Math.max(...n) > I * .7) && !k.some(q => nd(q).i || nd(q).s)) {
      css(e, { 'flex-direction': 'column', 'align-items': 'stretch', height: 'auto', gap: px(!o.s ? 12 : o.r && o.r[0] ? 28 : 8) });
      for (const q of all) if (lineOf(nd(q))) css(q, { display: 'none' });
      k.forEach(q => { css(q, { width: 'auto', flex: 'none', 'align-self': tagish(q) ? 'flex-start' : 'stretch' }); flow(q, I); });
      return;
    }
    if (text.length === 2 && (need(text[0]) > I || (o.i && nd(last).k === 'T')) && !k.some(q => nd(q).i) && need(last) < I * .45) { const w = I - fixed - need(last) - gap; css(e, { height: 'auto', 'min-height': px(o.h) }); css(text[0], { flex: '1 1 0', 'min-width': '0', width: 'auto' }); css(last, { flex: 'none' }); flow(text[0], w); return; }
    const soft = k.filter(q => nd(q).k === 'T' && nd(q).z && nd(q).z[0] === 2);
    if (soft.length === 1 && k.length > 2 && !chipish(k[k.length - 1]) && sum - need(soft[0]) < I * .55) { css(e, { height: 'auto', 'min-height': px(o.h) }); css(soft[0], { flex: '1 1 0', 'min-width': '0', width: 'auto' }); flow(soft[0], I - sum + need(soft[0])); return; }
    css(e, { 'flex-wrap': 'wrap', height: 'auto', 'min-height': px(o.h), gap: `8px ${px(Math.min(gap || 8, 12))}`, 'justify-content': 'flex-start' });
    if (o.s || (o.f && o.f.length)) css(e, { 'padding-top': '12px', 'padding-bottom': '12px' });
    for (const q of all) {
      const c = nd(q);
      if (lineOf(c) || hollow(q)) { css(q, { display: 'none' }); continue; }
      if ((c.z || [0])[0] === 2 && ((c.k !== 'T' && need(q) > I * .5) || q === k[0])) css(q, { flex: '1 1 100%' });
      else css(q, { flex: '0 1 auto' });
      if (c.k === 'T' || (c.z || [0])[0] === 0 && c.l && inFlow(q).length) css(q, { width: 'auto' });
      if (need(q) > I) css(q, { flex: '1 1 100%', 'max-width': '100%' });
      flow(q, Math.min(I, Math.max(need(q), 0)));
    }
  }
  /* 달력 한 주: 칸은 그대로 일곱, 일정은 이름만 */
  function week(e, k, I) {
    css(e, { height: 'auto', gap: '0', 'padding-left': '0', 'padding-right': '0' });
    for (const q of k) {
      const c = nd(q), w = I / 7;
      css(q, { flex: '1 1 0', width: 'auto', 'min-width': '0', ...(c.h > 100 ? { height: 'auto', 'min-height': '72px', padding: '6px 2px', overflow: 'hidden' } : {}) });
      if (c.h <= 100 || !c.l) continue;
      for (const r of q.querySelectorAll('.n')) {
        if (!r._r || nd(r).h > 24 || !nd(r).l || nd(r).l[0] !== 'H' || inFlow(r).length < 2) continue;
        const t = [...r.querySelectorAll('.tx')], bar = inFlow(r).find(z => !wordy(z));
        if (!t.length || !(t.length > 1 && /\d:\d\d/.test(t[t.length - 1].textContent))) continue;
        css(r, { gap: '3px', width: 'auto', 'align-self': 'stretch', padding: '0' });
        css(t[t.length - 1], { display: 'none' });
        if (bar) css(bar, { width: '2px' });
        for (let z = t[0]; z !== r; z = z.parentNode) css(z, { flex: '1 1 0', width: 'auto', 'min-width': '0' });
        css(t[0], { 'font-size': '11px', 'letter-spacing': '-.03em', 'white-space': 'nowrap', overflow: 'hidden', 'text-overflow': 'clip' });
      }
    }
  }
  function halves(e, k, I, gap = 12) {
    css(e, { display: 'grid', 'grid-template-columns': 'minmax(0,1fr) minmax(0,1fr)', gap: `${gap}px`, height: 'auto', 'align-items': 'stretch' });
    k.forEach(q => { css(q, { width: 'auto', 'min-width': '0' }); if (gap < 12 && nd(q).l) { css(q, { height: 'auto', 'min-height': '44px' }); flow(q, (I - gap) / 2 + 12); const r = nd(q).l[0] === 'V' && inFlow(q).length === 1 ? inFlow(q)[0] : q; css(q, { 'padding-left': '6px', 'padding-right': '4px' }); r.querySelectorAll('.tx').forEach(t => css(t, { 'letter-spacing': '-.03em' })); css(r, { gap: '4px', ...(r === q ? {} : { width: 'auto', 'align-self': 'stretch', 'min-height': '44px', 'padding-left': '0', 'padding-right': '0' }) }); } else flow(q, (I - gap) / 2); });
  }
  function slideRow(e, k, I, w) {
    css(e, { 'overflow-x': 'auto', 'overflow-y': 'hidden', 'justify-content': 'flex-start', gap: '8px' });
    k.forEach(q => css(q, { flex: `0 0 ${px(w)}`, width: px(w) }));
    after.push(() => { const s = k.find(q => nd(q).f && nd(q).f.length) || k[0]; e.scrollLeft = s.offsetLeft - (I - w) / 2; });
  }
  /* 지도: 건물 이름이 읽히는 크기로 두고 옆으로 밀어 본다 */
  function mapBox(e, W) {
    const o = nd(e), z = Math.max(.86, W / o.w), H = Math.min(o.h * z, 380);
    document.documentElement.style.setProperty('--mz', z);
    css(e, { overflow: 'auto', width: px(W / z), height: px(H / z), flex: 'none' });
    after.push(() => {
      const on = [...e.querySelectorAll('.n')].find(q => q._r && q.offsetWidth > 40 && q.offsetWidth < 160 && nd(q).f && nd(q).f.some(p => /^#2855e5/i.test(p[1])));
      let x = o.w * .62, y = o.h * .42;
      if (on) { x = y = 0; for (let q = on; q && q !== e; q = q.offsetParent) { x += q.offsetLeft; y += q.offsetTop; } x += on.offsetWidth / 2; y += 12; }
      e.scrollLeft = x - e.clientWidth / 2; e.scrollTop = y - e.clientHeight / 2;
    });
  }

  function reflow(e, W) {
    if (!e || !e._r) return;
    for (const q of [e, ...e.querySelectorAll('.n,.st')]) {
      q._col = null;
      if (q._at) keepAt.set(q._r.path, q._at);
      if (q._was !== undefined) { q.style.cssText = q._was; q._was = undefined; }
    }
    e.querySelectorAll('.dock').forEach(q => q.classList.remove('dock'));
    extra = extra.filter(q => { if (e.contains(q)) { q.remove(); return false; } return true; });
    after = [];
    e._w = W;
    const root = nd(e), sh = isShell(root) ? e : nodes(e).find(k => isShell(nd(k)));
    if (e.closest('#layer')) { css(e, { width: px(W), 'max-width': 'none' }); flow(e, W); }
    else if (sh) {
      const o = nd(sh), chat = inFlow(sh).some(k => isChats(nd(k)));
      css(sh, { padding: '0', 'flex-direction': 'column', 'align-items': 'stretch', 'min-height': 'var(--vh)' });
      for (const k of nodes(sh)) {
        const c = nd(k);
        if (c.ab) { if (c.w <= 44 && c.h <= 44) css(k, { display: 'none' }); continue; }
        if (isChats(c)) continue;
        css(k, { width: '100%', height: 'auto', 'min-height': chat ? 'var(--vh)' : '0', flex: 'none' });
        if (!chat && o.l[2] >= 40) { css(sh, { padding: '12px 16px 40px' }); css(k, { 'padding-top': '0', 'padding-bottom': '0' }); flow(k, W - 32); css(k, { 'padding-top': '0', 'padding-bottom': '0' }); }
        else { css(k, { 'padding-top': '12px', 'padding-bottom': '40px', 'row-gap': px(Math.min(c.l[5], 16)) }); flow(k, W); }
        /* 대화: 입력 칸은 늘 화면 맨 아래 */
        if (chat) {
          css(k, { padding: `${px(c.l[1] > 39 ? 12 : 24)} 16px 0`, 'min-height': 'var(--vh)' });
          const dock = nodes(k).find(z => nd(z).ab && nd(z).w > 480);
          const down = q => { q.classList.add('dock'); css(q, { position: 'sticky', left: '0', right: 'auto', top: 'auto', bottom: '0', width: '100%', 'margin-top': 'auto', padding: '16px 0 12px', 'z-index': '5' }); };
          for (const q of nodes(k)) {
            const d = nd(q);
            if (q === dock) { flow(q, W - 32); down(q); continue; }
            if (d.ab) continue;
            css(q, { width: '100%', height: 'auto', flex: dock ? 'none' : '1 0 auto' }); flow(q, W);
            css(q, { 'padding-left': '0', 'padding-right': '0', 'padding-bottom': '0' });
            const z = inFlow(q);
            if (!dock && z.length === 2 && d.l[5] > 100) { css(q, { gap: '24px', 'padding-top': '24px' }); down(z[1]); }
          }
        }
        for (const q of nodes(k)) if (nd(q).ab && nd(q).w <= 44 && nd(q).h <= 44) css(q, { display: 'none' });
      }
    }
    for (const t of e.querySelectorAll('.tx')) if (/^학기로 끌어 놓아 보세요/.test(t.textContent)) { const box = t._r && t.closest('.n') && t.parentNode.parentNode; if (box && [...box.querySelectorAll('.n')].some(q => q._r && (nd(q).i || []).some(k => I[k][0] === 'ON_DRAG'))) t.textContent = '누르면 3학년 1학기에 담겨요'; else css(t, { display: 'none' }); }
    /* 화면 맨 위 층에 떠 있는 목록: 그 목록을 연 단추 바로 아래로 */
    for (const k of [...nodes(e), ...(sh && sh !== e ? nodes(sh) : [])]) {
      const o = nd(k);
      /* "실행 취소" 알림은 화면 맨 아래에 붙는다 */
      if (o.ab && o.h <= 64 && o.w > 300 && o.w < 480 && /실행 취소/.test(k.textContent)) { css(k, { position: 'fixed', left: '0', right: '0', top: 'auto', bottom: 'calc(16px + env(safe-area-inset-bottom, 0px))', margin: '0 auto', width: px(Math.min(o.w, W - 32)), 'z-index': '30' }); continue; }
      const c = nd(k), up = k.parentNode; if (!c.ab || !c.vb || c.w < 100 || c.w > 340 || c.h < 60 || c.h > 500 || isShell(c)) continue;
      const from = [...e.querySelectorAll('.hit')].find(q => q._r && q.offsetWidth && !k.contains(q) && (nd(q).i || []).some(z => I[z][0] === 'ON_CLICK' && I[z][1].some(x => D.X[x][1] === c.vb || (D.X[x][0] === 'M' && V[c.vb] && D.X[x][1] === V[c.vb][0]))));
      if (from) after.push(() => { const a = from.getBoundingClientRect(), b = up.getBoundingClientRect(), z = b.width / up.offsetWidth || 1; css(k, { left: px(Math.max(12, Math.min((a.left - b.left) / z, up.offsetWidth - 12 - c.w))), right: 'auto', top: px((a.bottom - b.top) / z + 6), width: px(c.w), 'z-index': '12' }); });
    }
    /* 두 줄로 바뀐 줄은 내용 높이만큼만 */
    for (const k of e.querySelectorAll('.n')) if (k._was !== undefined && k.style.flexWrap === 'wrap' && parseFloat(k.style.minHeight) > 60) css(k, { 'min-height': '0' });
    /* 닫기, 돌아가기 같은 작은 단추는 찌그러지지 않게 */
    for (const k of e.querySelectorAll('.hit')) { if (!k._r) continue; const c = nd(k); if (!c.ab && c.k === 'F' && c.w >= 32 && c.w <= 44 && c.h >= 32 && c.h <= 44) { css(k, { 'flex-shrink': '0', 'min-width': px(c.w) }); if (k.previousElementSibling && k.previousElementSibling._r && getComputedStyle(k.parentNode).flexDirection === 'row') css(k.previousElementSibling, { 'min-width': '0' }); } }
    const run1 = after; after = [];
    run1.forEach(f => f());
    aim = null;
  }
  /* 로그인, 가입, 알, 섬: 세로로 든 휴대폰에서는 위에 그림을 크게 깔고 글과 버튼을 아래에 실제 크기로 놓는다.
     그림이 끝나는 곳은 그림 속 바다(알은 하늘) 색으로 이어 준다 */
  const SHADE = { ea2065c2: '#2a68ad', '75824828': '#3e4780', f8fdd0e8: '#525895', '26d3178e': '#4b5395', ce220041: '#8790d0' };
  function sea(e) {
    const W = MOB, vh = innerHeight / zoom, kids = nodes(e), scene = kids[0], img = nodes(scene)[0], pic = nd(img).f[0][1];
    const texts = kids.filter(q => nd(q).k === 'T'), form = kids.find(q => nd(q).w === 656), isle = kids.find(q => nd(q).w === 360 && nd(q).k === 'F'), egg = !!texts.length;
    const k = egg ? .66 : .44, cx = egg ? 716 : form ? 434 : 560, tone = SHADE[pic] || '#2f77b3';
    const fade = egg ? 'linear-gradient(transparent, #000 14%)' : form ? 'linear-gradient(rgba(0,0,0,.18) 9.5%, #000 17%, #000 78%, transparent)' : 'linear-gradient(rgba(0,0,0,.5), #000 14%, #000 80%, transparent 99%)';
    css(e, { width: px(W), height: 'auto', 'min-height': px(vh), margin: '0 auto', overflow: 'clip', display: 'flex', 'flex-direction': 'column', 'justify-content': 'flex-start', 'align-items': 'stretch', padding: '0', 'background-color': tone });
    const at = (q, x, y, s) => css(q, { position: 'absolute', left: px(x), right: 'auto', top: px(y), bottom: 'auto', margin: '0', transform: s ? `scale(${s})` : 'none', 'transform-origin': '0 0', 'z-index': '0' });
    const body = form ? nodes(form)[0] : isle, dx = Math.min(0, W / 2 - cx * k);
    let dy = egg ? vh - 900 * k : 0;
    if (body) {
      if (form) css(form, { width: '100%', height: 'auto', flex: 'none', 'margin-top': 'auto', 'z-index': '1', display: 'flex', 'flex-direction': 'column', padding: '0 24px 24px' });
      css(body, { position: 'relative', left: 'auto', right: 'auto', top: 'auto', bottom: 'auto', transform: 'none', width: form ? '100%' : 'auto', height: 'auto', margin: form ? '0' : 'auto 24px 0', gap: '20px', 'z-index': '1' });
      const big = [...body.querySelectorAll('.tx')].filter(q => nd(q).t[0][1] >= 36);
      big.forEach(q => css(q, { zoom: nd(q).t[0][1] > 40 ? '.72' : '.78' }));
      [...body.querySelectorAll('.tx')].filter(q => !big.includes(q) && nd(q).w > 240).forEach(q => css(q, { width: 'auto', 'white-space': 'pre-line', 'word-break': 'keep-all', height: 'auto' }));
      /* 학적처럼 줄이 많은 화면은 줄을 조금 낮추고 그림을 위로. 나머지는 부기 자리가 화면마다 같다 */
      const many = nodes(body).find(q => inFlow(q).filter(z => nd(z).h === 44).length > 4);
      if (many) { inFlow(many).forEach(z => css(z, { height: '36px' })); css(many, { height: 'auto' }); css(body, { gap: '16px' }); dy = -64; }
      css(form || e, { 'padding-top': px(form ? many ? 232 : 300 : 340) });
    }
    at(scene, dx, dy, k);
    css(scene, { '-webkit-mask-image': fade, 'mask-image': fade });
    for (const q of kids.slice(1)) {
      const o = nd(q);
      if (q === form || q === isle) continue;
      if (o.k === 'R') { if (egg && o.y === 0) { at(q, 0, 0); css(q, { width: '100%', height: '220px', 'z-index': '1' }); } else css(q, { display: 'none' }); }
      else if (o.w === 128 && o.h < 30) { at(q, (W - 112) / 2, 22, .875); css(q, { 'z-index': '2' }); }
      else if (o.w === 40) { at(q, 8, 12); css(q, { 'z-index': '3' }); }
      else if (o.w === 72) { at(q, W - 80, 12); css(q, { 'z-index': '3' }); }
      else if (o.k === 'T') { at(q, 0, 76); css(q, { width: '100%', 'text-align': 'center', zoom: '.78', top: px(76 / .78), 'z-index': '2' }); }
      else if (o.h === 2) { at(q, (W - 140) / 2, 124); css(q, { 'z-index': '2' }); }
      else if (o.w > 1000) { css(q, { position: 'relative', left: 'auto', right: 'auto', top: 'auto', bottom: 'auto', width: 'auto', margin: '20px 24px 12px', gap: '8px', flex: 'none', transform: 'none', 'z-index': '1' }); }
      else at(q, dx + o.x * k, dy + o.y * k, k);
    }
  }
  /* 손가락으로는 끌어 놓기 대신 누르면 바로 담긴다: 끄는 중 화면은 건너뛰고 놓은 뒤로 */
  function landed(id) {
    if (!PHONE || !SC[id] || !/끌어서 옮기는 중/.test(SC[id].n)) return id;
    const c = N[SC[id].r].c, q = (N[c[c.length - 1]].i || []).map(k => I[k]).find(k => k[0] === 'ON_CLICK'), a = q && q[1].map(k => D.X[k]).find(k => k[0] === 'N');
    if (!a) return id;
    aim = '3학년 1학기';
    return a[1];
  }
  /* 누른 자리 기억: 같은 화면 안이면 보던 곳을 지키고, 목록에서 고르면 바뀐 카드로 내려간다 */
  let last = null;
  const title20 = () => { const t = [...stage.querySelectorAll('.tx')].find(q => nd(q).t[0] && nd(q).t[0][1] >= 20 && q.offsetWidth); return t ? t.textContent : ''; };
  const isCard = q => { if (q._col) return true; const o = q._r && nd(q); return !!o && o.k === 'F' && !!o.s && !!o.f && !!o.r && !!o.r[0] && o.w >= 250 && o.h >= 72; };
  const cards = () => [...stage.querySelectorAll('.n')].filter(q => q._r && isCard(q) && q.offsetWidth).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
  function mark(q) {
    let col = q; while (col && col !== stage && !isCard(col)) col = col.parentNode;
    if (col === stage) col = null;
    const b = stage.querySelector('.terms'), board = b && b.nextSibling;
    return { path: q._r.path, top: q.getBoundingClientRect().top, y: window.scrollY, head: title20(), self: q === col, col: col && col._r.path, list: !!col && col.querySelectorAll('.hit').length >= 5, was: new Map(cards().map(k => [k._r.path, k.innerText])), at: board && board._at };
  }
  function settle(m, moved) {
    if (!m || (moved && title20() !== m.head)) return moved ? 0 : null;
    const q = P.get(m.path), on = q && q.offsetWidth, c = m.self ? on && q : m.list && cards().find(k => { const b = m.was.get(k._r.path), a = k.innerText; return a !== b && !((m.path + '.').startsWith(k._r.path + '.') && b && a.split('\n')[0] === b.split('\n')[0]); });
    if (c) { const t = c.getBoundingClientRect().top; if (moved || t < 56 || t > innerHeight * .55) return Math.max(0, t + window.scrollY - 64); return null; }
    return moved ? Math.max(0, on ? q.getBoundingClientRect().top + window.scrollY - m.top : m.y) : null;
  }
  /* 한 번에 여러 곳이 바뀌어도 다시 놓기는 화면마다 한 번 */
  let todo = new Set();
  function again(n) {
    const t = n.closest ? n : n.parentNode, pop = t && t.closest && t.closest('.pop'), r = pop ? pops.find(p => p.w === pop) : LINE1(cur) ? stage : null;
    if (!r) { if (SEA(cur) && !pop && !todo.has(sea)) { todo.add(sea); queueMicrotask(() => { todo.delete(sea); if (SEA(cur) && stage.firstChild) sea(stage.firstChild); }); } return; }
    if (!todo.size) queueMicrotask(() => { const l = [...todo]; todo = new Set(); for (const q of l) q === stage ? reflow(stage.firstChild, lineW()) : q.e.isConnected && reflow(q.e, q.width); });
    todo.add(r);
  }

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
    id = landed(id);
    const s = SC[id], m = last;
    if (!s) return;
    while (pops.length) shut(true);
    last = null; keepAt.clear();
    cs = {}; folds = new Set(); P = new Map(); hov = new Map(); entered = new Set(); wasHover.clear();
    cur = id;
    fit();
    const real = REAL(id), e = R(real && s.m !== undefined ? s.m : s.r, 's', null, null, { fx: s.fx, hero: s.hero, real });
    stage.replaceChildren(e);
    if (PHONE) { drawer(false); header(); }
    fit();
    place(e);
    if (wasSea = SEA(id)) sea(e);
    if (LINE1(id)) { if (m && !aim && title20() === m.head) aim = m.at; reflow(e, lineW()); }
    if (tr && tr[0] === 'DISSOLVE') e.animate([{ opacity: .4 }, { opacity: 1 }], { duration: Math.min(tr[1] * 1000, 300), easing: 'ease-out' });
    window.scrollTo(PHONE ? window.scrollX : 0, LINE1(id) ? settle(m, true) : 0);
  }
  function go(id, tr) {
    if (!SC[id]) return;
    id = landed(id);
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
    let q = chain(t).find(k => has(k, 'ON_CLICK'));
    const m = q && LINE1(cur) && !pops.length ? last = mark(q) : null, was = cur;
    if (!q && LINE1(cur)) { const d = chain(t).find(k => has(k, 'ON_DRAG')); if (d) { run(has(d, 'ON_DRAG')[1], d); return true; } }
    if (m) setTimeout(() => { if (last === m) last = null; if (cur !== was || pops.length) return; const y = settle(m, false); if (y !== null) window.scrollTo({ top: y, behavior: 'smooth' }); }, 60);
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
