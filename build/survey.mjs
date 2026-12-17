/* The home page's survey map: a construction site beside a railway line, drawn
   as a surveyor would (contours, a canal, the rail line, a lane, field hedges,
   hatched buildings) with the site fence edged in tangerine, the way the office
   draws a fence in Munimo. Generated once at build time into
   assets/site-map.svg, so the page needs no script to show it. Deterministic:
   the same seed draws the same land every build. */
const W = 1200, H = 900, STEP = 10;

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function noise(seed) {
  const r = rng(seed), G = 256, g = Array.from({ length: G }, () => r());
  const p = Array.from({ length: G }, (_, i) => i).sort(() => r() - 0.5);
  const h = (x, y) => g[(p[(x & 255)] + y) & 255];
  const fade = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = fade(x - xi), yf = fade(y - yi);
    const a = h(xi, yi), b = h(xi + 1, yi), c = h(xi, yi + 1), d = h(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
}

function field() {
  const n1 = noise(11), n2 = noise(23), n3 = noise(37);
  const cols = W / STEP + 1, rows = H / STEP + 1, v = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = i * STEP, y = j * STEP;
    // a broad rise to the north-east, a valley along the canal, and detail
    const base = 0.55 * (1 - y / H) + 0.25 * (x / W);
    v.push(base + 0.55 * n1(x / 260, y / 260) + 0.22 * n2(x / 110, y / 110) + 0.08 * n3(x / 45, y / 45));
  }
  return { v, cols, rows };
}

/* Marching squares, then the segments joined into polylines. */
function contours({ v, cols, rows }, level) {
  const at = (i, j) => v[j * cols + i];
  const segs = [];
  const lerp = (p, q, a, b) => p + (q - p) * ((level - a) / (b - a));
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < cols - 1; i++) {
    const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1);
    const x = i * STEP, y = j * STEP;
    const e = {
      t: [lerp(x, x + STEP, a, b), y], r: [x + STEP, lerp(y, y + STEP, b, c)],
      b: [lerp(x, x + STEP, d, c), y + STEP], l: [x, lerp(y, y + STEP, a, d)],
    };
    const k = (a > level ? 8 : 0) | (b > level ? 4 : 0) | (c > level ? 2 : 0) | (d > level ? 1 : 0);
    const T = { 1: ['l', 'b'], 2: ['b', 'r'], 3: ['l', 'r'], 4: ['t', 'r'], 5: ['l', 't', 'b', 'r'], 6: ['t', 'b'], 7: ['l', 't'],
      8: ['l', 't'], 9: ['t', 'b'], 10: ['t', 'r', 'l', 'b'], 11: ['t', 'r'], 12: ['l', 'r'], 13: ['b', 'r'], 14: ['l', 'b'] }[k];
    if (!T) continue;
    segs.push([e[T[0]], e[T[1]]]);
    if (T.length === 4) segs.push([e[T[2]], e[T[3]]]);
  }
  const key = (p) => p[0].toFixed(1) + ',' + p[1].toFixed(1);
  const ends = new Map();
  segs.forEach((s, i) => { for (const p of s) { const k = key(p); (ends.get(k) || ends.set(k, []).get(k)).push(i); } });
  const used = new Uint8Array(segs.length), lines = [];
  for (let i = 0; i < segs.length; i++) {
    if (used[i]) continue;
    used[i] = 1;
    const line = [segs[i][0], segs[i][1]];
    for (const dir of [1, -1]) {
      for (;;) {
        const tip = dir === 1 ? line[line.length - 1] : line[0];
        const next = (ends.get(key(tip)) || []).find((n) => !used[n]);
        if (next === undefined) break;
        used[next] = 1;
        const s = segs[next], far = key(s[0]) === key(tip) ? s[1] : s[0];
        dir === 1 ? line.push(far) : line.unshift(far);
      }
    }
    if (line.length > 4) lines.push(line);
  }
  return lines;
}

const r1 = (n) => Math.round(n * 10) / 10;
const pathOf = (pts) => 'M' + pts.map((p) => r1(p[0]) + ' ' + r1(p[1])).join('L');

/* The site fence, as the office would draw it on the map (corners). */
export const FENCE = [[520, 300], [905, 255], [985, 470], [930, 690], [610, 720], [470, 560]];

