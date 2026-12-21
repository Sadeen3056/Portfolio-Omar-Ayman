// Curved VHS shelf: vanilla DOM + one requestAnimationFrame loop + Web Animations API.
// Spines recede along a shallow arc, the centre tape turns 90° to show its cover, and
// clicking the cover grows a full-screen detail sheet out of it. No libraries.

import { coverInner, coverSvg, esc, spineSvg } from "./vhsArt";

export interface VhsTape {
  id: string;
  title: string;
  sub: string;
  kind: string;
  synopsis: string;
  credit: string;
  tools: string[];
  cta: { label: string; href: string; external?: boolean };
  motif: number;
  /** Title printed on the cover and spine artwork (kept in Latin script). */
  artTitle?: string;
}

export interface VhsConfig {
  tapes: VhsTape[];
  startIndex: number;
  brand: string;
  brandSub: string;
  topRight: string;
  footerLeft: string;
  footerLinks: { label: string; href: string }[];
  kanjiLeft: string;
  kanjiRight: string;
  labels?: { close: string; open: string; tools: string; prev: string; next: string };
}

const COPIES = 3;
const artOf = (t: VhsTape) => ({ ...t, title: t.artTitle ?? t.title });
const EASE = "cubic-bezier(.2,.8,.2,1)";
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => { const c = clamp(t, 0, 1); return c * c * (3 - 2 * c); };
const pad2 = (n: number) => String(n).padStart(2, "0");
let uid = 0;

