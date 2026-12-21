// Generated VHS artwork (spine + cover) for the curved tape shelf.
// Pure string builders, so the shelf engine stays framework-free and everything
// is drawn from code: no image files, no external URLs.

// Site palette: night #121212, paper #ece3cd, tech cyan #38d9f5 (+ deeper teals).
const INK = "#121212";
const COBALT = "#0F4C5F"; // deep teal panel
const MID = "#1F9FCF";    // site gradient blue
const VERM = "#38D9F5";   // accent cyan
const CREAM = "#ECE3CD";
const CARD = "#1A1A1A";   // spine card = site surface

export interface ArtTape {
  title: string;
  kind: string;
  motif: number;
}

export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function wrap(title: string, max: number): string[] {
  const words = title.toUpperCase().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + " " + w).length <= max) cur += " " + w;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

const FONT = `font-family="Anton, Impact, 'Arial Narrow', sans-serif"`;
const SANS = `font-family="'Hanken Grotesk Variable', 'Hanken Grotesk', system-ui, sans-serif"`;

/* ------------------------------------------------------------------ */
/* Cover illustrations. Panel is x 40..434, y 96..556 on a 474x900 sheet. */
/* ------------------------------------------------------------------ */
function motif(i: number): string {
  const P = (fill: string) => `<rect x="40" y="96" width="394" height="460" fill="${fill}"/>`;
  switch (i % 10) {
    case 0: { // scripting: braces + code lines
      return P(INK) +
        `<g fill="none" stroke="${CREAM}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round">
          <path d="M170 190C130 190 130 230 130 260V300C130 330 110 345 90 355C110 365 130 380 130 410V450C130 480 130 520 170 520"/>
          <path d="M304 190C344 190 344 230 344 260V300C344 330 364 345 384 355C364 365 344 380 344 410V450C344 480 344 520 304 520"/>
        </g>` +
        `<rect x="190" y="250" width="94" height="12" fill="${VERM}"/><rect x="190" y="285" width="60" height="12" fill="${CREAM}"/>` +
        `<rect x="190" y="320" width="80" height="12" fill="${CREAM}"/><rect x="190" y="355" width="44" height="12" fill="${VERM}"/>` +
        `<rect x="190" y="390" width="100" height="12" fill="${CREAM}"/><rect x="190" y="425" width="70" height="12" fill="${CREAM}"/>`;
    }
    case 1: { // workflow: node graph
      const pts: [number, number][] = [[110, 200], [364, 200], [90, 440], [384, 440], [237, 515]];
      return P(COBALT) +
        pts.map(([x, y]) => `<line x1="237" y1="326" x2="${x}" y2="${y}" stroke="${CREAM}" stroke-width="6"/>`).join("") +
        `<line x1="110" y1="200" x2="364" y2="200" stroke="${CREAM}" stroke-width="3" stroke-dasharray="4 10"/>` +
        pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="26" fill="${CREAM}"/><circle cx="${x}" cy="${y}" r="9" fill="${INK}"/>`).join("") +
        `<circle cx="237" cy="326" r="52" fill="${VERM}"/><circle cx="237" cy="326" r="22" fill="${INK}"/>`;
    }
    case 2: { // AI: sun / eye with rays
      let rays = "";
      for (let k = 0; k < 20; k++) {
        const a = (k / 20) * Math.PI * 2;
        const r1 = 132, r2 = k % 2 ? 168 : 196;
        rays += `<line x1="${(237 + Math.cos(a) * r1).toFixed(1)}" y1="${(326 + Math.sin(a) * r1).toFixed(1)}" x2="${(237 + Math.cos(a) * r2).toFixed(1)}" y2="${(326 + Math.sin(a) * r2).toFixed(1)}" stroke="${CREAM}" stroke-width="7" stroke-linecap="round"/>`;
      }
      return P(INK) + rays +
        `<circle cx="237" cy="326" r="112" fill="${CREAM}"/><circle cx="237" cy="326" r="76" fill="${VERM}"/>` +
        `<circle cx="237" cy="326" r="36" fill="${INK}"/><circle cx="252" cy="311" r="10" fill="${CREAM}"/>`;
    }
    case 3: { // reliability: gate + check
      return P(COBALT) +
        `<rect x="92" y="190" width="290" height="44" fill="${CREAM}"/>` +
        `<rect x="112" y="234" width="62" height="270" fill="${CREAM}"/><rect x="300" y="234" width="62" height="270" fill="${CREAM}"/>` +
        `<g stroke="${INK}" stroke-width="4"><line x1="112" y1="300" x2="174" y2="300"/><line x1="112" y1="370" x2="174" y2="370"/><line x1="112" y1="440" x2="174" y2="440"/><line x1="300" y1="300" x2="362" y2="300"/><line x1="300" y1="370" x2="362" y2="370"/><line x1="300" y1="440" x2="362" y2="440"/></g>` +
        `<path d="M172 380L225 436L318 312" fill="none" stroke="${VERM}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<rect x="92" y="504" width="290" height="22" fill="${INK}"/>`;
    }
    case 4: { // APIs: two endpoints, two arrows
      return P(INK) +
        `<circle cx="104" cy="326" r="54" fill="${CREAM}"/><circle cx="104" cy="326" r="20" fill="${INK}"/>` +
        `<circle cx="370" cy="326" r="54" fill="${CREAM}"/><circle cx="370" cy="326" r="20" fill="${INK}"/>` +
        `<rect x="170" y="274" width="110" height="16" fill="${VERM}"/><polygon points="276,250 322,282 276,314" fill="${VERM}"/>` +
        `<rect x="194" y="362" width="110" height="16" fill="${CREAM}"/><polygon points="198,338 152,370 198,402" fill="${CREAM}"/>` +
        `<g fill="${COBALT}"><rect x="80" y="450" width="314" height="16"/><rect x="80" y="486" width="200" height="16"/></g>`;
    }
    case 5: { // ASTROHEALTH: planet, orbit, pulse
      return P(COBALT) +
        `<g fill="${CREAM}"><circle cx="80" cy="140" r="4"/><circle cx="400" cy="160" r="5"/><circle cx="360" cy="260" r="3"/><circle cx="110" cy="250" r="3"/><circle cx="420" cy="470" r="4"/></g>` +
        `<circle cx="237" cy="262" r="92" fill="${CREAM}"/>` +
        `<ellipse cx="237" cy="262" rx="176" ry="46" fill="none" stroke="${VERM}" stroke-width="9" transform="rotate(-18 237 262)"/>` +
        `<circle cx="376" cy="214" r="15" fill="${VERM}"/>` +
        `<polyline points="60,462 150,462 176,420 208,512 238,440 258,462 414,462" fill="none" stroke="${CREAM}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    case 6: { // booking: seat grid
      let seats = "";
      for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
        const taken = (r * 5 + c) % 4 === 1 || (r === 3 && c === 3);
        seats += `<rect x="${62 + c * 70}" y="${130 + r * 76}" width="50" height="50" rx="9" fill="${taken ? VERM : CREAM}"/>`;
      }
      return P(INK) + seats + `<rect x="62" y="520" width="310" height="10" fill="${CREAM}"/>`;
    }
    case 7: { // certificate: rosette + ribbons
      let star = "";
      for (let k = 0; k < 48; k++) {
        const a = (k / 48) * Math.PI * 2, r = k % 2 ? 98 : 124;
        star += `${(237 + Math.cos(a) * r).toFixed(1)},${(300 + Math.sin(a) * r).toFixed(1)} `;
      }
      return P("#DCD2B8") + `<rect x="46" y="102" width="382" height="448" fill="none" stroke="${INK}" stroke-width="5"/>` +
        `<polygon points="190,410 146,540 196,512 226,548 236,410" fill="${COBALT}"/><polygon points="284,410 328,540 278,512 248,548 238,410" fill="${INK}"/>` +
        `<polygon points="${star}" fill="${MID}"/><circle cx="237" cy="300" r="74" fill="${CREAM}"/><circle cx="237" cy="300" r="48" fill="${COBALT}"/>` +
        `<rect x="140" y="150" width="194" height="8" fill="${INK}"/><rect x="170" y="170" width="134" height="8" fill="${INK}"/>`;
    }
    case 8: { // invoice: document + stamp
      let lines = "";
      for (let k = 0; k < 7; k++) lines += `<rect x="${132}" y="${170 + k * 38}" width="${k % 3 === 2 ? 120 : 190}" height="9" fill="${INK}"/>`;
      return P(INK) +
        `<g transform="rotate(-5 237 326)"><rect x="104" y="124" width="266" height="372" fill="${CREAM}"/>${lines}<rect x="132" y="446" width="80" height="16" fill="${COBALT}"/></g>` +
        `<circle cx="336" cy="440" r="62" fill="none" stroke="${VERM}" stroke-width="9"/><circle cx="336" cy="440" r="46" fill="none" stroke="${VERM}" stroke-width="3"/>` +
        `<path d="M308 440L328 462L368 418" fill="none" stroke="${VERM}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
    }
    default: { // order tracking: shield + lock
      return P(COBALT) +
        `<path d="M237 140L380 190V320C380 420 320 490 237 530C154 490 94 420 94 320V190Z" fill="${CREAM}"/>` +
        `<path d="M237 140L380 190V320C380 420 320 490 237 530C154 490 94 420 94 320V190Z" fill="${COBALT}" transform="translate(237 335) scale(.74) translate(-237 -335)"/>` +
        `<rect x="205" y="318" width="64" height="56" rx="6" fill="${VERM}"/>` +
        `<path d="M216 318V298a21 21 0 0 1 42 0V318" fill="none" stroke="${VERM}" stroke-width="11"/>` +
        `<circle cx="237" cy="346" r="7" fill="${INK}"/>`;
    }
  }
}