export function surveySvg() {
  const f = field();
  const levels = [];
  for (let k = 0; k < 26; k++) levels.push(0.12 + k * 0.05);
  let thin = '', heavy = '', labels = '';
  levels.forEach((lv, k) => {
    const lines = contours(f, lv);
    const d = lines.map(pathOf).join('');
    if (k % 5 === 0) {
      heavy += d;
      const long = lines.sort((a, b) => b.length - a.length)[0];
      if (long && long.length > 40) {
        const p = long[Math.floor(long.length * 0.35)];
        if (p[0] > 40 && p[0] < W - 60 && p[1] > 30 && p[1] < H - 30) labels += `<text x="${r1(p[0])}" y="${r1(p[1])}">${100 + k * 5}</text>`;
      }
    } else thin += d;
  });
  const ink = '#24211e', contour = '#a8835c', water = '#6f8ea5', hedge = '#3f7a4f', paper = '#f3efe6', tang = '#f07a3c', soft = '#f7dccb';
  const fence = FENCE.map((p) => p.join(',')).join(' ');
  const hedgeLines = [
    'M0 610 C180 600 300 640 470 560', 'M985 470 C1060 500 1130 520 1200 515', 'M610 720 C640 800 660 850 650 900',
    'M905 255 C930 180 960 90 1000 0', 'M120 0 C140 120 130 260 170 380',
  ];
  const buildings = [[610, 380, 70, 46], [700, 372, 46, 70], [800, 560, 110, 40], [560, 600, 52, 52], [255, 420, 60, 36], [1040, 640, 70, 44]];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Survey map of a construction site beside a railway line, with the site fence drawn in orange">
<defs>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.3 0 0 0 0 0.26 0 0 0 0 0.2 0 0 0 0.09 0"/></filter>
<pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="${paper}"/><path d="M0 0V6" stroke="${ink}" stroke-width="1.2"/></pattern>
<linearGradient id="fold" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".05"/><stop offset=".51" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="${paper}"/>
<path d="${thin}" fill="none" stroke="${contour}" stroke-opacity=".55" stroke-width=".8"/>
<path d="${heavy}" fill="none" stroke="${contour}" stroke-opacity=".9" stroke-width="1.5"/>
<g font-family="Red Hat Text, sans-serif" font-size="13" fill="${contour}">${labels}</g>
<path d="M-20 790 C200 740 330 820 520 800 S860 860 1220 760" fill="none" stroke="${water}" stroke-width="9" stroke-opacity=".35"/>
<path d="M-20 790 C200 740 330 820 520 800 S860 860 1220 760" fill="none" stroke="${water}" stroke-width="1.6"/>
<path d="M0 205 C300 170 600 140 1200 100" fill="none" stroke="${ink}" stroke-width="2.4"/>
<path d="M0 205 C300 170 600 140 1200 100" fill="none" stroke="${ink}" stroke-width="9" stroke-dasharray="1.6 14"/>
<path d="M700 900 C690 840 720 780 760 718" fill="none" stroke="${ink}" stroke-width="1.4"/>
<path d="M724 900 C714 840 742 782 782 716" fill="none" stroke="${ink}" stroke-width="1.4"/>
<path d="${hedgeLines.join('')}" fill="none" stroke="${hedge}" stroke-width="2.4" stroke-dasharray="0.1 7" stroke-linecap="round"/>
${buildings.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#hatch)" stroke="${ink}" stroke-width="1.4"/>`).join('')}
<polygon points="${fence}" fill="${soft}" fill-opacity=".38" stroke="${tang}" stroke-width="9" stroke-opacity=".28" stroke-linejoin="round"/>
<polygon points="${fence}" fill="none" stroke="${tang}" stroke-width="2.6" stroke-linejoin="round"/>
${FENCE.map(([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" fill="${paper}" stroke="${tang}" stroke-width="2"/>`).join('')}
<g font-family="Red Hat Text, sans-serif" font-size="15" font-weight="500" fill="${ink}" fill-opacity=".72">
<text x="40" y="186" transform="rotate(-5 40 186)">Rail line</text>
<text x="80" y="772" fill="${water}" fill-opacity="1">Canal</text>
<text x="742" y="886" transform="rotate(-80 742 886)">Lane</text>
<text x="745" y="708">Gate</text>
<text x="612" y="372">Site office</text>
<text x="800" y="552">Batching plant</text>
<text x="545" y="672">Store</text>
<text x="1030" y="630">Labour camp</text>
<text x="620" y="290" fill="${tang}" fill-opacity="1" transform="rotate(-7 620 290)">Site fence</text>
</g>
<rect width="${W}" height="${H}" filter="url(#grain)"/>
<rect x="${W / 2 - 40}" y="0" width="80" height="${H}" fill="url(#fold)"/>
<rect x="0" y="${H * 0.5 - 40}" width="${W}" height="80" fill="url(#fold)" transform="rotate(90 ${W / 2} ${H / 2}) translate(0 0)" opacity="0"/>
</svg>
`;
}