export function mountVhs(host: HTMLElement, cfg: VhsConfig): () => void {
  const tapes = cfg.tapes;
  const L = cfg.labels ?? { close: "CLOSE", open: "OPEN", tools: "TOOLS", prev: "Previous", next: "Next" };
  const N = tapes.length;
  const M = N * COPIES;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const id = ++uid;
  const disposers: (() => void)[] = [];
  const on = (el: HTMLElement | Window | Document, ev: string, fn: (e: any) => void, opt?: AddEventListenerOptions) => {
    el.addEventListener(ev, fn, opt);
    disposers.push(() => el.removeEventListener(ev, fn, opt));
  };

  /* ------------------------------ markup ------------------------------ */
  const total = (N - 1) * 4;
  let ticks = "";
  for (let i = 0; i <= total; i++) {
    const major = i % 4 === 0;
    ticks += `<i class="vhs-tick${major ? " maj" : ""}" style="left:${(i / total) * 100}%"></i>`;
    if (major) {
      const k = i / 4;
      const tf = k === 0 ? "translateX(0)" : k === N - 1 ? "translateX(-100%)" : "translateX(-50%)";
      ticks += `<span class="vhs-tl-lbl" style="left:${(i / total) * 100}%;transform:${tf}">${pad2(k + 1)}</span>`;
    }
  }
  const links = cfg.footerLinks.map((l) => `<a class="vhs-lbl" href="${esc(l.href)}" target="_blank" rel="noreferrer">${esc(l.label)}</a>`).join('<span class="vhs-lbl">/</span>');
  const circles = [[150, 330, 0], [340, 600, 120], [250, 120, 220], [90, 760, 300], [400, 250, 360], [260, 860, 420], [230, 470, 180]];

  host.innerHTML = `
    <div class="vhs-grain" aria-hidden="true"></div>
    <div class="vhs-probe" aria-hidden="true"></div>
    <div class="vhs-top">
      <div class="vhs-topl"><span class="vhs-lbl">${esc(cfg.brand)}</span><i class="vhs-dash"></i><span class="vhs-lbl">${esc(cfg.brandSub)}</span></div>
      <div class="vhs-topr"><span class="vhs-lbl">${esc(cfg.topRight)}</span></div>
    </div>
    <div class="vhs-kanji vhs-kl" aria-hidden="true">${esc(cfg.kanjiLeft)}</div>
    <div class="vhs-kanji vhs-kr" aria-hidden="true">${esc(cfg.kanjiRight)}</div>
    <div class="vhs-floor" aria-hidden="true"></div>
    <div class="vhs-shelf"><div class="vhs-stage"></div></div>
    <div class="vhs-play" aria-hidden="true"><svg width="12" height="14" viewBox="0 0 12 14"><path d="M1 1l10 6-10 6z" fill="#38d9f5"/></svg></div>
    <div class="vhs-cap">
      <div class="vhs-mask vhs-m-t"></div>
      <div class="vhs-mask vhs-m-s"></div>
      <div class="vhs-mask vhs-m-r"></div>
      <div class="vhs-mask vhs-m-y"></div>
    </div>
    <button class="vhs-arrow vhs-al" type="button" aria-label="${esc(L.prev)}"><svg width="24" height="12" viewBox="0 0 25 12" fill="none" stroke="#38d9f5" stroke-width="1.2"><path d="M6 1L1 6l5 5M1 6h23"/></svg></button>
    <button class="vhs-arrow vhs-ar" type="button" aria-label="${esc(L.next)}"><svg width="24" height="12" viewBox="0 0 25 12" fill="none" stroke="#38d9f5" stroke-width="1.2"><path d="M19 1l5 5-5 5M24 6H1"/></svg></button>
    <div class="vhs-tl"><i class="vhs-tl-line"></i>${ticks}<i class="vhs-tl-dot"></i><div class="vhs-tl-hit"></div></div>
    <div class="vhs-foot"><span class="vhs-lbl">${esc(cfg.footerLeft)}</span><span class="vhs-footr">${links}</span></div>
    <div class="vhs-cursor" aria-hidden="true"><i class="vhs-ring"></i><i class="vhs-cdot"></i><span class="vhs-clab">${esc(L.open)}</span></div>
    <div class="vhs-detail" role="dialog" aria-modal="true" aria-label="Details" aria-hidden="true">
      <button class="vhs-close vhs-lbl vhs-box" type="button">${esc(L.close)}</button>
      <div class="vhs-dbrand vhs-lbl">${esc(cfg.brand)} —— ${esc(cfg.brandSub)}</div>
      <div class="vhs-dgrid">
        <div class="vhs-dleft">
          <div class="vhs-dl"><span class="vhs-d1 vhs-lbl"></span></div>
          <div class="vhs-dl"><h3 class="vhs-d2"></h3></div>
          <div class="vhs-dl"><div class="vhs-d3"></div></div>
          <div class="vhs-dl"><p class="vhs-d4"></p></div>
          <div class="vhs-dl"><p class="vhs-d5"></p></div>
          <div class="vhs-dl"><a class="vhs-d6 vhs-lbl" href="#"></a></div>
        </div>
        <div class="vhs-dright">
          <svg class="vhs-poster" viewBox="0 0 474 900" aria-hidden="true">
            <defs>
              <filter id="vhs-ink-f${id}" x="-20%" y="-20%" width="140%" height="140%">
                <feTurbulence type="fractalNoise" baseFrequency=".011" numOctaves="3" seed="7" result="n"/>
                <feDisplacementMap in="SourceGraphic" in2="n" scale="120" xChannelSelector="R" yChannelSelector="G"/>
              </filter>
              <mask id="vhs-ink-m${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="474" height="900">
                <g filter="url(#vhs-ink-f${id})" fill="#fff">${circles.map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="0"/>`).join("")}</g>
              </mask>
              <clipPath id="vhs-ink-c${id}"><rect width="474" height="900"/></clipPath>
            </defs>
            <g clip-path="url(#vhs-ink-c${id})"><g class="vhs-art" mask="url(#vhs-ink-m${id})"></g></g>
          </svg>
        </div>
      </div>
    </div>`;

  const q = <T extends Element>(sel: string): T => {
    const el = host.querySelector(sel);
    if (!el) throw new Error(`vhs: missing ${sel}`);
    return el as T;
  };
  const probe = q<HTMLElement>(".vhs-probe");
  const shelf = q<HTMLElement>(".vhs-shelf");
  const stage = q<HTMLElement>(".vhs-stage");
  const play = q<HTMLElement>(".vhs-play");
  const cursor = q<HTMLElement>(".vhs-cursor");
  const tl = q<HTMLElement>(".vhs-tl");
  const dot = q<HTMLElement>(".vhs-tl-dot");
  const detail = q<HTMLElement>(".vhs-detail");
  const closeBtn = q<HTMLButtonElement>(".vhs-close");
  const art = q<SVGGElement>(".vhs-art");
  const circleEls = Array.from(detail.querySelectorAll<SVGCircleElement>("mask circle"));
  const dLines = Array.from(detail.querySelectorAll<HTMLElement>(".vhs-dl > *"));
  const dSub = q<HTMLElement>(".vhs-d1");
  const dTitle = q<HTMLElement>(".vhs-d2");
  const dMeta = q<HTMLElement>(".vhs-d3");
  const dSyn = q<HTMLElement>(".vhs-d4");
  const dCredit = q<HTMLElement>(".vhs-d5");
  const dCta = q<HTMLAnchorElement>(".vhs-d6");
  const masks = {
    t: q<HTMLElement>(".vhs-m-t"), s: q<HTMLElement>(".vhs-m-s"), r: q<HTMLElement>(".vhs-m-r"), y: q<HTMLElement>(".vhs-m-y"),
  };

  /* ------------------------------ tapes ------------------------------ */
  const els: HTMLElement[] = [];
  const hidden: boolean[] = [];
  const lift: number[] = [];
  for (let v = 0; v < M; v++) {
    const t = tapes[v % N];
    const el = document.createElement("div");
    el.className = "vhs-tape";
    el.dataset.v = String(v);
    el.innerHTML = `<div class="vhs-face vhs-sp">${spineSvg(artOf(t))}</div><div class="vhs-face vhs-cv">${coverSvg(artOf(t))}</div>`;
    stage.appendChild(el);
    els.push(el);
    hidden.push(false);
    lift.push(0);
  }

  /* ------------------------------ geometry ------------------------------ */
  let W = 0, Hs = 0, H = 400, ws = 0, d = 0, gap = 0, U = 0, cyPx = 0;
  const P = 1400;
  let XS: number[] = [0];
  const scl = (u: number) => 1 / (1 + Math.pow(Math.abs(u) / U, 1.6));
  const B = (r: number) => (Math.abs(r) < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) / 2 : Math.sign(r) * 0.5);
  const F = (r: number) => r * (ws + gap) + (d - ws + 1.4 * gap) * B(r);
  const xsc = (u: number) => {
    const a = Math.abs(u) / 2;
    const i = Math.min(XS.length - 2, Math.floor(a));
    const f = Math.min(1, a - i);
    return Math.sign(u) * (XS[i] + (XS[i + 1] - XS[i]) * f);
  };
  const rel = (v: number, s0: number) => {
    const x = (((v - s0) % M) + M) % M;
    return x >= M / 2 ? x - M : x;
  };

  const measure = () => {
    const rect = host.getBoundingClientRect();
    W = rect.width; Hs = rect.height;
    H = probe.getBoundingClientRect().height || 400;
    ws = (H * 142) / 840; d = (H * 474) / 900; gap = H * 0.035;
    U = H * (W < 768 ? 1.05 : 1.3);
    cyPx = shelf.offsetTop + shelf.offsetHeight / 2;
    const n = Math.ceil((3 * U) / 2) + 3;
    XS = new Array(n);
    XS[0] = 0;
    for (let i = 1; i < n; i++) XS[i] = XS[i - 1] + 2 / (1 + Math.pow((i * 2) / U, 1.6));
    stage.style.setProperty("--ws", ws + "px");
    stage.style.setProperty("--d", d + "px");
    stage.style.setProperty("--hh", H + "px");
    play.style.left = W / 2 - d / 2 - 6 + "px";
    play.style.top = cyPx + 0.36 * H + "px";
  };

  /* ------------------------------ state ------------------------------ */
  let s = cfg.startIndex + N;
  let T = s;
  let active = -1;
  let tiltX = 0, tiltY = 0;
  let mx = -9999, my = -9999;           // pointer, host-relative
  let cx = -200, cy = -200;             // cursor (client coords, smoothed)
  let px = -200, py = -200;             // pointer (client coords)
  let hv = -1;                          // hovered tape
  let overBtn = false;
  let dragging = false;
  let suppressClick = false;
  let detailOpen = false;
  let visible = true;
  let inView = false;
  let dotPos = -1;
  let wheelTimer = 0;
  let raf = 0;
  let last = performance.now();
  let inkRaf = 0;

  const idx = (x: number) => ((Math.round(x) % N) + N) % N;

  /* ------------------------------ caption ------------------------------ */
  const swap = (mask: HTMLElement, make: () => HTMLElement, dir: number) => {
    const olds = Array.from(mask.children) as HTMLElement[];
    const nu = make();
    mask.appendChild(nu);
    if (reduced || !olds.length) { olds.forEach((o) => o.remove()); return; }
    nu.animate([{ transform: `translateY(${dir * 105}%)` }, { transform: "translateY(0%)" }], { duration: 650, easing: EASE, fill: "both" });
    olds.forEach((o) => {
      const from = getComputedStyle(o).transform;
      const a = o.animate([{ transform: from === "none" ? "translateY(0%)" : from }, { transform: `translateY(${-dir * 105}%)` }], { duration: 650, easing: EASE, fill: "both" });
      a.onfinish = () => o.remove();
    });
  };
  const span = (cls: string, text: string) => {
    const e = document.createElement("span");
    e.className = cls; e.textContent = text;
    return e;
  };
  const setCaption = (i: number, dir: number) => {
    const t = tapes[i];
    swap(masks.t, () => span("vhs-t", t.title), dir);
    swap(masks.s, () => span("vhs-s vhs-lbl", t.sub.toUpperCase()), dir);
    swap(masks.r, () => span("vhs-rule", ""), dir);
    swap(masks.y, () => span("vhs-y", `${pad2(i + 1)} — ${t.kind.toUpperCase()}`), dir);
  };

  /* ------------------------------ render ------------------------------ */
  const render = (dt: number) => {
    // spring
    const k = dragging ? 18 : 5.2;
    if (reduced) s = T; else s += (T - s) * (1 - Math.exp(-k * dt));
    if (Math.abs(s) > 4 * M) { const sh = Math.round(s / M) * M; s -= sh; T -= sh; }

    const a = idx(s);
    if (a !== active) {
      const first = active < 0;
      active = a;
      setCaption(a, first ? 1 : Math.sign(T - s) || 1);
    }
    const settled = Math.abs(T - s) < 0.3;

    // tilt of the open cover
    const onCover = !detailOpen && settled && Math.abs(mx - W / 2) < 0.55 * d && Math.abs(my - cyPx) < 0.55 * H;
    const tyT = onCover ? ((mx - W / 2) / (0.55 * d)) * 8 : ((mx - W / 2) / W) * 4;
    const txT = onCover ? (-(my - cyPx) / (H / 2)) * 5 : 0;
    const e7 = reduced ? 1 : 1 - Math.exp(-7 * dt);
    tiltY += ((isFinite(tyT) ? tyT : 0) - tiltY) * e7;
    tiltX += ((isFinite(txT) ? txT : 0) - tiltX) * e7;

    const e12 = reduced ? 1 : 1 - Math.exp(-12 * dt);
    for (let v = 0; v < M; v++) {
      const r = rel(v, s);
      const el = els[v];
      const o = smooth(Math.max(0, 1 - Math.abs(r)));
      const u = F(r);
      lift[v] += ((v === hv && Math.abs(r) > 0.5 ? 1 : 0) - lift[v]) * e12;
      if (Math.abs(u) > U * 1.95) {
        if (!hidden[v]) { el.style.visibility = "hidden"; hidden[v] = true; }
        continue;
      }
      if (hidden[v]) { el.style.visibility = "visible"; hidden[v] = false; }
      const sc = scl(u);
      const kk = 1 / sc;
      const z = P * (1 - kk) + o * H * 0.1;
      const x = xsc(u) * kk;
      const y = (H * 0.5 * (1 - sc) * 0.42 + o * H * 0.012 - lift[v] * H * 0.05) * kk;
      const rotY = -Math.sign(u) * Math.min(1, Math.abs(u) / U) * 26 * (1 - o) - 90 * o + tiltY * o;
      const rotX = tiltX * o;
      el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      el.style.zIndex = String(Math.round(3000 + z));
      el.style.setProperty("--sh1", Math.min(0.6, o * 0.55 + (1 - sc) * 0.32).toFixed(3));
      el.style.setProperty("--cvv", o > 0.01 ? "visible" : "hidden");
      el.style.setProperty("--sh2", ((1 - o) * 0.82).toFixed(3));
    }

    // play ring
    const ps = detailOpen ? 0 : smooth(Math.max(0, 1 - Math.abs(T - s) * 3));
    play.style.transform = `scale(${ps.toFixed(3)})`;

    // timeline dot
    const fl = Math.floor(s);
    const f = s - fl;
    const ia = idx(fl), ib = idx(fl + 1);
    let pos: number;
    if (ib < ia) pos = f < 0.5 ? ia : ib; else pos = ia + (ib - ia) * f;
    const target = pos;
    if (dotPos < 0 || reduced || Math.abs(target - dotPos) > 6) dotPos = target;
    else dotPos += (target - dotPos) * (1 - Math.exp(-14 * dt));
    dot.style.left = (dotPos / (N - 1)) * 100 + "%";

    // custom cursor
    cx += (px - cx) * (reduced ? 1 : 1 - Math.exp(-16 * dt));
    cy += (py - cy) * (reduced ? 1 : 1 - Math.exp(-16 * dt));
    cursor.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
    cursor.classList.toggle("open", onCover);
    cursor.classList.toggle("spine", !onCover && hv >= 0 && !overBtn && !detailOpen);
    cursor.classList.toggle("btn", overBtn);
  };

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!visible && !detailOpen) return;
    render(dt);
  };

  /* ------------------------------ interactions ------------------------------ */
  const step = (n: number) => { if (detailOpen) return; T = Math.round(T) + n; };

  on(q<HTMLElement>(".vhs-al"), "click", () => step(-1));
  on(q<HTMLElement>(".vhs-ar"), "click", () => step(1));

  // pointer tracking (host-relative + client)
  on(host, "pointermove", (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
    px = e.clientX; py = e.clientY;
    if (e.pointerType === "mouse") cursor.style.opacity = "1";
  });
  on(host, "pointerleave", () => { mx = -9999; my = -9999; hv = -1; cursor.style.opacity = "0"; overBtn = false; });
  on(host, "pointerover", (e: PointerEvent) => {
    const tg = e.target as HTMLElement;
    overBtn = !!tg.closest("button, a, .vhs-tl");
    const tape = tg.closest<HTMLElement>(".vhs-tape");
    hv = tape ? Number(tape.dataset.v) : -1;
  });

  // drag the shelf
  let dx0 = 0, T0 = 0, down = false, dragId = -1;
  on(shelf, "pointerdown", (e: PointerEvent) => {
    if (detailOpen || e.button !== 0) return;
    down = true; dragging = false; dx0 = e.clientX; T0 = T; dragId = e.pointerId;
  });
  on(window, "pointermove", (e: PointerEvent) => {
    if (!down) return;
    const dx = e.clientX - dx0;
    if (!dragging && Math.abs(dx) > 5) {
      dragging = true;
      try { shelf.setPointerCapture(dragId); } catch { /* not capturable */ }
    }
    if (dragging) T = T0 - dx / (ws + gap);
  });
  const endDrag = () => {
    if (!down) return;
    down = false;
    if (dragging) { T = Math.round(T); suppressClick = true; setTimeout(() => (suppressClick = false), 0); }
    dragging = false;
  };
  on(window, "pointerup", endDrag);
  on(window, "pointercancel", endDrag);

  // click a tape
  on(stage, "click", (e: MouseEvent) => {
    if (suppressClick || detailOpen) return;
    const tape = (e.target as HTMLElement).closest<HTMLElement>(".vhs-tape");
    if (!tape) return;
    const rv = rel(Number(tape.dataset.v), T);
    if (Math.abs(rv) < 0.5) { if (Math.abs(T - s) < 0.3) openDetail(); }
    else T = Math.round(T + rv);
  });

  // horizontal wheel / trackpad swipe only, so vertical page scroll is never hijacked
  on(host, "wheel", (e: WheelEvent) => {
    if (detailOpen || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    T += (e.deltaX / (ws + gap)) * 0.5;
    clearTimeout(wheelTimer);
    wheelTimer = window.setTimeout(() => { T = Math.round(T); }, 160);
  }, { passive: false });

  // timeline click: nearest tape by the shortest way round
  on(q<HTMLElement>(".vhs-tl-hit"), "click", (e: MouseEvent) => {
    if (detailOpen) return;
    const r = tl.getBoundingClientRect();
    const target = Math.round(clamp((e.clientX - r.left) / r.width, 0, 1) * (N - 1));
    let diff = target - idx(T);
    if (diff > N / 2) diff -= N; else if (diff < -N / 2) diff += N;
    T = Math.round(T) + diff;
  });

  // keyboard (only while the shelf is on screen, so the rest of the page keeps its keys)
  on(document, "keydown", (e: KeyboardEvent) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const tg = e.target as HTMLElement | null;
    if (tg && /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)) return;
    if (detailOpen) { if (e.key === "Escape") { e.preventDefault(); closeDetail(); } return; }
    if (!inView) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    else if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    else if (e.key === "Enter" && !(tg && tg.closest("a, button"))) { e.preventDefault(); if (Math.abs(T - s) < 0.3) openDetail(); }
  });

  /* ------------------------------ detail sheet ------------------------------ */
  const coverRect = () => {
    // pick the copy of the active tape that sits nearest to the centre
    let best = 0, bd = 1e9;
    for (let i = 0; i < M; i++) { const dd = Math.abs(rel(i, s)); if (dd < bd && i % N === idx(s)) { bd = dd; best = i; } }
    return els[best].querySelector<HTMLElement>(".vhs-cv")!.getBoundingClientRect();
  };
  const insetFor = (r: DOMRect) =>
    `inset(${r.top}px ${window.innerWidth - r.right}px ${window.innerHeight - r.bottom}px ${r.left}px round 3px)`;
  let clipAnim: Animation | null = null;
  const textAnims: Animation[] = [];

  function openDetail() {
    if (detailOpen) return;
    T = Math.round(T);
    const i = idx(T);
    const t = tapes[i];
    dSub.textContent = t.sub.toUpperCase();
    dTitle.textContent = t.title;
    dMeta.innerHTML = `<div class="vhs-meta">${pad2(i + 1)} / ${esc(t.kind.toUpperCase())} / ${t.tools.length} ${esc(L.tools)}</div><div class="vhs-chips">${t.tools.map((x) => `<span class="vhs-box vhs-lbl">${esc(x)}</span>`).join("")}</div>`;
    dSyn.textContent = t.synopsis;
    dCredit.textContent = t.credit;
    dCta.textContent = t.cta.label.toUpperCase() + " ↗";
    dCta.href = t.cta.href;
    if (t.cta.external !== false && /^https?:/.test(t.cta.href)) { dCta.target = "_blank"; dCta.rel = "noreferrer"; } else { dCta.removeAttribute("target"); dCta.removeAttribute("rel"); }
    art.innerHTML = coverInner(artOf(t));
    circleEls.forEach((c) => c.setAttribute("r", "0"));

    const rect = coverRect();
    detailOpen = true;
    detail.setAttribute("aria-hidden", "false");
    detail.style.visibility = "visible";
    document.documentElement.style.overflow = "hidden";
    clipAnim?.cancel();
    const dur = reduced ? 1 : 1050;
    clipAnim = detail.animate([{ clipPath: insetFor(rect) }, { clipPath: "inset(0px 0px 0px 0px round 0px)" }], { duration: dur, easing: "cubic-bezier(.76,0,.18,1)", fill: "both" });
    textAnims.forEach((x) => x.cancel());
    textAnims.length = 0;
    dLines.forEach((l, n) => {
      textAnims.push(l.animate([{ transform: "translateY(110%)" }, { transform: "translateY(0%)" }], { duration: reduced ? 1 : 900, delay: reduced ? 0 : 620 + n * 75, easing: EASE, fill: "both" }));
    });
    // ink bleed
    const delays = [0, 120, 220, 300, 360, 420, 180];
    const t0 = performance.now() - (reduced ? 5000 : 0);
    cancelAnimationFrame(inkRaf);
    const ink = (now: number) => {
      const el = now - t0 - (reduced ? 0 : 520);
      let done = true;
      circleEls.forEach((c, n) => {
        const p = clamp((el - delays[n]) / 1250, 0, 1);
        if (p < 1) done = false;
        c.setAttribute("r", String(720 * (1 - Math.pow(1 - p, 3))));
      });
      if (!done) inkRaf = requestAnimationFrame(ink);
    };
    inkRaf = requestAnimationFrame(ink);
    window.setTimeout(() => closeBtn.focus({ preventScroll: true }), reduced ? 0 : 700);
  }

  function closeDetail() {
    if (!detailOpen) return;
    detailOpen = false;
    cancelAnimationFrame(inkRaf);
    const rect = coverRect();
    clipAnim?.cancel();
    const a = detail.animate([{ clipPath: "inset(0px 0px 0px 0px round 0px)" }, { clipPath: insetFor(rect) }], { duration: reduced ? 1 : 850, easing: "cubic-bezier(.76,0,.18,1)", fill: "both" });
    clipAnim = a;
    a.onfinish = () => {
      if (detailOpen) return;
      detail.style.visibility = "hidden";
      detail.setAttribute("aria-hidden", "true");
      a.cancel();
      textAnims.forEach((x) => x.cancel());
      textAnims.length = 0;
      document.documentElement.style.overflow = "";
    };
  }
  on(closeBtn, "click", closeDetail);

  /* ------------------------------ lifecycle ------------------------------ */
  measure();
  const ro = new ResizeObserver(measure);
  ro.observe(host);
  const io = new IntersectionObserver((es) => {
    const e = es[es.length - 1];
    visible = e.isIntersecting;
    inView = e.intersectionRatio >= 0.5;
  }, { threshold: [0, 0.5] });
  io.observe(host);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure).catch(() => undefined);
  last = performance.now();
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    cancelAnimationFrame(inkRaf);
    clearTimeout(wheelTimer);
    ro.disconnect();
    io.disconnect();
    disposers.forEach((fn) => fn());
    document.documentElement.style.overflow = "";
    host.innerHTML = "";
  };
}