/** Inner markup of a 474x900 cover (no <svg> wrapper), reused for the detail poster. */
export function coverInner(t: ArtTape): string {
  const lines = wrap(t.title, 13);
  const maxLen = Math.max(...lines.map((l) => l.length));
  const fs = Math.min(112, 394 / (maxLen * 0.5), 196 / (lines.length * 0.94));
  const lh = fs * 0.94;
  const y0 = 600 + fs * 0.86;
  const title = lines
    .map((l, k) => `<text x="237" y="${(y0 + k * lh).toFixed(1)}" text-anchor="middle" ${FONT} font-size="${fs.toFixed(1)}" fill="${INK}" letter-spacing="-0.4">${esc(l)}</text>`)
    .join("");
  return `<rect width="474" height="900" fill="${CREAM}"/>` +
    `<rect x="14" y="14" width="446" height="872" fill="none" stroke="${INK}" stroke-width="2"/>` +
    `<text x="237" y="64" text-anchor="middle" ${SANS} font-size="14" font-weight="700" letter-spacing="3.4" fill="${INK}">AN OMAR AYMAN SYSTEM</text>` +
    motif(t.motif) + title +
    `<text x="40" y="862" ${SANS} font-size="12" font-weight="700" letter-spacing="3" fill="${INK}">${esc(t.kind.toUpperCase())}</text>` +
    `<rect x="344" y="838" width="90" height="34" fill="${INK}"/>` +
    `<text x="389" y="862" text-anchor="middle" ${SANS} font-size="19" font-weight="800" letter-spacing="3" fill="${CREAM}">VHS</text>`;
}

export function coverSvg(t: ArtTape): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 474 900" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true">${coverInner(t)}</svg>`;
}

/** Worn cardboard spine, 142x840. */
export function spineSvg(t: ArtTape): string {
  const title = t.title.toUpperCase();
  const fs = Math.min(60, 470 / (title.length * 0.5));
  const bx = 71 - fs * 0.36;
  const accents = [COBALT, MID, COBALT, MID, COBALT, MID, COBALT, MID, COBALT, MID];
  const acc = accents[t.motif % 10];
  const mini = t.motif % 3 === 0
    ? `<circle cx="71" cy="71" r="34" fill="${CREAM}"/><circle cx="71" cy="71" r="17" fill="${INK}"/>`
    : t.motif % 3 === 1
      ? `<rect x="36" y="52" width="70" height="10" fill="${CREAM}"/><rect x="36" y="72" width="48" height="10" fill="${INK}"/><rect x="36" y="92" width="62" height="10" fill="${CREAM}"/>`
      : `<polygon points="71,34 108,100 34,100" fill="${CREAM}"/><circle cx="71" cy="80" r="9" fill="${INK}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 142 840" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true">` +
    `<rect width="142" height="840" fill="${CARD}"/>` +
    `<rect width="12" height="840" fill="rgba(255,255,255,.04)"/><rect x="130" width="12" height="840" fill="rgba(0,0,0,.35)"/>` +
    `<rect x="12" y="12" width="118" height="118" fill="${acc}"/>${mini}` +
    `<rect x="12" y="144" width="118" height="3" fill="${VERM}"/>` +
    `<text transform="translate(${bx.toFixed(1)} 178) rotate(90)" ${FONT} font-size="${fs.toFixed(1)}" fill="${CREAM}" letter-spacing="0.6">${esc(title)}</text>` +
    `<text transform="translate(80 676) rotate(90)" ${SANS} font-size="15" font-weight="800" letter-spacing="4" fill="${VERM}">AYMAN</text>` +
    `<rect x="42" y="768" width="58" height="34" fill="none" stroke="${CREAM}" stroke-width="2.5"/>` +
    `<text x="71" y="792" text-anchor="middle" ${SANS} font-size="17" font-weight="800" letter-spacing="2" fill="${CREAM}">VHS</text>` +
    `<g stroke="rgba(236,227,205,.18)" stroke-width="1.2"><line x1="22" y1="610" x2="60" y2="640"/><line x1="96" y1="300" x2="118" y2="318"/><line x1="30" y1="520" x2="44" y2="560"/></g>` +
    `<g stroke="rgba(0,0,0,.5)" stroke-width="1"><line x1="104" y1="470" x2="126" y2="506"/><line x1="18" y1="330" x2="38" y2="352"/></g>` +
    `</svg>`;
}
