// @ts-nocheck
// Copia de la librería de personajes del kit de los romanos (dibujos/kit/vendor/toon.ts del océano), licencia MIT.
// Our own flat 2D cartoon cast (riflemen, officer, townsfolk, kid, parent) + 2D effects, drawn on a canvas.
// Construction v2 (characters.md, our own cast): superellipse heads (pointed crown 1.75 / full jaw 2.3, chin taper,
// seeded side bulge + tilt), bean torsos, single-stroke limbs with ink-dot hands, a thick-thin plum outline weighted
// away from the light, soft painted crescents, deadpan lidded eyes, no blush, no catchlights.
// Design space 600 x 1000 units (soles at y = 975); the canvas transform scales it.
export const INK = "#241726";
export const SKIN = "#ffe2c2";
const WHITE = "#ffffff";
const MOUTH = "#5a1e28";
const TONGUE = "#e86e78";
type C3 = [number, number, number];
const SH_SKIN: C3 = [0.96, 0.86, 0.84]; // measured shadow/lit ratio on skin heads
const SH_CLOTH: C3 = [0.64, 0.66, 0.74]; // torsos: lit side -> far side ~0.65
const SH_FELT: C3 = [0.62, 0.62, 0.7];

export type Build = "adult" | "stout" | "kid";
export type Outfit = {
  jacket: string; pants: string; boots: string; hat?: string | null; belt?: string | null; buttons?: string; rifle?: boolean;
  sash?: string; sword?: boolean; moustache?: string; skin?: string; head?: number; cap?: string; hair?: string; dress?: string;
  build?: Build;
  /** especie «Moneda» (canal de economía): la cabeza es una moneda con borde, canto estriado y brillo */
  coin?: boolean;
  /** estilo de la ESPECIE del canal: ojos grandes con brillo, manos blancas y ropa con textura (sin mangas) */
  prota?: boolean;
  /** detalles de la ropa de la especie: color del cinturón, bolsillo en el pecho, color del cuello de camisa */
  cinturon?: string; bolsillo?: boolean; cuelloCamisa?: string;
  /** PIEZAS DEL ARMARIO (se añaden según la escena): traje = color de la camisa que asoma; corbata, gafas, delantal = color */
  traje?: string; corbata?: string; gafas?: string; delantal?: string;
  /** canal de economía (vídeo 1): abrigo largo (jacket = color del abrigo), imperdibles, arrugas, manos con grasa */
  abrigo?: boolean; imperdibles?: boolean; arrugas?: boolean; manchas?: boolean;
};
type P2 = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const mul = (c: string, m: C3) => {
  const n = parseInt(c.slice(1), 16);
  const ch = (v: number, k: number) => Math.min(255, Math.round(v * k)).toString(16).padStart(2, "0");
  return `#${ch((n >> 16) & 255, m[0])}${ch((n >> 8) & 255, m[1])}${ch(n & 255, m[2])}`;
};
export const shade = (c: string, k: number) => mul(c, [k, k, k]);
export const mix = (a: string, b: string, t: number) => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
};
/** deterministic per-character random in [0, 1) */
const rnd = (seed: number, k: number) => { const x = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const rotPts = (pts: P2[], a: number, cx: number, cy: number): P2[] =>
  pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]);
const rotAbout = (q: P2, a: number, c: P2): P2 => rotPts([q], a, c[0], c[1])[0];
const lerp2 = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** smooth curve from a through (near) k to b, as a polyline */
const curve = (a: P2, k: P2, b: P2, n = 10): P2[] => {
  const c: P2 = [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], out: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, s = 1 - t;
    out.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]);
  }
  return out;
};

export const RIFLEMAN: Outfit = { jacket: "#357650", pants: "#3d4440", boots: INK, hat: "shako", belt: "#f1efe6", buttons: "#d9dde0", rifle: true };
export const OFFICER: Outfit = { ...RIFLEMAN, hat: "shako_tall", buttons: "#e8c45a", sash: "#c0353a", sword: true, moustache: "#4a3020", rifle: false, belt: null, build: "stout" };
export const KID: Outfit = { jacket: "#f08a2c", pants: "#3b5b9a", boots: "#f4f1ea", hat: "cap", cap: "#e2453c", build: "kid" };
export const PARENT: Outfit = { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a" };
export const SKINS = [SKIN, "#f5c9a0", "#ecd0b6", "#c99067"];

export const soldier = (v = 0, extra: Partial<Outfit> = {}): Outfit => {
  const o: Outfit = { ...RIFLEMAN, skin: SKINS[v % 4] };
  if (v % 4 === 1) o.moustache = "#4a3426";
  if (v % 4 === 3) o.moustache = "#2a201a";
  return { ...o, ...extra };
};

export const townsfolk = (v = 0): Outfit => {
  const coats = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#2f5f6a", "#7b5ac9"];
  const o: Outfit = { jacket: coats[v % 6], pants: "#3b3f52", boots: "#4a3426", skin: SKINS[v % 4] };
  return v % 2 ? { ...o, hat: "bonnet", dress: ["#d9a441", "#c25a7a", "#5a8fc2"][v % 3] } : { ...o, hat: "tophat" };
};

export class Pen {
  g: CanvasRenderingContext2D;
  ol = 12;
  /** [angle, cx, cy] rotation about (cx, cy), optional post-translation [.., dx, dy] */
  rot: number[] | null = null;
  constructor(g: CanvasRenderingContext2D) { this.g = g; }
  P(x: number, y: number): P2 {
    if (!this.rot) return [x, y];
    const r = this.rot, a = r[0], cx = r[1], cy = r[2], dx = r.length > 3 ? r[3] : 0, dy = r.length > 4 ? r[4] : 0, c = Math.cos(a), s = Math.sin(a);
    return [cx + (x - cx) * c - (y - cy) * s + dx, cy + (x - cx) * s + (y - cy) * c + dy];
  }
  path(pts: P2[], close: boolean) {
    const g = this.g;
    g.beginPath();
    pts.forEach((p, i) => { const [x, y] = this.P(p[0], p[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    if (close) g.closePath();
  }
  /** filled shape with an ink outline; fill=null draws the outline only */
  poly(pts: P2[], fill: string | null, ol?: number) {
    const g = this.g, w = ol ?? this.ol;
    this.path(pts, true);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (w) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
  }
  ell(cx: number, cy: number, rx: number, ry: number, fill: string | null, ol?: number, a0 = 0, a1 = 360, rot = 0) {
    this.poly(ellPts(cx, cy, rx, ry, a0, a1, rot), fill, ol);
  }
  /** thick round-capped limb with an ink rim (effects, rope) */
  line(pts: P2[], fill: string, w: number, ink = true) {
    const g = this.g;
    g.lineCap = "round"; g.lineJoin = "round";
    if (ink) { this.path(pts, false); g.strokeStyle = INK; g.lineWidth = w + 2 * this.ol * 0.9; g.stroke(); }
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
  }
  stroke(pts: P2[], w: number, fill = INK) {
    const g = this.g;
    g.lineCap = "round"; g.lineJoin = "round";
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
  }
  arc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, w: number, fill = INK) {
    const pts: P2[] = [];
    for (let i = 0; i <= 24; i++) pts.push([cx + rx * Math.cos(rad(a0 + ((a1 - a0) * i) / 24)), cy + ry * Math.sin(rad(a0 + ((a1 - a0) * i) / 24))]);
    this.stroke(pts, w, fill);
  }
  dot(cx: number, cy: number, r: number, fill = INK) {
    const [x, y] = this.P(cx, cy);
    this.g.beginPath(); this.g.arc(x, y, r, 0, Math.PI * 2); this.g.fillStyle = fill; this.g.fill();
  }
  /** draw with a closed shape as clip */
  clip(pts: P2[], fn: () => void) { const g = this.g; g.save(); this.path(pts, true); g.clip(); fn(); g.restore(); }
  /** flat fill + soft crescent on the side away from the light (light = canvas angle the light comes FROM).
   *  Radial ramp centred `shift` R toward the light: flat out to ~0.6 R on the far side, full shadow by ~0.8 R. */
  shadedFill(pts: P2[], base: string, shadow: string, light: number, R: number, shift = 0.45, r0 = 1.05, r1 = 1.25) {
    const g = this.g, n = pts.length;
    let cx = 0, cy = 0;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; }
    const [gx, gy] = this.P(cx + Math.cos(light) * shift * R, cy + Math.sin(light) * shift * R);
    const gr = g.createRadialGradient(gx, gy, 0, gx, gy, r1 * R);
    gr.addColorStop(0, base); gr.addColorStop(r0 / r1, base); gr.addColorStop(1, shadow);
    this.path(pts, true); g.fillStyle = gr; g.fill();
  }
  /** broad gradient across a shape along the light: lit edge = base, far edge = shadow (torsos, coats) */
  gradFill(pts: P2[], base: string, shadow: string, light: number, flat = 0.22) {
    const g = this.g, dx = Math.cos(light), dy = Math.sin(light), n = pts.length;
    let cx = 0, cy = 0, lo = Infinity, hi = -Infinity;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; const d = x * dx + y * dy; lo = Math.min(lo, d); hi = Math.max(hi, d); }
    const dc = cx * dx + cy * dy;
    const [ax, ay] = this.P(cx + dx * (hi - dc), cy + dy * (hi - dc)), [bx, by] = this.P(cx + dx * (lo - dc), cy + dy * (lo - dc));
    const gr = g.createLinearGradient(ax, ay, bx, by);
    gr.addColorStop(0, base); gr.addColorStop(flat, base); gr.addColorStop(1, shadow);
    this.path(pts, true); g.fillStyle = gr; g.fill();
  }
  /** thick-thin ink ring: w(θ) = w0 (1 + k cos(θ − thick)), θ from the contour centroid (canvas angles) */
  inkRing(pts: P2[], w0: number, thick: number, k = 0.45, col = INK) {
    const n = pts.length;
    let cx = 0, cy = 0;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; }
    const out: P2[] = [], inn: P2[] = [];
    pts.forEach((q, i) => {
      const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
      let nx = b[1] - a[1], ny = a[0] - b[0]; // outward normal for clockwise-on-screen contours
      const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
      const h = 0.5 * w0 * (1 + k * Math.cos(Math.atan2(q[1] - cy, q[0] - cx) - thick));
      out.push([q[0] + nx * h, q[1] + ny * h]); inn.push([q[0] - nx * h, q[1] - ny * h]);
    });
    const g = this.g;
    const trace = (r: P2[]) => { r.forEach(([x0, y0], i) => { const [x, y] = this.P(x0, y0); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); };
    g.beginPath(); trace(out); trace(inn.reverse());
    g.fillStyle = col; g.fill("evenodd");
  }
  /** flat strap with a thin ink rim (cross belts, sash, rifle, handles) */
  band(pts: P2[], fill: string, w: number, rim: number, cap: CanvasLineCap = "butt") {
    const g = this.g; g.lineCap = cap; g.lineJoin = "round";
    this.path(pts, false); g.strokeStyle = INK; g.lineWidth = w + 2 * rim; g.stroke();
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
    g.lineCap = "round";
  }
}

const ellPts = (cx: number, cy: number, rx: number, ry: number, a0 = 0, a1 = 360, rot = 0, n = 48): P2[] => {
  const r = rad(rot), pts: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + ((a1 - a0) * i) / n), x = rx * Math.cos(a), y = ry * Math.sin(a);
    pts.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]);
  }
  return pts;
};

const rrect = (x0: number, y0: number, x1: number, y1: number, r: number, n = 8): P2[] => {
  const pts: P2[] = [];
  for (const [cx, cy, a] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]])
    for (let i = 0; i <= n; i++) pts.push([cx + r * Math.cos(rad(a + (90 * i) / n)), cy + r * Math.sin(rad(a + (90 * i) / n))]);
  return pts;
};

/** tapered stroke, thick end at a: brows, moustache halves */
const taper = (p: Pen, a: P2, b: P2, wa: number, wb: number, col = INK) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  p.poly([[a[0] + nx * wa / 2, a[1] + ny * wa / 2], [b[0] + nx * wb / 2, b[1] + ny * wb / 2],
    [b[0] - nx * wb / 2, b[1] - ny * wb / 2], [a[0] - nx * wa / 2, a[1] - ny * wa / 2]], col, 0);
  p.dot(a[0], a[1], wa / 2, col); p.dot(b[0], b[1], wb / 2, col);
};

// ---------------- contours ----------------
export type Blob = { a: number; b: number; nTop: number; nBot: number; egg: number; asym: number; rot: number; noise: number; seed: number };

/** superellipse "bean": separate crown / jaw exponents, egg taper (neg = narrower chin), one-side bulge, soft noise.
 *  Points run right -> down -> left -> up (clockwise on screen). */
export const blobPts = (cx: number, cy: number, B: Blob, n = 72): P2[] => {
  const ph = [rnd(B.seed, 11), rnd(B.seed, 12), rnd(B.seed, 13)].map((v) => v * Math.PI * 2);
  const pts: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? B.nTop : B.nBot);
    let X = Math.sign(c) * Math.abs(c) ** e;
    const Y = Math.sign(s) * Math.abs(s) ** e;
    X *= (1 + B.egg * Y) * (1 + B.asym * Math.sign(X));
    const r = 1 + B.noise * (Math.cos(2 * t + ph[0]) + 0.7 * Math.cos(3 * t + ph[1]) + 0.5 * Math.cos(4 * t + ph[2]));
    const x = B.a * X * r, y = B.b * Y * r;
    pts.push([cx + x * Math.cos(B.rot) - y * Math.sin(B.rot), cy + x * Math.sin(B.rot) + y * Math.cos(B.rot)]);
  }
  return pts;
};

/** measured head: H/W 0.94, slightly pointed crown (1.75), fuller jaw (2.3), chin taper -0.12, 8 % bulge to the facing side */
export const headBlob = (seed: number, a = 118, facing = 0): Blob => ({
  a, b: a * (0.94 + 0.08 * (rnd(seed, 1) - 0.5)),
  nTop: 1.75 + 0.3 * (rnd(seed, 2) - 0.5), nBot: 2.3 + 0.3 * (rnd(seed, 3) - 0.5),
  egg: -0.12 + 0.06 * (rnd(seed, 4) - 0.5),
  asym: (0.06 + 0.04 * rnd(seed, 5)) * (facing || (rnd(seed, 6) < 0.5 ? -1 : 1)),
  rot: rad(8 * (rnd(seed, 7) - 0.5)), noise: 0.008, seed,
});

/** thickest outline direction: away from the light, pulled toward the ground (64 deg measured for upper-left light) */
export const thickAngle = (light: number) => Math.atan2(-Math.sin(light) + 0.8, -Math.cos(light));
const DEF_LIGHT = rad(-120);

// ---------------- faces ----------------
export type Expr = "neutral" | "stern" | "grin" | "laugh" | "whistle" | "nervous" | "shock" | "relief" | "relief_open" | "dazed"
  | "pained" | "smile" | "smile_closed" | "lick";
type EyeK = "dot" | "small" | "lid" | "slit" | "happy" | "dash" | "squeeze" | "shock" | "shockHalf" | "spiral";
type MouthK = "dash" | "frown" | "smirk" | "smile" | "smileWide" | "grin" | "laugh" | "o" | "O" | "wave" | "teeth" | "lick";
/** eyes [back, front], brows [inner, outer] offsets in u (+ = down), mouth kind */
const FACE: Record<Expr, { eye: [EyeK, EyeK]; brow: [number, number]; mouth: MouthK }> = {
  neutral: { eye: ["lid", "lid"], brow: [0, -1], mouth: "dash" },
  stern: { eye: ["lid", "lid"], brow: [3, -2], mouth: "frown" },
  grin: { eye: ["happy", "happy"], brow: [-3, -3], mouth: "grin" },
  laugh: { eye: ["squeeze", "squeeze"], brow: [-4, -4], mouth: "laugh" },
  whistle: { eye: ["dash", "dash"], brow: [-2, -4], mouth: "o" },
  nervous: { eye: ["small", "small"], brow: [-3, 2], mouth: "wave" },
  shock: { eye: ["shock", "shock"], brow: [-7, -6], mouth: "O" },
  relief: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "smileWide" },
  relief_open: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "grin" },
  dazed: { eye: ["spiral", "spiral"], brow: [-3, 2], mouth: "wave" },
  pained: { eye: ["squeeze", "lid"], brow: [-3, 2], mouth: "teeth" },
  smile: { eye: ["dot", "dot"], brow: [0, -1], mouth: "smirk" },
  smile_closed: { eye: ["happy", "happy"], brow: [0, -1], mouth: "smile" },
  lick: { eye: ["dot", "dot"], brow: [0, -1], mouth: "lick" },
};
const halfLid = (k: EyeK): EyeK => (k === "dot" || k === "small" ? "lid" : k === "lid" ? "slit" : k === "shock" ? "shockHalf" : k);
const eyeKind = (k: EyeK, lid: number): EyeK =>
  lid >= 1 && k !== "happy" && k !== "squeeze" && k !== "spiral" ? "dash" : lid > 0 ? halfLid(k) : k;
const lidOf = (b: boolean | number | undefined) => (b === true ? 1 : Number(b) || 0);

let OJOS_GRANDES = false; // lo activa bodyFront con o.prota
let GAFAS: string | null = null; // color de la montura (pieza del armario)
const eye = (p: Pen, kind: EyeK, x: number, ey: number, u: number, side: number, look: number, skin: string) => {
  const lx = x + look * 3 * u, lw = 3.8 * u;
  if (OJOS_GRANDES && (kind === "dot" || kind === "small" || kind === "lid")) {
    // ojo grande como en los dibujos del usuario: blanco ovalado, pupila negra y brillo
    const rx = 9 * u, ry = 11 * u, pr = kind === "small" ? 3.2 * u : 4.4 * u;
    p.ell(x, ey - 2 * u, rx, ry, WHITE, 2.6 * u);
    const px = x + look * 3.5 * u + side * 0.8 * u, py = ey + (kind === "lid" ? 0.5 : -0.5) * u;
    p.dot(px, py, pr);
    p.dot(px + 1.6 * u, py - 1.8 * u, 1.3 * u, WHITE);
    if (kind === "lid") p.stroke([[x - rx + u, ey - 7 * u], [x + rx - u, ey - 7 * u]], 2.6 * u); // párpado tranquilo
    return;
  }
  switch (kind) {
    case "dot": p.ell(lx, ey, 3.8 * u, 5.5 * u, INK, 0); break;
    case "small": p.ell(lx, ey, 3 * u, 4.4 * u, INK, 0); break;
    case "lid": p.ell(lx, ey - u, 7 * u, 6 * u, INK, 0, 0, 180); p.stroke([[x - 9 * u, ey - u], [x + 9 * u, ey - u]], lw); break;
    case "slit": p.ell(lx, ey, 7 * u, 2.6 * u, INK, 0, 0, 180); p.stroke([[x - 9 * u, ey], [x + 9 * u, ey]], lw); break;
    case "happy": p.arc(x, ey + 3 * u, 8 * u, 6 * u, 200, 340, lw); break;
    case "dash": p.stroke([[x - 8.5 * u, ey], [x + 8.5 * u, ey]], lw); break;
    case "squeeze": p.stroke([[x + 6 * u * side, ey - 5 * u], [x - 6 * u * side, ey], [x + 6 * u * side, ey + 5 * u]], lw); break;
    case "shock": case "shockHalf":
      p.ell(x, ey, 11 * u, 11 * u, WHITE, 2.6 * u); p.dot(lx - side * 1.5 * u, ey + 1.5 * u, 3 * u);
      if (kind === "shockHalf") { p.ell(x, ey, 11 * u, 11 * u, skin, 0, 180, 360); p.stroke([[x - 11 * u, ey], [x + 11 * u, ey]], 2.6 * u); }
      break;
    default: {
      const s: P2[] = [];
      for (let t = 1; t < 15; t++) s.push([x + Math.cos(t * 0.9) * t * 0.55 * u, ey + Math.sin(t * 0.9) * t * 0.55 * u]);
      p.stroke(s, 2.4 * u);
    }
  }
};

/** open "D" mouth with a white teeth band (+ tongue) */
const dmouth = (p: Pen, mx: number, y: number, rx: number, ry: number, u: number, tongue = false) => {
  p.ell(mx, y, rx, ry, MOUTH, 0, 0, 180);
  p.clip([[mx - rx, y], [mx + rx, y], [mx + rx, y + 3 * u], [mx - rx, y + 3 * u]], () => p.ell(mx, y, rx, ry, WHITE, 0, 0, 180));
  if (tongue) p.ell(mx + 2 * u, y + 0.62 * ry, 0.4 * rx, 0.28 * ry, TONGUE, 0);
  p.ell(mx, y, rx, ry, null, 3 * u, 0, 180);
};

const mouth = (p: Pen, kind: MouthK, mx: number, my: number, u: number, k = 1) => {
  const mw = 4 * u;
  switch (kind) {
    case "dash": p.stroke([[mx - 5.5 * u * k, my], [mx + 5.5 * u * k, my - 0.8 * u]], mw); break;
    case "frown": p.arc(mx, my + 3 * u, 6.5 * u * k, 3.5 * u, 200, 340, mw); break;
    case "smirk": p.arc(mx + u, my - 3 * u, 7 * u * k, 4 * u, 10, 150, mw); break;
    case "smile": p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw); break;
    case "smileWide": p.arc(mx, my - 4 * u, 11 * u * k, 6 * u, 15, 165, mw); break;
    case "grin": dmouth(p, mx, my - u, 12 * u * k, 8 * u, u); break;
    case "laugh": dmouth(p, mx, my, 16 * u * k, 11 * u, u, true); break;
    case "o": p.ell(mx + 4 * u, my, 3.5 * u, 4 * u, MOUTH, 2.8 * u); break;
    case "O": p.ell(mx, my + 2 * u, 9 * u * k, 11 * u, MOUTH, 3.2 * u); break;
    case "wave": { const s: P2[] = []; for (let i = 0; i <= 12; i++) s.push([mx - 9 * u * k + i * 1.5 * u * k, my + 1.5 * u * Math.sin(i * 1.3)]); p.stroke(s, 3 * u); break; }
    case "teeth":
      p.poly([[mx - 12 * u * k, my - 4 * u], [mx + 12 * u * k, my - 4 * u], [mx + 11 * u * k, my + 4 * u], [mx - 11 * u * k, my + 4 * u]], WHITE, 3 * u);
      for (const j of [-1, 0, 1]) p.stroke([[mx + j * 6 * u * k, my - 4 * u], [mx + j * 6 * u * k, my + 4 * u]], 1.5 * u);
      break;
    case "lick": p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw); p.ell(mx + 6 * u * k, my + 3 * u, 3.6 * u, 4.6 * u, TONGUE, 2.4 * u); break;
  }
};

/** face v2 (front / 3-4). u = 1 % of the head path width W. Eyes 26u apart on the centre line, brows 20u up, mouth 20u
 *  down, everything slid toward the facing side. No blush, no catchlights. */
const faceFront = (p: Pen, cx: number, cy: number, W: number, expr: Expr, facing: number, look: number, lid: number, brim: boolean,
  skin: string, moustache?: string, stout = false) => {
  const u = W / 100, F = FACE[expr], fx = cx + 7 * u * facing;
  const ex = (F.eye[0] === "shock" ? 12 : 13) * u, ey = cy;
  for (const side of [-1, 1]) {
    const x = fx + side * ex;
    const kind = eyeKind(F.eye[(facing ? side === facing : side > 0) ? 1 : 0], lid);
    eye(p, kind, x, ey, u, side, look, skin);
    const [dI, dO] = F.brow, by = ey - (brim ? 17 : 20) * u;
    if (kind === "shock" || kind === "shockHalf") p.arc(x, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
    else taper(p, [x - side * 8.5 * u, by + dI * u], [x + side * 8.5 * u, by + dO * u], 5 * u, 2.5 * u);
  }
  if (GAFAS) { // gafas redondas sobre los ojos grandes
    for (const side of [-1, 1]) p.ell(fx + side * ex, ey - 2 * u, 12 * u, 12.5 * u, null, 2.4 * u, 0, 360, 0);
    p.stroke([[fx - ex + 12 * u, ey - 4 * u], [fx + ex - 12 * u, ey - 4 * u]], 2.2 * u, GAFAS);
    p.g.save(); p.g.strokeStyle = GAFAS;
    for (const side of [-1, 1]) { p.g.beginPath(); p.g.ellipse(fx + side * ex, ey - 2 * u, 12 * u, 12.5 * u, 0, 0, Math.PI * 2); p.g.lineWidth = 2.4 * u; p.g.stroke(); }
    p.g.restore();
  }
  const mx = cx + 8 * u * facing, my = cy + 20 * u;
  mouth(p, F.mouth, mx, my, u);
  if (moustache) for (const s of [-1, 1])
    taper(p, [mx + s * 1.5 * u, cy + 12.5 * u], [mx + s * (stout ? 19 : 15) * u, cy + (stout ? 10.5 : 15) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
  if (expr === "nervous") p.ell(cx + 40 * u * (facing || 1), cy - 22 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
};

/** profile face (facing screen-right): one eye, brow, nose tick, mouth near the front edge; no skin bump nose, no ear */
const faceSide = (p: Pen, hx: number, hy: number, W: number, expr: Expr, lid: number, brim: boolean, skin: string, moustache?: string, stout = false) => {
  const u = W / 100, F = FACE[expr], ex = hx + 27 * u, ey = hy;
  const kind = eyeKind(F.eye[1], lid);
  eye(p, kind, ex, ey, u, 1, 0.6, skin);
  const by = ey - (brim ? 17 : 20) * u, [dI, dO] = F.brow;
  if (kind === "shock" || kind === "shockHalf") p.arc(ex, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
  else taper(p, [ex + 8 * u, by + dI * u], [ex - 7 * u, by - u + dO * u], 5 * u, 2.5 * u);
  p.stroke([[hx + 44 * u, hy + 4 * u], [hx + 47.5 * u, hy + 9 * u], [hx + 43 * u, hy + 10 * u]], 3 * u);
  mouth(p, F.mouth, hx + 33 * u, hy + 21 * u, u, 0.62);
  if (moustache) taper(p, [hx + 41 * u, hy + 13.5 * u], [hx + 25 * u, hy + (stout ? 11.5 : 16) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
  if (expr === "nervous") p.ell(hx - 30 * u, hy - 24 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
};

// ---------------- hats ----------------
const BONNET = "#e9cf8f", BONNET_BRIM = "#d6b46a";
/** parts of a hat that sit behind the head (bonnet) */
const hatBehind = (p: Pen, o: Outfit, H: Blob, cx: number, hc: number, light: number, thick: number, ow: number, side: boolean) => {
  if (o.hat !== "bonnet") return;
  const bb = blobPts(cx - (side ? 12 : 0) * (H.a / 50), hc - 0.07 * 2 * H.b, { ...H, a: H.a * 1.17, b: H.b * 1.13, asym: 0, egg: 0.04, seed: H.seed + 3 });
  p.shadedFill(bb, BONNET, mul(BONNET, SH_CLOTH), light, H.a * 1.17);
  p.inkRing(bb, ow * 0.85, thick);
};

const hatOn = (p: Pen, o: Outfit, hp: P2[], H: Blob, cx: number, hc: number, light: number, seed: number, facing: number, side: boolean) => {
  const W = 2 * H.a, HH = 2 * H.b, u = W / 100, crown = hc - H.b, ow = 0.85 * 5 * u;
  const a = H.rot + rad(4 * (rnd(seed, 20) - 0.5)); // tilt with the head, +-2 deg extra
  const R = (pts: P2[]) => rotPts(pts, a, cx, hc);
  const sag = (yb: number, wb: number): P2[] => {
    const base: P2[] = [];
    for (let i = 0; i <= 12; i++) { const t = i / 12; base.push([cx + wb * (2 * t - 1), yb + 3 * u * (1 - (2 * t - 1) ** 2)]); }
    return base;
  };
  if (o.hat === "shako" || o.hat === "shako_tall") {
    const tall = o.hat === "shako_tall", yb = crown + 0.25 * HH, ht = (tall ? 0.66 : 0.56) * HH, wb = 46 * u, wt = 52 * u;
    const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
    p.shadedFill(body, "#3a3d47", "#24262d", light, wt, 0.4);
    if (tall) p.clip(body, () => p.band(R([[cx - wt - 5 * u, yb - ht + 0.07 * HH], [cx + wt + 5 * u, yb - ht + 0.07 * HH]]), "#e8c45a", 0.06 * HH, 1.5 * u));
    p.poly(body, null, ow);
    const deg = (a * 180) / Math.PI;
    if (side) {
      p.poly(R([[cx + 36 * u, yb - 1 * u], [cx + 60 * u, yb + 8 * u], [cx + 34 * u, yb + 6 * u]]), "#16171b", 2.5 * u);
      const [tx, ty] = R([[cx + 24 * u, yb - ht - 6 * u]])[0];
      p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
    } else {
      const [px, py] = R([[cx + 3 * u * facing, yb + 3 * u]])[0];
      p.ell(px, py, 34 * u, 0.045 * HH, "#16171b", 2.5 * u, 0, 180, deg); // peak
      const [bx, by] = R([[cx, yb - 0.45 * ht]])[0];
      p.ell(bx, by, 7 * u, 6 * u, tall ? "#e8c45a" : "#c9ccd2", 2 * u, 0, 360, deg); // badge plate
      p.arc(bx, by, 3.5 * u, 2.8 * u, 200, 500, 1.6 * u);
      const [tx, ty] = R([[cx, yb - ht - 6 * u]])[0];
      p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u); // green tuft
    }
  } else if (typeof o.hat === "string" && o.hat.startsWith("pelo:")) {
    // CATÁLOGO DE PELOS para el protagonista (elegir uno): rizos, tupe, despeinado, rapado.
    const estilo = o.hat.slice(5), A = H.a, B = H.b, col = o.hair ?? "#1f1c1e";
    const at = (deg: number, r: number): P2 => [cx + Math.cos(rad(deg)) * A * r, hc - Math.sin(rad(deg)) * B * r];
    const arr = (d: number) => Math.max(0, Math.sin(rad(d)));
    const gauss = (d: number, c: number, w: number) => Math.exp(-(((d - c) / w) ** 2));
    if (estilo === "corto") {
      // el «pelo-corto» del océano (src/bent/rig.tsx), pasado a esta cabeza: una sola pieza lisa pegada a la
      // cabeza, borde de la frente ondulado con un flequillo corto. Sencillo y limpio.
      const S = (x: number, y: number): P2 => [cx + (x / 104) * A, hc + (y / 104) * B];
      const q = (a: P2, c: P2, b: P2) => curve(a, [(a[0] + 2 * c[0] + b[0]) / 4, (a[1] + 2 * c[1] + b[1]) / 4], b, 12);
      const p0 = S(-110, -20), p1 = S(0, -134), p2 = S(110, -32), p3 = S(48, -80), p4 = S(-44, -84);
      const pts = R([...q(p0, S(-124, -136), p1), ...q(p1, S(124, -130), p2).slice(1), ...q(p2, S(92, -76), p3).slice(1),
        ...q(p3, S(0, -64), p4).slice(1), ...q(p4, S(-92, -72), p0).slice(1, -1)]);
      p.shadedFill(pts, col, mul(col, SH_FELT), light, A * 1.15, 0.35);
      p.poly(pts, null, ow);
      p.stroke(R(q(S(-70, -98), S(-30, -122), S(20, -122))), 3 * u, mix(col, "#ffffff", 0.3)); // brillo
      return;
    }
    const R0: Record<string, (d: number) => number> = {
      rizos: (d) => 1.1 + 0.16 * arr(d) + 0.07 * Math.abs(Math.sin(rad(d) * 10)),
      tupe: (d) => 1.05 + 0.1 * arr(d) + 0.36 * gauss(d, 72, 26),
      despeinado: (d) => 1.08 + 0.2 * arr(d) + 0.07 * Math.abs(Math.sin(rad(d) * 6.5 + 0.6)) ** 0.6 * arr(d),
      rapado: () => 1.035,
    };
    const rf = R0[estilo] ?? R0.despeinado;
    const out: P2[] = [];
    // los extremos del casco caen justo sobre la cabeza (sin hueco): el volumen se reduce a 0 cerca de las sienes
    const d0 = estilo === "despeinado" ? 172 : 144, d1 = estilo === "despeinado" ? 8 : 36;
    for (let d = d0; d >= d1; d -= 2) {
      const borde01 = Math.min(1, Math.min(d0 - d, d - d1) / 22), k = borde01 * borde01 * (3 - 2 * borde01);
      out.push(at(d, 1 + (rf(d) - 1) * k));
    }
    // nacimiento del pelo (de derecha a izquierda); la frente queda libre para las cejas
    const yh = estilo === "tupe" || estilo === "despeinado" ? 0.74 : 0.66;
    const borde: P2[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24, x = Math.cos(rad(d1)) - 2 * Math.cos(rad(d1)) * t;
      const xe = Math.cos(rad(d1)), ye = Math.sin(rad(d1)), w = 1 - (x / xe) ** 2;
      let y = ye + (yh - ye) * Math.sqrt(Math.max(0, w));
      if (estilo === "rizos") y -= 0.05 * Math.abs(Math.sin(t * Math.PI * 6));
      if (estilo === "despeinado") y -= 0.08 * Math.max(0, Math.sin(t * Math.PI * 4 + 0.4)) ** 2 * (t > 0.3 ? 1 : 0.3);
      borde.push([cx + x * A, hc - y * B]);
    }
    const pts = R([...out, ...borde]);
    const fill = estilo === "rapado" ? mix(col, "#fff6ec", 0.35) : col;
    p.shadedFill(pts, fill, mul(fill, SH_FELT), light, A * 1.2, 0.35);
    p.poly(pts, null, estilo === "rapado" ? ow * 0.8 : ow);
    const luz = mix(fill, "#ffffff", 0.3), veta = mix(fill, "#000000", 0.4);
    if (estilo === "rizos") for (let i = 0; i < 9; i++) {
      const d = 148 - i * 14.5, [x, y] = at(d, 0.98 + 0.08 * (i % 2));
      p.arc(x, y, 7 * u, 7 * u, 200, 470, 1.4 * u, veta);
    }
    if (estilo === "tupe") {
      p.stroke(R(curve([cx - 0.3 * A, hc - 0.74 * B], [cx - 0.05 * A, hc - 1.3 * B], [cx + 0.42 * A, hc - 1.38 * B], 10)), 1.6 * u, veta);
      p.stroke(R(curve([cx + 0.05 * A, hc - 0.74 * B], [cx + 0.2 * A, hc - 1.16 * B], [cx + 0.56 * A, hc - 1.2 * B], 10)), 1.6 * u, veta);
      p.stroke(R(curve([cx - 0.5 * A, hc - 1.0 * B], [cx - 0.1 * A, hc - 1.42 * B], [cx + 0.3 * A, hc - 1.46 * B], 10)), 3 * u, luz);
    }
    if (estilo === "despeinado") {
      for (const k of [-0.5, -0.17, 0.16, 0.46]) p.stroke(R(curve([cx + k * A, hc - 0.76 * B], [cx + (k + 0.04) * A, hc - 0.96 * B], [cx + (k + 0.16) * A, hc - 1.06 * B], 8)), 1.4 * u, veta);
      p.stroke(R(curve([cx - 0.6 * A, hc - 1.0 * B], [cx - 0.2 * A, hc - 1.22 * B], [cx + 0.2 * A, hc - 1.2 * B], 10)), 3 * u, luz);
    }
    if (estilo === "rapado") for (let i = 0; i < 26; i++) {
      const d = 150 - i * 4.6, [x, y] = at(d, 0.86 + 0.1 * rnd(seed, 70 + i));
      p.dot(x, y, 0.9 * u, veta);
    }
  } else if (o.hat === "mop") {
    // PELO NATURAL DEL PROTAGONISTA: volumen suave arriba con ondas leves, raya a la derecha y flequillo que cae en
    // diagonal hacia la izquierda; tapa un poco las sienes. Sombra pintada, contorno grueso-fino y mechas suaves.
    const A = H.a, B = H.b;
    const at = (deg: number, r: number): P2 => [cx + Math.cos(rad(deg)) * A * r, hc - Math.sin(rad(deg)) * B * r];
    const out: P2[] = [];
    for (let d = 194; d >= -8; d -= 4) { // casco exterior con ondas suaves (más volumen arriba)
      const arriba = Math.max(0, Math.sin(rad(d)));
      const r = 1.06 + 0.24 * arriba ** 1.5 + 0.03 * Math.sin(rad(d) * 7 + rnd(seed, 60) * 6) * arriba;
      out.push(at(d, r));
    }
    // borde de abajo: sien derecha -> raya -> flequillo en diagonal -> sien izquierda
    const raya: P2 = [cx + 0.38 * A, hc - 0.86 * B];
    const borde: P2[] = [
      ...curve(at(-8, 1.0), [cx + 0.84 * A, hc - 0.58 * B], raya, 8),
      ...curve(raya, [cx + 0.05 * A, hc - 0.8 * B], [cx - 0.22 * A, hc - 0.66 * B], 8).slice(1),
      ...curve([cx - 0.22 * A, hc - 0.66 * B], [cx - 0.3 * A, hc - 0.74 * B], [cx - 0.5 * A, hc - 0.62 * B], 6).slice(1),
      ...curve([cx - 0.5 * A, hc - 0.62 * B], [cx - 0.64 * A, hc - 0.68 * B], [cx - 0.82 * A, hc - 0.42 * B], 6).slice(1),
      ...curve([cx - 0.82 * A, hc - 0.42 * B], [cx - 0.98 * A, hc - 0.24 * B], at(194, 1.06), 6).slice(1),
    ];
    const pts = R([...out, ...borde]);
    const col = o.hair ?? "#2a2320";
    p.shadedFill(pts, col, mul(col, SH_FELT), light, A * 1.2, 0.35);
    p.poly(pts, null, ow);
    // mechas: salen de la raya y siguen el peinado
    const veta = mix(col, "#000000", 0.35), luz = mix(col, "#ffffff", 0.28);
    p.stroke(R(curve(raya, [cx + 0.1 * A, hc - 1.16 * B], [cx - 0.66 * A, hc - 0.96 * B], 10)), 1.6 * u, veta);
    p.stroke(R(curve(raya, [cx - 0.02 * A, hc - 0.96 * B], [cx - 0.4 * A, hc - 0.76 * B], 10)), 1.4 * u, veta);
    p.stroke(R(curve(raya, [cx + 0.68 * A, hc - 1.08 * B], [cx + 0.9 * A, hc - 0.62 * B], 8)), 1.4 * u, veta);
    p.stroke(R(curve([cx - 0.7 * A, hc - 1.08 * B], [cx - 0.3 * A, hc - 1.3 * B], [cx + 0.1 * A, hc - 1.28 * B], 10)), 3 * u, luz);
  } else if (o.hat === "cap" || o.hat === "hair") {
    const cut = crown + (o.hat === "cap" ? 0.3 : 0.42) * HH;
    const keep = (x: number, y: number) => y < cut || (side && o.hat === "hair" && x < cx - 6 * u && y < hc + 0.42 * H.b);
    // start the arc at the first kept point after a dropped one, so the kept run is contiguous and the cut closes it
    const n = hp.length, startIdx = Math.max(0, hp.findIndex(([x, y], i) => keep(x, y) && !keep(hp[(i + n - 1) % n][0], hp[(i + n - 1) % n][1])));
    const arc = [...hp.slice(startIdx), ...hp.slice(0, startIdx)].filter(([x, y]) => keep(x, y))
      .map(([x, y]) => [cx + (x - cx) * 1.03, hc + (y - hc) * 1.03] as P2);
    if (arc.length < 3) return;
    if (o.hat === "hair") { // scalloped lower edge
      const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0];
      for (let i = 1; i < 6; i++) arc.push([x0 + ((x1 - x0) * i) / 6, y0 + ((y1 - y0) * i) / 6 + (i % 2 ? 4 * u : 0)]);
    }
    const col = o.hat === "cap" ? o.cap! : o.hair!;
    p.shadedFill(arc, col, mul(col, SH_FELT), light, H.a, 0.35);
    p.poly(arc, null, ow);
    if (o.hat === "hair") {
      const s = side ? -1 : facing || 1;
      p.stroke([[cx + s * 10 * u, cut - 30 * u], [cx + s * 2 * u, cut - 12 * u]], 1.2 * u);
    }
    if (o.hat === "cap") {
      const deg = (a * 180) / Math.PI;
      if (side) p.poly(R([[cx + 40 * u, cut - 2 * u], [cx + 74 * u, cut + 4 * u], [cx + 40 * u, cut + 6 * u]]), shade(col, 0.8), ow);
      else {
        const s = facing || (rnd(seed, 21) < 0.5 ? -1 : 1), [px, py] = R([[cx + s * 4 * u, cut + 1.5 * u]])[0];
        p.ell(px, py, 32 * u, 0.06 * HH, shade(col, 0.8), ow, 0, 180, deg);
      }
    }
  } else if (o.hat === "tophat") {
    const yb = crown + 0.22 * HH, ht = 0.8 * HH, wb = 0.31 * W, wt = 0.33 * W, col = "#2e2a36";
    const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
    p.shadedFill(body, col, mul(col, SH_FELT), light, wt, 0.4);
    p.clip(body, () => p.band(R([[cx - wt - 4 * u, yb - 0.13 * HH], [cx + wt + 4 * u, yb - 0.13 * HH]]), shade(o.jacket, 0.9), 0.14 * HH, 0.8 * u));
    p.poly(body, null, ow);
    const [bx, by] = R([[cx, yb + 1 * u]])[0];
    p.ell(bx, by, 0.45 * W, 0.05 * HH, "#1d1b22", ow, 0, 360, (a * 180) / Math.PI);
  } else if (o.hat === "bonnet") {
    const [bx, by] = R([[cx + (side ? 6 * u : 0), crown + 0.16 * HH]])[0];
    p.arc(bx, by, 0.5 * W, 0.2 * HH, 200, 340, 7 * u, BONNET_BRIM);
    p.arc(bx, by, 0.5 * W + 3.5 * u, 0.2 * HH + 3.5 * u, 200, 340, 1.2 * u);
    const cy = hc + H.b * 0.98;
    p.stroke([[cx - 14 * u, cy - 4 * u], [cx, cy + 2 * u], [cx + 14 * u, cy - 4 * u]], 2 * u, BONNET_BRIM);
  }
};

// ---------------- bodies ----------------
export type Arms = [P2[], P2[]];
/** held prop; for the hammer the number is the strike 0 (raised) .. 1 (struck) */
export type Prop = null | "icecream" | "shako" | ["hammer", number] | ["hacha", number]
  | { cosa: "fregona" | "telefono" | "carta" | "maleta" | "papeles" | "billete" };

/** imperdible (abrigo de Ronald) */
const imperdible = (p: Pen, x: number, y: number, u: number, ang: number) => {
  const c = Math.cos(ang), s = Math.sin(ang), L = 13 * u;
  const A: P2 = [x - c * L, y - s * L], B: P2 = [x + c * L, y + s * L];
  p.stroke([A, B], 2.6 * u, INK); p.stroke([A, B], 1.4 * u, "#d8dde2");
  p.stroke([[A[0] - s * 3 * u, A[1] + c * 3 * u], [B[0] - s * 3 * u, B[1] + c * 3 * u]], 1.2 * u, "#9aa1a8");
  p.ell(B[0], B[1], 3 * u, 3 * u, "#d8dde2", 1.2 * u);
  p.ell(A[0], A[1], 2.6 * u, 3.4 * u, "#e0b84a", 1.2 * u);
};

/** objeto en la mano derecha (hx, hy) — dibujaMano pinta el brazo y la mano encima o debajo según el objeto */
const cosaEnMano = (p: Pen, cosa: string, hx: number, hy: number, u: number, sole: number, dibujaMano: () => void) => {
  if (cosa === "fregona") {
    p.band([[hx + 2 * u, hy - 95 * u], [hx + 6 * u, sole - 22 * u]], "#b98a56", 4.5 * u, 1.4 * u, "round");
    const my = sole - 6 * u, mx = hx + 6 * u;
    for (let i = -6; i <= 6; i++) p.stroke([[mx + i * 1.2 * u, my - 18 * u], [mx + i * 3.4 * u, my + 3 * u]], 3.6 * u, i % 2 ? "#d9d4c4" : "#c4bea9");
    p.poly([[mx - 10 * u, my - 24 * u], [mx + 10 * u, my - 24 * u], [mx + 8 * u, my - 15 * u], [mx - 8 * u, my - 15 * u]], "#5f86b0", 1.6 * u);
    dibujaMano();
  } else if (cosa === "maleta") {
    dibujaMano();
    p.poly([[hx - 22 * u, hy + 6 * u], [hx + 22 * u, hy + 6 * u], [hx + 22 * u, hy + 40 * u], [hx - 22 * u, hy + 40 * u]], "#7a5232", 2 * u);
    p.stroke([[hx - 22 * u, hy + 20 * u], [hx + 22 * u, hy + 20 * u]], 1.5 * u, "#4e3320");
  } else {
    dibujaMano();
    if (cosa === "telefono") {
      p.poly([[hx - 9 * u, hy - 30 * u], [hx + 9 * u, hy - 30 * u], [hx + 9 * u, hy + 4 * u], [hx - 9 * u, hy + 4 * u]], "#2a2830", 2 * u);
      p.poly([[hx - 6.5 * u, hy - 27 * u], [hx + 6.5 * u, hy - 27 * u], [hx + 6.5 * u, hy] , [hx - 6.5 * u, hy]], "#9fd4c9", 0);
    } else if (cosa === "carta") {
      p.poly([[hx - 20 * u, hy - 26 * u], [hx + 20 * u, hy - 26 * u], [hx + 20 * u, hy + 2 * u], [hx - 20 * u, hy + 2 * u]], "#f4f0e4", 2 * u);
      p.stroke([[hx - 20 * u, hy - 26 * u], [hx, hy - 12 * u], [hx + 20 * u, hy - 26 * u]], 1.6 * u);
      p.dot(hx, hy - 12 * u, 3 * u, "#b8383a");
    } else if (cosa === "papeles" || cosa === "billete") {
      const col = cosa === "billete" ? "#9cc08a" : "#efe6cc";
      p.poly([[hx - 24 * u, hy - 22 * u], [hx + 24 * u, hy - 26 * u], [hx + 26 * u, hy + 2 * u], [hx - 22 * u, hy + 4 * u]], col, 2 * u);
      p.stroke([[hx - 16 * u, hy - 14 * u], [hx + 14 * u, hy - 16 * u]], 1.4 * u, "#8a7a5a");
      p.stroke([[hx - 16 * u, hy - 6 * u], [hx + 8 * u, hy - 7 * u]], 1.4 * u, "#8a7a5a");
    }
    p.ell(hx, hy + 2 * u, 8 * u, 9 * u, "#ffffff", 2.4 * u); // la mano encima del objeto
  }
};

const BUILD: Record<Build, { a: number; torso: number; legs: number; tw: number }> = {
  adult: { a: 118, torso: 1.1, legs: 1.4, tw: 0.8 },
  stout: { a: 118, torso: 1.15, legs: 1.32, tw: 0.92 },
  kid: { a: 112, torso: 0.85, legs: 1.0, tw: 0.72 },
};

export type FrontOpts = {
  phase?: number; expr?: Expr; mode?: "march" | "stroll" | "stand" | "sit" | "fall"; look?: number; blink?: boolean | number; lift?: number;
  prop?: Prop; tilt?: number; headTilt?: number; wave?: number;
  /** GESTO de brazos (motor largo): postura a la que van los dos brazos; `poseK` 0→1 mezcla desde los brazos caídos */
  pose?: Gesto; poseK?: number;
  /** canvas angle the key light comes FROM (painted crescent + thick outline side) */
  light?: number; facing?: -1 | 0 | 1; seed?: number;
};

const footStroke = (p: Pen, a: P2, b: P2, w: number, col: string) => {
  if (col !== INK) p.stroke([a, b], w + 3, INK);
  p.stroke([a, b], w, col);
};

/** ROPA CON TEXTURA (especie del canal): trama de tela, motas, cuello redondo, pliegues y dobladillo.
 *  Se dibuja recortada dentro del torso. */
const ropaConTextura = (p: Pen, o: Outfit, cx: number, top: number, bot: number, a: number, u: number, seed: number) => {
  const col = o.jacket, g = p.g, oscuro = mix(col, "#000000", 0.28), claro = mix(col, "#ffffff", 0.16);
  g.save();
  g.globalAlpha = 0.16; // trama de tela: dos direcciones muy suaves
  for (let k = -40; k < 40; k++) {
    const x = cx + k * 3.2 * u;
    p.stroke([[x - 1.6 * a, top - 10 * u], [x + 1.6 * a, bot + 10 * u]], 0.7 * u, claro);
    p.stroke([[x + 1.6 * a, top - 10 * u], [x - 1.6 * a, bot + 10 * u]], 0.6 * u, oscuro);
  }
  g.globalAlpha = 0.35; // motas del tejido
  for (let i = 0; i < 160; i++) {
    const x = cx + (rnd(seed, 300 + i) * 2 - 1) * 1.1 * a, y = top + rnd(seed, 500 + i) * (bot - top);
    p.dot(x, y, (0.5 + rnd(seed, 700 + i) * 0.7) * u, i % 2 ? claro : oscuro);
  }
  g.globalAlpha = 0.55; // pliegues desde las axilas y en la cintura
  for (const s of [-1, 1]) {
    p.stroke(curve([cx + s * 0.72 * a, top + 0.18 * (bot - top)], [cx + s * 0.5 * a, top + 0.45 * (bot - top)], [cx + s * 0.62 * a, top + 0.72 * (bot - top)], 8), 1.6 * u, oscuro);
    p.stroke(curve([cx + s * 0.2 * a, bot - 0.2 * (bot - top)], [cx + s * 0.32 * a, bot - 0.14 * (bot - top)], [cx + s * 0.46 * a, bot - 0.17 * (bot - top)], 6), 1.4 * u, oscuro);
  }
  g.globalAlpha = 1;
  // cuello redondo (ribete) si no lleva cuello de camisa; y dobladillo
  if (!o.cuelloCamisa) {
    p.stroke(curve([cx - 0.42 * a, top + 2 * u], [cx, top + 9 * u], [cx + 0.42 * a, top + 2 * u], 10), 3 * u, oscuro);
    p.stroke(curve([cx - 0.38 * a, top + 4.5 * u], [cx, top + 11 * u], [cx + 0.38 * a, top + 4.5 * u], 10), 1.2 * u, claro);
  } else p.stroke([[cx, top + 10 * u], [cx, top + 0.62 * (bot - top)]], 1.4 * u, oscuro); // tapeta de la camisa
  const h = bot - top;
  if (o.bolsillo) { // bolsillo de parche en el pecho, con pespunte
    const bx = cx + 0.4 * a, by = top + 0.22 * h, bw = 9.5 * u, bh = 11 * u;
    const bol: P2[] = [[bx - bw, by], [bx + bw, by], [bx + bw, by + bh - 2 * u], [bx, by + bh + 1.5 * u], [bx - bw, by + bh - 2 * u]];
    p.poly(bol, mix(col, "#000000", 0.1), 1.5 * u);
    g.setLineDash([1.6 * u, 1.4 * u]);
    p.stroke([[bx - bw + 1.6 * u, by + 2 * u], [bx + bw - 1.6 * u, by + 2 * u]], 0.8 * u, claro);
    g.setLineDash([]);
  }
  if (o.cinturon) { // cinturón con hebilla
    const y = bot - 0.2 * h;
    p.band([[cx - 1.4 * a, y], [cx + 1.4 * a, y]], o.cinturon, 6 * u, 1.4 * u);
    p.poly([[cx - 4.5 * u, y - 4 * u], [cx + 4.5 * u, y - 4 * u], [cx + 4.5 * u, y + 4 * u], [cx - 4.5 * u, y + 4 * u]], "#d9b45a", 1.4 * u);
    p.poly([[cx - 2 * u, y - 1.6 * u], [cx + 2 * u, y - 1.6 * u], [cx + 2 * u, y + 1.6 * u], [cx - 2 * u, y + 1.6 * u]], o.cinturon, 0.9 * u);
  }
  p.stroke(curve([cx - 1.2 * a, bot - 7 * u], [cx, bot - 3 * u], [cx + 1.2 * a, bot - 7 * u], 10), 1.8 * u, oscuro);
  g.restore();
};

/** PIEZAS DEL ARMARIO sobre el torso: delantal, traje (chaqueta abierta con solapas y camisa) y corbata. */
const piezasTorso = (p: Pen, o: Outfit, cx: number, top: number, bot: number, a: number, u: number) => {
  const h = bot - top;
  if (o.delantal) {
    const d = o.delantal, y0 = top + 0.3 * h;
    p.stroke([[cx - 0.32 * a, y0], [cx - 0.12 * a, top + 2 * u]], 2.4 * u, d);
    p.stroke([[cx + 0.32 * a, y0], [cx + 0.12 * a, top + 2 * u]], 2.4 * u, d);
    p.poly([[cx - 0.4 * a, y0], [cx + 0.4 * a, y0], [cx + 0.62 * a, bot + 10 * u], [cx - 0.62 * a, bot + 10 * u]], d, 1.8 * u);
    p.poly([[cx - 0.2 * a, y0 + 0.2 * h], [cx + 0.2 * a, y0 + 0.2 * h], [cx + 0.2 * a, y0 + 0.36 * h], [cx - 0.2 * a, y0 + 0.36 * h]], mix(d, "#000000", 0.1), 1.3 * u);
  }
  if (o.traje) {
    const vy = top + 0.5 * h, vw = 0.36 * a;
    p.poly([[cx - vw, top - 4 * u], [cx + vw, top - 4 * u], [cx, vy]], o.traje, 0); // camisa que asoma
    const sol = mix(o.jacket, "#000000", 0.22);
    for (const sd of [-1, 1]) { // solapas
      p.poly([[cx + sd * vw, top - 2 * u], [cx + sd * (vw + 0.16 * a), top + 0.12 * h], [cx + sd * 0.12 * a, vy - 2 * u], [cx, vy]], sol, 1.5 * u);
    }
    for (const k of [0.6, 0.76]) { p.dot(cx, top + k * h, 2.2 * u, INK); p.dot(cx, top + k * h, 1.5 * u, mix(o.jacket, "#000000", 0.4)); }
  }
  if (o.imperdibles) { imperdible(p, cx + 0.1 * a, top + 0.62 * h, u, -0.3); imperdible(p, cx - 0.45 * a, top + 0.3 * h, u, 0.4); }
  if (o.corbata) {
    const c = o.corbata, y1 = top + (o.traje ? 0.5 : 0.6) * h;
    p.poly([[cx - 3 * u, top + 2 * u], [cx + 3 * u, top + 2 * u], [cx + 2 * u, top + 7 * u], [cx - 2 * u, top + 7 * u]], c, 1.3 * u);
    p.poly([[cx - 2 * u, top + 7 * u], [cx + 2 * u, top + 7 * u], [cx + 4.5 * u, y1 - 4 * u], [cx, y1], [cx - 4.5 * u, y1 - 4 * u]], c, 1.3 * u);
  }
};

/** Cabeza de MONEDA: canto estriado, aro interior en relieve y brillo arriba a la izquierda. */
const coinHead = (p: Pen, H: Blob, cx: number, hc: number, gold: string, seed: number) => {
  const u = (2 * H.a) / 100, dark = mul(gold, [0.78, 0.62, 0.42]), lite = mix(gold, "#ffffff", 0.55);
  const hp = blobPts(cx, hc, H, 96);
  hp.forEach(([x, y], i) => { // canto estriado
    if (i % 2) return;
    const k = 0.9;
    p.stroke([[x, y], [cx + (x - cx) * k, hc + (y - hc) * k]], 1.5 * u, dark);
  });
  const inner = blobPts(cx, hc, { ...H, a: H.a * 0.84, b: H.b * 0.84 }, 72);
  p.stroke([...inner, inner[0]], 2.4 * u, dark); // aro en relieve: sombra
  p.stroke(inner.slice(34, 58).map(([x, y]) => [x + 0.8 * u, y + 0.8 * u] as P2), 1.4 * u, lite); // y su luz
  const shine = blobPts(cx, hc, { ...H, a: H.a * 0.7, b: H.b * 0.7 }, 72).slice(40, 52);
  p.stroke(shine, 3.2 * u, lite); // brillo
};

/** Gestos de brazos. Cada uno se elige por lo que dice la voz (ver `docs/edicion.md`). */
export const GESTOS = ["jarras", "cruzados", "pensar", "cabeza", "encoge", "celebra", "explica", "para", "pulgar", "cara",
  "apunta", "cuenta", "abre", "puno", "rasca"] as const;
export type Gesto = (typeof GESTOS)[number];

export const bodyFront = (p: Pen, o: Outfit, opts: FrontOpts) => {
  const { phase = 0, expr = "neutral", mode = "march", look = 0, blink = false, lift = 60, prop = null, tilt = 0, headTilt = 0, wave,
    light = DEF_LIGHT, facing = 0, seed = 1, pose, poseK = 1 } = opts;
  const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
  const H = headBlob(seed, Bd.a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const tall = (1 + Bd.torso + Bd.legs) * HH, sole = 975;
  // body bob 5 % (march) / 3 % (stroll) of the height, lowest at contact (phase 0 and 0.5)
  const bob = mode === "march" ? 0.025 * tall * Math.cos(2 * two * phase) : mode === "stroll" ? 0.015 * tall * Math.cos(2 * two * phase) : 0;
  const torsoBot = mode === "sit" ? sole - 0.2 * HH : sole - Bd.legs * HH + bob;
  const chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hipY = torsoBot - 0.12 * HH;
  const thick = thickAngle(light), ow = 5 * u;
  const legCol = mix(o.pants, INK, 0.55), armCol = mix(o.jacket, INK, 0.5), footCol = o.boots;
  const legW = 5.8 * u, footW = 7.5 * u;
  // ---- legs + feet (not rotated) ----
  p.rot = null;
  if (mode === "sit") {
    for (const side of [-1, 1]) {
      const h: P2 = [300 + side * 15 * u, hipY], k: P2 = [300 + side * 36 * u, hipY + 0.2 * HH], f: P2 = [300 + side * 44 * u, sole - 8 * u];
      p.stroke(curve(h, k, f), legW, legCol);
      footStroke(p, [f[0] - side * 2 * u, f[1]], [f[0] + side * 12 * u, f[1] - 5 * u], footW, footCol);
    }
  } else if (mode === "fall") {
    const legs: [P2, P2, P2][] = [
      [[300 - 15 * u, hipY], [300 - 46 * u, hipY + 0.5 * HH], [300 - 70 * u, hipY + 0.72 * HH]],
      [[300 + 15 * u, hipY], [300 + 50 * u, hipY + 0.45 * HH], [300 + 76 * u, hipY + 0.22 * HH]],
    ];
    legs.forEach(([h, k, f], i) => {
      p.stroke(curve(h, k, f), legW, legCol);
      footStroke(p, f, [f[0] + (i ? 14 : -14) * u, f[1] + (i ? -6 : 4) * u], footW, footCol);
    });
  } else if (o.dress) {
    for (const side of [-1, 1]) {
      const fx = 300 + side * 12 * u, fy = sole - 4 * u;
      p.stroke([[fx, sole - 0.4 * HH], [fx + side * u, fy]], legW, legCol);
      footStroke(p, [fx - side * 3 * u, fy], [fx + side * 12 * u, fy + u], footW, footCol);
    }
  } else {
    const L = mode === "march" ? lift * 1.25 : mode === "stroll" ? lift * 0.55 : 0;
    for (const [side, ph] of [[-1, 0], [1, 0.5]] as const) {
      const up = Math.max(0, Math.sin(two * (phase + ph))) * L;
      const hx = 300 + side * 15 * u, fx = 300 + side * 22 * u, fy = sole - 4 * u - up;
      const k: P2 = [(hx + fx) / 2 + side * (1.5 * u + up * 0.16), (hipY + fy) / 2 - up * 0.08];
      p.stroke(curve([hx, hipY], k, [fx, fy]), legW, legCol);
      footStroke(p, [fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u], footW, footCol);
    }
  }
  if (o.abrigo && mode !== "sit" && mode !== "fall") { // faldón del abrigo hasta las rodillas
    const y0 = torsoBot - 0.25 * HH, y1 = hipY + 0.62 * HH, w0 = 0.42 * W, w1 = 0.5 * W;
    const fal: P2[] = [[300 - w0, y0], [300 + w0, y0], [300 + w1, y1], [300 + 4 * u, y1 + 2 * u], [300 - w1, y1]];
    p.gradFill(fal, o.jacket, mul(o.jacket, SH_CLOTH), light);
    p.poly(fal, null, ow * 0.9);
    p.stroke([[300 + 2 * u, y0 + 6 * u], [300 + 4 * u, y1]], 1.6 * u, mix(o.jacket, "#000000", 0.35));
    if (o.imperdibles) imperdible(p, 300 - 0.3 * W, y0 + 0.3 * HH, u, 0.5);
  }
  // ---- upper body: rotates about the hips (tilt + a small weight-shift sway on every step) ----
  const sway = mode === "march" ? 1.6 * Math.sin(two * phase) : mode === "stroll" ? 1.0 * Math.sin(two * phase) : 0;
  const A = tilt + sway;
  p.rot = A ? [rad(A), 300, hipY] : null;
  const dress = !!o.dress && mode !== "sit" && mode !== "fall";
  const T: Blob = { a: ((Bd.tw / 2) * W) / 1.06, b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.6, egg: o.build === "stout" ? 0.17 : 0.12,
    asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = 300 + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const sh = (side: number): P2 => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
  const hang = (side: number, fwd: number): [P2, P2, P2] => {
    const S = sh(side), ex = tcx + side * (1.12 * T.a + 4 * u);
    const hx = ex + side * 3 * u - side * 6 * u * Math.max(0, fwd) + side * 4 * u * Math.max(0, -fwd);
    return [S, [ex, S[1] + 0.48 * HH], [hx, chin + 1.04 * HH - Math.abs(fwd) * 9 * u]];
  };
  const sw = mode === "march" || mode === "stroll" ? Math.sin(two * phase) : 0;
  // rifle at the order: butt by the right hip, held by the hanging right hand, muzzle past the crown
  const R0: P2 = [300 + 47 * u, torsoBot + 0.12 * HH], R1: P2 = [300 + 64 * u, crown - 0.32 * HH];
  const rifle = !!o.rifle && (mode === "march" || mode === "stand" || mode === "stroll");
  type Arm = { pts: [P2, P2, P2]; front: boolean };
  const arms: Arm[] = [];
  if (mode === "sit") for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.1 * T.a + 6 * u), sh(side)[1] + 0.4 * HH], [tcx + side * (1.2 * T.a + 10 * u), torsoBot + 0.04 * HH]], front: false });
  else if (mode === "fall") for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.15 * T.a + 12 * u), sh(side)[1] - 0.25 * HH], [tcx + side * (1.3 * T.a + 24 * u), sh(side)[1] - 0.68 * HH]], front: false });
  else {
    arms.push({ pts: prop === "shako" ? hang(-1, 0) : hang(-1, -sw), front: false });
    if (rifle) {
      const G = lerp2(R0, R1, 0.1);
      arms.push({ pts: [sh(1), [tcx + 1.12 * T.a + 5 * u, sh(1)[1] + 0.45 * HH], G], front: false });
    } else if (wave !== undefined) {
      const S = sh(1);
      arms.push({ pts: [S, [tcx + 1.1 * T.a + 10 * u + 3 * u * wave, S[1] - 0.22 * HH], [tcx + 1.18 * T.a + 16 * u + 12 * u * wave, S[1] - 0.6 * HH]], front: false });
    } else if (prop === "icecream") {
      const S = sh(1);
      arms.push({ pts: [S, [tcx + 1.05 * T.a + 4 * u, S[1] + 0.45 * HH], [tcx + 0.5 * T.a, S[1] + 0.4 * HH]], front: true });
    } else if (prop && typeof prop === "object" && !Array.isArray(prop)) {
      const S = sh(1);
      if (prop.cosa === "fregona" || prop.cosa === "maleta") arms.push({ pts: hang(1, 0), front: true });
      else arms.push({ pts: [S, [tcx + 1.05 * T.a + 4 * u, S[1] + 0.45 * HH], [tcx + 0.45 * T.a, S[1] + 0.32 * HH]], front: true });
    } else if (Array.isArray(prop)) {
      const S = sh(1), k = clamp(prop[1], 0, 1);
      const E = lerp2([tcx + 1.1 * T.a + 10 * u, S[1] - 0.15 * HH], [tcx + 1.2 * T.a + 10 * u, S[1] + 0.3 * HH], k);
      const Hd = lerp2([tcx + 1.15 * T.a + 14 * u, S[1] - 0.55 * HH], [tcx + 1.45 * T.a + 22 * u, S[1] + 0.35 * HH], k);
      arms.push({ pts: [S, E, Hd], front: true });
    } else arms.push({ pts: hang(1, sw), front: false });
  }
  // ---- GESTO: los dos brazos van a una postura (mezcla suave desde los brazos caídos) ----
  const sobre: Arm[] = []; // brazos que van DELANTE de la cabeza (manos en la cara o en la cabeza)
  if (pose && mode !== "fall" && !rifle) {
    const k = clamp(poseK, 0, 1), Sy = sh(1)[1], hb = H.b;
    const P = (side: number, e: P2, h: P2): [P2, P2, P2] => [sh(side), e, h];
    const lado = (s: number) => tcx + s * T.a;
    type Obj = { r?: [P2, P2, P2]; l?: [P2, P2, P2]; rF?: boolean; lF?: boolean; rO?: boolean; lO?: boolean };
    const dir = facing === -1 ? -1 : 1;
    const ob: Obj = (() => {
      switch (pose) {
        case "jarras": return { r: P(1, [lado(1.35) + 10 * u, Sy + 0.36 * HH], [lado(0.92), torsoBot - 0.28 * HH]), l: P(-1, [lado(-1.35) - 10 * u, Sy + 0.36 * HH], [lado(-0.92), torsoBot - 0.28 * HH]), rF: true, lF: true };
        case "cruzados": return { r: P(1, [lado(1.05), Sy + 0.42 * HH], [lado(-0.42), Sy + 0.3 * HH]), l: P(-1, [lado(-1.05), Sy + 0.46 * HH], [lado(0.42), Sy + 0.36 * HH]), rF: true, lF: true };
        case "pensar": return { r: P(1, [lado(1.15) + 4 * u, Sy + 0.42 * HH], [300 + 0.22 * H.a, chin + 3 * u]), l: P(-1, [lado(-1.05), Sy + 0.42 * HH], [lado(0.35), Sy + 0.44 * HH]), rO: true, lF: true };
        case "rasca": return { r: P(1, [lado(1.3) + 16 * u, Sy - 0.2 * HH], [300 + 0.55 * H.a, hc - 0.7 * hb]), rO: true };
        case "cabeza": return { r: P(1, [lado(1.3) + 16 * u, Sy - 0.18 * HH], [300 + 0.72 * H.a, hc - 0.5 * hb]), l: P(-1, [lado(-1.3) - 16 * u, Sy - 0.18 * HH], [300 - 0.72 * H.a, hc - 0.5 * hb]), rO: true, lO: true };
        case "cara": return { r: P(1, [lado(1.1) + 6 * u, Sy + 0.3 * HH], [300 + 0.12 * H.a, hc + 0.08 * hb]), rO: true };
        case "encoge": return { r: P(1, [lado(1.32) + 12 * u, Sy + 0.3 * HH], [lado(1.62) + 26 * u, Sy + 0.06 * HH]), l: P(-1, [lado(-1.32) - 12 * u, Sy + 0.3 * HH], [lado(-1.62) - 26 * u, Sy + 0.06 * HH]) };
        case "celebra": return { r: P(1, [lado(1.22) + 16 * u, Sy - 0.3 * HH], [lado(1.5) + 30 * u, Sy - 0.78 * HH]), l: P(-1, [lado(-1.22) - 16 * u, Sy - 0.3 * HH], [lado(-1.5) - 30 * u, Sy - 0.78 * HH]) };
        case "puno": return { r: P(1, [lado(1.25) + 18 * u, Sy - 0.05 * HH], [lado(1.15) + 14 * u, Sy - 0.62 * HH]) };
        case "explica": return { r: P(1, [lado(1.15) + 8 * u, Sy + 0.42 * HH], [lado(1.42) + 22 * u, Sy + 0.26 * HH]), rF: true };
        case "abre": return { r: P(1, [lado(1.3) + 14 * u, Sy + 0.42 * HH], [lado(1.85) + 34 * u, Sy + 0.62 * HH]), l: P(-1, [lado(-1.3) - 14 * u, Sy + 0.42 * HH], [lado(-1.85) - 34 * u, Sy + 0.62 * HH]) };
        case "para": return { r: P(1, [lado(1.12) + 6 * u, Sy + 0.28 * HH], [lado(0.72), Sy - 0.04 * HH]), rF: true };
        case "pulgar": return { r: P(1, [lado(1.2) + 10 * u, Sy + 0.36 * HH], [lado(1.3) + 16 * u, Sy + 0.04 * HH]), rF: true };
        case "apunta": { const s = dir; return s > 0 ? { r: P(1, [lado(1.2) + 22 * u, Sy + 0.04 * HH], [lado(1.25) + 56 * u, Sy - 0.02 * HH]) } : { l: P(-1, [lado(-1.2) - 22 * u, Sy + 0.04 * HH], [lado(-1.25) - 56 * u, Sy - 0.02 * HH]) }; }
        case "cuenta": return { r: P(1, [lado(1.08) + 4 * u, Sy + 0.42 * HH], [lado(0.22), Sy + 0.28 * HH]), l: P(-1, [lado(-1.08) - 4 * u, Sy + 0.44 * HH], [lado(-0.28), Sy + 0.32 * HH]), rF: true, lF: true };
      }
    })();
    const mezcla = (a: [P2, P2, P2], b: [P2, P2, P2]): [P2, P2, P2] => [a[0], lerp2(a[1], b[1], k), lerp2(a[2], b[2], k)];
    const nuevo = (side: number, t: [P2, P2, P2] | undefined, F?: boolean, O?: boolean, viejo?: Arm): Arm | null => {
      if (!t) return viejo ?? null;
      const base = mode === "sit" && viejo ? viejo.pts : hang(side, 0);
      const arm: Arm = { pts: mezcla(base, t), front: !!F && k > 0.3 };
      if (O && k > 0.5) { sobre.push(arm); return null; }
      return arm;
    };
    // si una mano sujeta algo, ese brazo no cambia
    const conCosa = !!prop;
    const izq = nuevo(-1, ob.l, ob.lF, ob.lO, arms[0]);
    const der = conCosa ? arms[1] : nuevo(1, ob.r, ob.rF, ob.rO, arms[1]);
    arms.length = 0;
    if (izq) arms.push(izq);
    if (der) arms.push(der);
  }
  const drawArm = (a: Arm) => {
    if (!o.prota) { p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol); p.dot(a.pts[2][0], a.pts[2][1], 5.5 * u); return; }
    // protagonista: brazo algo más grueso y MANO BLANCA con contorno y pulgar
    p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.6 * u, INK);
    const [hx, hy] = a.pts[2], side = hx < tcx ? -1 : 1;
    const mano = o.manchas ? "#a8a29a" : WHITE;
    p.ell(hx, hy + 2 * u, 8 * u, 9 * u, mano, 2.4 * u); // palma (manopla blanca)
    p.ell(hx - side * 6.5 * u, hy - 1 * u, 3.4 * u, 5 * u, mano, 2.2 * u, 0, 360, -side * 30); // pulgar hacia delante
    if (o.manchas) { p.dot(hx + 2 * u, hy + 4 * u, 2.6 * u, "#3a3632"); p.dot(hx - 3 * u, hy - 2 * u, 1.8 * u, "#3a3632"); }
    p.stroke([[hx - side * 2 * u, hy + 7 * u], [hx + side * 3 * u, hy + 6 * u]], 1.4 * u, "#c9c4cc"); // pliegue de los dedos
  };
  // behind the body: rifle, sword, arms
  if (rifle) {
    p.band([R0, R1], "#7a4b2a", 5 * u, 1.5 * u, "round");
    p.band([lerp2(R0, R1, 0.6), R1], "#8d949c", 2.4 * u, 1.2 * u, "round");
  }
  if (o.sword && mode !== "sit") {
    const s0: P2 = [tcx - 0.75 * T.a, torsoBot - 0.2 * HH];
    p.band([s0, [s0[0] - Math.sin(rad(25)) * 0.8 * HH, s0[1] + Math.cos(rad(25)) * 0.8 * HH]], "#c9ccd2", 3 * u, 1.2 * u, "round");
  }
  for (const a of arms) if (!a.front) drawArm(a);
  // torso / dress: shaded fill -> clothing clipped to it -> thick-thin ink ring
  if (dress) {
    const D: Blob = { a: 0.5 * W * 0.98, b: 0.5 * ((sole - 0.35 * HH) - (chin - 0.2 * HH)), nTop: 2.0, nBot: 3.0, egg: 0.35, asym: 0.03 * facing, rot: 0, noise: 0.006, seed: seed + 9 };
    const dp = blobPts(300, sole - 0.35 * HH - D.b, D);
    p.gradFill(dp, o.dress!, mul(o.dress!, SH_CLOTH), light);
    p.inkRing(dp, ow, thick);
    const Sw: Blob = { a: 0.37 * W, b: 0.3 * HH, nTop: 2.2, nBot: 2.4, egg: 0.1, asym: 0, rot: 0, noise: 0.006, seed: seed + 8 };
    const sp = blobPts(300, chin + 0.12 * HH, Sw);
    p.gradFill(sp, o.jacket, mul(o.jacket, SH_CLOTH), light);
    p.inkRing(sp, ow * 0.9, thick);
  } else {
    p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
    p.clip(tp, () => {
      if (o.belt) {
        for (const s of [-1, 1]) p.band([[tcx - s * 0.75 * T.a, chin - 0.05 * HH], [tcx + s * 0.8 * T.a, torsoBot - 0.1 * HH]], o.belt!, 5.5 * u, 1.8 * u);
        const xc = tcx + 0.025 * T.a, yc = chin - 0.05 * HH + (torsoBot - 0.1 * HH - (chin - 0.05 * HH)) * (0.75 / 1.55);
        p.poly([[xc - 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc + 3.5 * u], [xc - 3.5 * u, yc + 3.5 * u]], "#d9dde0", 1.5 * u);
      }
      if (o.sash) p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u);
      for (let i = 0; i < 4; i++) {
        const y = chin + 0.12 * HH + i * 0.2 * HH;
        if (o.sash && Math.abs(y - (torsoBot - 0.32 * HH)) < 0.08 * HH) continue;
        if (o.buttons !== "none") { p.dot(tcx + 2 * u * facing, y, 2.2 * u + 0.8 * u, INK); p.dot(tcx + 2 * u * facing, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7)); }
      }
      if (o.prota) ropaConTextura(p, o, tcx, chin, torsoBot, T.a, u, seed);
      if (o.prota) piezasTorso(p, o, tcx, chin, torsoBot, T.a, u);
    });
    if (o.sash) { const s = facing || 1; p.poly([[tcx + s * 0.55 * T.a, torsoBot - 0.3 * HH], [tcx + s * 0.75 * T.a, torsoBot + 0.05 * HH], [tcx + s * 0.45 * T.a, torsoBot + 0.02 * HH]], o.sash, 1.6 * u); }
    p.inkRing(tp, ow, thick);
    if (o.prota && o.cuelloCamisa) for (const sd of [-1, 1]) { // cuello de camisa: dos solapas en pico
      const c = o.cuelloCamisa, n0: P2 = [tcx + sd * 1 * u, chin + 3 * u];
      p.poly([n0, [tcx + sd * 0.46 * T.a, chin - 2 * u], [tcx + sd * 0.4 * T.a, chin + 6 * u], [tcx + sd * 0.12 * T.a, chin + 15 * u]], c, 1.8 * u);
    }
  }
  // in front of the body: hands holding props
  for (const a of arms) if (a.front) {
    const [hx, hy] = a.pts[2];
    if (prop && typeof prop === "object" && !Array.isArray(prop)) {
      cosaEnMano(p, prop.cosa, hx, hy, u, sole, () => drawArm(a));
      continue;
    }
    drawArm(a);
    if (prop === "icecream") {
      p.poly([[hx - 8 * u, hy - 12 * u], [hx + 8 * u, hy - 12 * u], [hx, hy + 7 * u]], "#e0a35a", 1.8 * u);
      p.ell(hx, hy - 19 * u, 11 * u, 10 * u, "#f7c6d9", 2.2 * u);
      p.dot(hx, hy, 5.5 * u);
    } else if (Array.isArray(prop)) {
      const ang = rad(-70 + 105 * clamp(prop[1], 0, 1));
      const Rh = (pts: P2[]) => rotPts(pts, ang, hx, hy);
      p.band(Rh([[hx, hy + 12 * u], [hx, hy - 44 * u]]), "#8a5a34", 5 * u, 1.5 * u, "round");
      if (prop[0] === "hacha") p.poly(Rh([[hx - 2 * u, hy - 60 * u], [hx + 24 * u, hy - 66 * u], [hx + 20 * u, hy - 38 * u], [hx - 2 * u, hy - 44 * u]]), "#a7adb5", 2.2 * u);
      else p.poly(Rh([[hx - 12 * u, hy - 58 * u], [hx + 20 * u, hy - 58 * u], [hx + 20 * u, hy - 42 * u], [hx - 12 * u, hy - 42 * u]]), "#7d848c", 2.2 * u);
      p.dot(hx, hy, 5.5 * u);
    }
  }
  if (prop === "shako") { // carried by the left hand
    const [hx, hy] = arms[0].pts[2];
    p.poly([[hx - 14 * u, hy + 3 * u], [hx + 14 * u, hy + 3 * u], [hx + 16 * u, hy + 30 * u], [hx - 16 * u, hy + 30 * u]], "#3a3d47", 2.2 * u);
    p.ell(hx, hy + 31 * u, 3.5 * u, 3.5 * u, "#2b7a4b", 1.5 * u);
    p.dot(hx, hy, 5.5 * u);
  }
  // ---- head: rotates with the body, plus its own tilt about the chin ----
  const Ah = A + headTilt, [cpx, cpy] = rotAbout([300, chin], rad(A), [300, hipY]);
  p.rot = Ah ? [rad(Ah), 300, chin, cpx - 300, cpy - chin] : null;
  hatBehind(p, o, H, 300, hc, light, thick, ow, false);
  const hp = blobPts(300, hc, H);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  if (o.coin) coinHead(p, H, 300, hc, skin, seed);
  p.inkRing(hp, ow, thick);
  hatOn(p, o, hp, H, 300, hc, light, seed, facing, false);
  const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap" && o.hat !== "mop" && !String(o.hat).startsWith("pelo:");
  OJOS_GRANDES = !!o.prota;
  GAFAS = o.gafas ?? null;
  faceFront(p, 300, hc, W, expr, facing, look, lid, brim, skin, o.moustache, o.build === "stout");
  if (o.arrugas) { // arrugas de la edad: frente, patas de gallo y surcos junto a la boca
    const wc = mix(skin, INK, 0.45), fx = 300 + 6 * u * facing;
    for (const k of [0, 1]) p.stroke(curve([fx - 18 * u, hc - 0.5 * H.b + k * 6 * u], [fx, hc - 0.55 * H.b + k * 6 * u], [fx + 18 * u, hc - 0.5 * H.b + k * 6 * u], 8), 1.3 * u, wc);
    for (const sd of [-1, 1]) {
      const ex = fx + sd * 0.6 * H.a, ey = hc - 0.05 * H.b;
      p.stroke([[ex, ey], [ex + sd * 7 * u, ey - 3 * u]], 1.2 * u, wc); p.stroke([[ex, ey + 4 * u], [ex + sd * 7 * u, ey + 6 * u]], 1.2 * u, wc);
      p.stroke(curve([fx + sd * 0.3 * H.a, hc + 0.22 * H.b], [fx + sd * 0.4 * H.a, hc + 0.38 * H.b], [fx + sd * 0.34 * H.a, hc + 0.52 * H.b], 6), 1.3 * u, wc);
    }
  }
  OJOS_GRANDES = false;
  GAFAS = null;
  if (sobre.length) { p.rot = A ? [rad(A), 300, hipY] : null; for (const a of sobre) drawArm(a); }
  p.rot = null;
};

export type SideOpts = {
  phase?: number; expr?: Expr; mode?: "march" | "stand" | "swing" | "push"; blink?: boolean | number; stomp?: number; pose?: number;
  /** step length as a multiple of 0.8 m (370 units): matches 1.6 m/s at 2 steps/s; scale by the view's foreshortening */
  stride?: number; light?: number; seed?: number;
  /** push mode: where the hands land at pose 1, in final canvas units (e.g. the swing kid's back) */
  hand?: [number, number];
};

/** two-bone leg, knee bending forward (+x) */
const ik = (hip: P2, ank: P2, l1: number, l2: number): P2 => {
  const dx = ank[0] - hip[0], dy = ank[1] - hip[1], d = clamp(Math.hypot(dx, dy), 1, l1 + l2 - 0.01);
  const A = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), k = Math.atan2(dy, dx) - A;
  return [hip[0] + l1 * Math.cos(k), hip[1] + l1 * Math.sin(k)];
};

/** hip height of the seated kid in `swing` mode (design units); swingKid seats the torso bottom on the plank */
const SWING_HIP = 733;

/** side view facing screen-right; march footfalls land at phase 0 (near foot) and 0.5 (far foot), like the front view.
 *  The stance foot is planted: it slides back at exactly the walking speed while the hip rises and falls over it. */
export const bodySide = (p: Pen, o: Outfit, opts: SideOpts) => {
  const { phase = 0, expr = "neutral", mode = "march", blink = false, stomp = 1, pose = 0, stride = 1, light = DEF_LIGHT, seed = 1 } = opts;
  const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
  const H: Blob = { ...headBlob(seed, Bd.a, 1), asym: 0.12, rot: rad(3 + 3 * (rnd(seed, 7) - 0.5)) };
  const W = 2 * H.a, HH = 2 * H.b, u = W / 100, sole = 975, ankY = sole - 4 * u;
  const thick = thickAngle(light), ow = 5 * u;
  const legLen = (Bd.legs + 0.12) * HH - 4 * u, l1 = legLen / 2, l2 = legLen / 2;
  const nearCol = mix(o.pants, INK, 0.55), farCol = mix(o.pants, INK, 0.75), footCol = o.boots;
  type LegS = { ank: P2; pitch: number; near: boolean };
  const legs: LegS[] = [];
  let hipY = ankY - legLen * 0.995, lean = 0, nearFwd = 0;
  if (mode === "march") {
    const S = 370 * stride, liftH = Math.max(22, 40 + 70 * (stomp - 1));
    const st = (ph: number) => {
      const c = (((phase + ph) % 1) + 1) % 1;
      if (c < 0.5) { const s = c / 0.5; return { x: S / 2 - S * s, h: 0, stance: true, s }; }
      const s = (c - 0.5) / 0.5; // swing: cycloid in world space, so the foot leaves and lands at zero ground speed
      return { x: -S / 2 + S * s - (S / Math.PI) * Math.sin(2 * Math.PI * s), h: liftH * Math.sin(Math.PI * s), stance: false, s };
    };
    const nL = st(0), fL = st(0.5), stance = nL.stance ? nL : fL;
    const Leff = legLen * (1 - 0.035 * Math.sin(Math.PI * stance.s));
    hipY = ankY - Math.sqrt(Math.max(1, Leff * Leff - stance.x * stance.x));
    for (const [L, near] of [[fL, false], [nL, true]] as const)
      legs.push({ ank: [300 + L.x, ankY - L.h], pitch: L.stance ? 0 : rad(35 * Math.sin(Math.PI * L.s) * (1 - 1.6 * L.s)), near });
    lean = 4 + 3 * Math.cos(2 * two * phase); // 7 deg at contact, 1 deg at passing
    nearFwd = nL.x / (S / 2);
  } else if (mode === "push") {
    hipY = ankY - 0.87 * legLen;
    legs.push({ ank: [300 - 0.5 * legLen, ankY], pitch: rad(-8), near: false }, { ank: [300 + 0.32 * legLen, ankY], pitch: 0, near: true });
    lean = 14 * pose;
  } else if (mode === "swing") {
    hipY = SWING_HIP;
    const a = rad(60 * pose);
    for (const [dx, near] of [[-6, false], [0, true]] as const) {
      const knee: P2 = [300 + l1 * 0.98 + dx * u, hipY + 6 * u];
      legs.push({ ank: [knee[0] + l2 * Math.sin(a), knee[1] + l2 * Math.cos(a)], pitch: -a * 0.5, near });
    }
  } else {
    legs.push({ ank: [300 - 4 * u, ankY], pitch: 0, near: false }, { ank: [300 + 4 * u, ankY], pitch: 0, near: true });
  }
  const torsoBot = hipY + 0.12 * HH, chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hip: P2 = [300, hipY];
  p.rot = null;
  for (const L of legs) {
    const knee = mode === "swing" ? ([300 + l1 * 0.98 + (L.near ? 0 : -6 * u), hipY + 6 * u] as P2) : ik(hip, L.ank, l1, l2);
    const hp0: P2 = [300 + (L.near ? 0 : -5 * u), hipY];
    p.stroke([hp0, knee, L.ank], 5.8 * u, L.near ? nearCol : farCol);
    const c = Math.cos(L.pitch), s = Math.sin(L.pitch);
    footStroke(p, [L.ank[0] - 3 * u * c, L.ank[1] - 3 * u * s], [L.ank[0] + 13 * u * c, L.ank[1] + 13 * u * s + 0.5 * u],
      7.5 * u, L.near ? footCol : footCol === INK ? INK : shade(footCol, 0.82));
  }
  // ---- upper body leans about the hip ----
  p.rot = lean ? [rad(lean), 300, hipY] : null;
  const T: Blob = { a: (o.build === "stout" ? 0.36 : 0.31) * W, b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.5, egg: 0.1, asym: 0.06,
    rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = 300 + 2 * u, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const armCol = mix(o.jacket, INK, 0.5), farArm = mix(o.jacket, INK, 0.68);
  const S: P2 = [tcx + 0.05 * T.a, chin + 0.14 * HH], aLen = 0.95 * HH;
  const swingArm = (ang: number): [P2, P2, P2] => {
    const e: P2 = [S[0] + Math.sin(ang) * aLen * 0.5, S[1] + Math.cos(ang) * aLen * 0.5], a2 = ang + rad(16) * Math.sign(ang || 1);
    return [S, e, [e[0] + Math.sin(a2) * aLen * 0.5, e[1] + Math.cos(a2) * aLen * 0.5]];
  };
  const rifle = !!o.rifle && (mode === "march" || mode === "stand");
  const B0: P2 = [tcx + 0.72 * T.a, chin + 0.58 * HH], B1: P2 = [tcx - 0.95 * T.a - 22 * u, crown - 0.4 * HH];
  let near: [P2, P2, P2], far: [P2, P2, P2] | null;
  if (mode === "swing") { near = [S, [S[0] + 12 * u, S[1] - 0.16 * HH], [300 + 6 * u, chin - 0.3 * HH]]; far = [S, [S[0] + 8 * u, S[1] - 0.18 * HH], [300 + 2 * u, chin - 0.36 * HH]]; }
  else if (mode === "push") {
    const reach = 0.55 * HH + 0.45 * HH * pose;
    let hN: P2 = [S[0] + reach, S[1] + 0.06 * HH];
    if (opts.hand) {
      // target is in final canvas units; the arm is drawn inside the lean rotation, so undo it
      const th = -rad(lean), dx = opts.hand[0] - 300, dy = opts.hand[1] - hipY;
      const tg: P2 = [300 + dx * Math.cos(th) - dy * Math.sin(th), hipY + dx * Math.sin(th) + dy * Math.cos(th)];
      hN = [hN[0] + (tg[0] - hN[0]) * pose, hN[1] + (tg[1] - hN[1]) * pose];
    }
    near = [S, [(S[0] + hN[0]) / 2, (S[1] + hN[1]) / 2 + 0.06 * HH], hN];
    far = [S, [(S[0] + hN[0]) / 2 - 4 * u, (S[1] + hN[1]) / 2 - 0.02 * HH], [hN[0] - 6 * u, hN[1] - 0.08 * HH]];
  } else if (rifle) { near = [S, [S[0] - 4 * u, S[1] + 0.42 * HH], B0]; far = mode === "march" ? swingArm(rad(30) * nearFwd) : swingArm(0); }
  else { near = swingArm(rad(-30) * nearFwd); far = mode === "march" ? swingArm(rad(30) * nearFwd) : null; }
  if (far) { p.stroke(curve(far[0], far[1], far[2]), 5.2 * u, farArm); p.dot(far[2][0], far[2][1], 5.5 * u); }
  p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
  p.clip(tp, () => {
    if (o.belt) p.band([[tcx - 0.65 * T.a, chin - 0.05 * HH], [tcx + 0.75 * T.a, torsoBot - 0.1 * HH]], o.belt!, 5.5 * u, 1.8 * u);
    if (o.sash) p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u);
    if (!o.dress) for (let i = 0; i < 3; i++) { const y = chin + 0.16 * HH + i * 0.24 * HH; p.dot(tcx + 0.8 * T.a, y, 3 * u, INK); p.dot(tcx + 0.8 * T.a, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7)); }
  });
  p.inkRing(tp, ow, thick);
  if (rifle) {
    p.band([B0, B1], "#7a4b2a", 5 * u, 1.5 * u, "round");
    p.band([lerp2(B0, B1, 0.6), B1], "#8d949c", 2.4 * u, 1.2 * u, "round");
  }
  p.stroke(curve(near[0], near[1], near[2]), 5.2 * u, armCol); p.dot(near[2][0], near[2][1], 5.5 * u);
  // ---- head ----
  const hx = 300 + 4 * u;
  hatBehind(p, o, H, hx, hc, light, thick, ow, true);
  const hp = blobPts(hx, hc, H);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);
  hatOn(p, o, hp, H, hx, hc, light, seed, 1, true);
  const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
  faceSide(p, hx, hc, W, expr, lid, brim, skin, o.moustache, o.build === "stout");
  p.rot = null;
};

/** rope + seat + seated kid on a 700 x 2300 canvas; the pivot is design (350, 20); kid drawn at 0.92 scale */
export const swingKid = (p: Pen, o: Outfit, kick: number, expr: Expr, light = DEF_LIGHT, blink: number = 0) => {
  const rope = 1830, k = 1.1, HH = 2 * headBlob(5, BUILD[o.build ?? "adult"].a, 1).b;
  // two ropes from the pivot to the ends of a wide plank, the kid framed between them: a single rope behind the kid
  // ended at the cap and read as a hanging. Far rope behind the kid, near rope drawn over (clear of the face).
  const seat = rope + 18, x0 = 150, x1 = 550;
  p.line([[350, 20], [x0 + 16, seat + 4]], "#a07a4c", 10);
  p.poly(rrect(x0, seat, x1, seat + 36, 10), "#b5653f", 9);
  const g = p.g;
  g.save();
  g.translate(350 - 300 * k, rope + 18 - (SWING_HIP + 0.12 * HH) * k);
  g.scale(k, k);
  bodySide(new Pen(g), o, { expr, mode: "swing", pose: kick, light, seed: 5, blink });
  g.restore();
  p.line([[350, 20], [x1 - 16, seat + 4]], "#a07a4c", 10);
};

// ---------------- effects ----------------
export const fxNote = (p: Pen, kind: number, col = "#1f2a44") => {
  p.ell(70, 200, 46, 34, col, 8, 0, 360, -20);
  p.stroke([[110, 190], [110, 40]], 14);
  if (kind === 0) p.poly([[110, 40], [170, 70], [170, 110], [110, 82]], col, 8);
  else {
    p.ell(150, 170, 40, 30, col, 8, 0, 360, -20);
    p.stroke([[186, 160], [186, 20]], 14);
    p.poly([[110, 40], [186, 20], [186, 50], [110, 70]], col, 8);
  }
};

/** spark / impact star on a 500 x 500 canvas; t in 0..1 */
export const fxBurst = (p: Pen, t: number, col = "#fff3b0", rays = 10, r0 = 40, r1 = 230) => {
  const c = 250, e = 1 - (1 - t) ** 3;
  for (let i = 0; i < rays; i++) {
    const a = rad((i * 360) / rays + 7 * (i % 2)), ra = r0 + (r1 - r0) * e * (0.75 + 0.25 * (i % 2));
    p.poly([[c + r0 * 0.5 * Math.cos(a + 0.18), c + r0 * 0.5 * Math.sin(a + 0.18)], [c + ra * Math.cos(a), c + ra * Math.sin(a)],
      [c + r0 * 0.5 * Math.cos(a - 0.18), c + r0 * 0.5 * Math.sin(a - 0.18)]], col, Math.max(3, 8 * (1 - t)));
  }
  if (t < 0.5) p.ell(c, c, r0 * (1.4 - t), r0 * (1.4 - t), WHITE, 8);
};

/** water splash crown on an 800 x 800 canvas; t in 0..1 */
export const fxSplash = (p: Pen, t: number) => {
  const c = 400, size = 800, rise = Math.sin(Math.min(1, t * 1.3) * Math.PI);
  const blue = "#bfe8ff", deep = "#6cc0f0";
  if (rise > 0.02) {
    const pts: P2[] = [];
    for (let i = 0; i < 19; i++) {
      const h = (i % 2 ? 260 : 130) * rise * (0.7 + 0.3 * Math.sin(i * 1.7));
      pts.push([c - 330 + (660 * i) / 18, size - 120 - h]);
    }
    p.poly([...pts, [c + 330, size - 90], [c - 330, size - 90]], blue, 10);
    p.ell(c, size - 100, 360, 46, deep, 10);
  }
  for (let i = 0; i < 8; i++) {
    const a = rad(200 + i * 18), d = 120 + 380 * t, y = size - 160 + d * Math.sin(a) + 520 * t * t, r = 26 * (1 - t) + 6;
    if (t > 0.08 && y < size - 40) p.ell(c + d * Math.cos(a), y, r, r * 1.25, blue, 7);
  }
};

/** dust puff on a 300 x 300 canvas; t in 0..1 */
export const fxPuff = (p: Pen, t: number) => {
  for (let i = 0; i < 5; i++) {
    const a = rad(160 + i * 55), d = 40 + 70 * t, r = (34 + 20 * (i % 2)) * (1 - 0.6 * t);
    p.ell(150 + d * Math.cos(a), 180 + d * 0.45 * Math.sin(a), r, r * 0.8, `rgba(238,225,205,${(1 - t).toFixed(3)})`, 0);
  }
};

/** circling stars on a 420 x 210 canvas */
export const fxStars = (p: Pen, t: number) => {
  for (let i = 0; i < 4; i++) {
    const a = t * Math.PI * 2 + (i * Math.PI) / 2, x = 210 + 150 * Math.cos(a), y = 110 + 40 * Math.sin(a), pts: P2[] = [];
    for (let k = 0; k < 10; k++) { const r = k % 2 ? 14 : 34, b = rad(k * 36 - 90); pts.push([x + r * Math.cos(b), y + r * Math.sin(b)]); }
    p.poly(pts, "#ffd84a", 6);
  }
};

/** three jittering strain ticks on a 300 x 300 canvas */
export const fxCreak = (p: Pen, t: number) => {
  const j = 6 * Math.sin(t * 40);
  for (const a of [-30, 0, 30]) {
    const b = rad(a - 90);
    p.stroke([[150 + 70 * Math.cos(b) + j, 230 + 70 * Math.sin(b)], [150 + 100 * Math.cos(b) + 10 + j, 230 + 100 * Math.sin(b)],
      [150 + 130 * Math.cos(b) + j, 230 + 130 * Math.sin(b)]], 10);
  }
};

/** flat water ring (drawn top-down) on a 600 x 600 canvas; t in 0..1 */
export const fxRing = (p: Pen, t: number) => {
  // thin light water rings (white crest, pale blue trailing rings), thinning as they spread
  const g = p.g;
  for (let k = 0; k < 3; k++) {
    const u = t - k * 0.22;
    if (u <= 0 || u >= 1) continue;
    g.beginPath(); g.ellipse(300, 300, 60 + 230 * u, 60 + 230 * u, 0, 0, Math.PI * 2);
    g.strokeStyle = k === 0 ? "#f6fcff" : "#cfe8fa"; g.lineWidth = 9 * (1 - u) + 3; g.stroke();
  }
};

/** text-free sign on a 700 x 520 canvas: "no marching in step on the bridge". A bridge (deck + arch + piers), four
 *  identical pairs of marching legs in the same stride (in step), a bold red X over all of it. */
export const fxSign = (p: Pen) => {
  const g = p.g, RED = "#d42f2f";
  p.poly(rrect(14, 14, 686, 506, 40), "#f6ecd2", 0);
  p.poly(rrect(14, 14, 686, 506, 40), null, 14);
  // bridge: deck, stone arch underneath, two piers
  p.poly(rrect(70, 352, 630, 384, 8), "#8a5a3a", 9);
  g.beginPath(); g.moveTo(112, 470); g.quadraticCurveTo(350, 300, 588, 470);
  g.strokeStyle = INK; g.lineWidth = 16; g.lineCap = "round"; g.stroke();
  for (const x of [88, 612]) p.poly(rrect(x - 16, 384, x + 16, 470, 4), "#8a5a3a", 9);
  // four identical soldiers' legs mid-stride: same leg forward on every one = in step
  for (const x of [150, 278, 406, 534]) {
    p.poly(rrect(x - 30, 150, x + 30, 214, 14), "#357650", 9);                  // coat hem
    p.stroke([[x - 8, 210], [x + 34, 262], [x + 46, 338]], 15, INK);           // front leg
    p.stroke([[x + 6, 210], [x - 12, 274], [x - 36, 336]], 15, INK);           // back leg
    p.poly(rrect(x + 30, 330, x + 74, 350, 9), INK, 0);                          // boots point forward
    p.poly(rrect(x - 52, 328, x - 8, 348, 9), INK, 0);
  }
  // big red X
  for (const [a, b] of [[[96, 70], [604, 452]], [[604, 70], [96, 452]]] as [[number, number], [number, number]][]) {
    p.stroke([a, b], 58, "#ffffff");
    p.stroke([a, b], 42, RED);
  }
};

/** soft cartoon cloud on a 600 x 300 canvas */
export const fxCloud = (p: Pen, seed: number) => {
  const blobs: [number, number, number][] = [[150, 190, 80], [250, 150, 105], [360, 160, 95], [450, 195, 70], [300, 210, 90]];
  for (const [x, y, r] of blobs) p.ell(x + ((seed * 37) % 20) - 10, y, r, r * 0.8, "#ffffff", 0);
  p.ell(300, 235, 230, 40, "#ffffff", 0);
};

/** cast shadow on a 128 x 256 canvas: dark soft contact pool at the feet (y 205) and a softer tail that runs up the
 *  canvas = away from the sun, fading with distance; multiply colour (sRGB-encoded linear ratio), white = no change */
export const fxShadow = (p: Pen, col: string) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 256);
  g.save(); g.filter = "blur(9px)";
  const lg = g.createLinearGradient(0, 205, 0, 22);
  lg.addColorStop(0, mix(col, WHITE, 0.08)); lg.addColorStop(0.55, mix(col, WHITE, 0.3)); lg.addColorStop(1, mix(col, WHITE, 0.85));
  g.fillStyle = lg;
  g.beginPath(); g.moveTo(40, 205); g.bezierCurveTo(36, 120, 46, 50, 64, 30); g.bezierCurveTo(82, 50, 92, 120, 88, 205); g.closePath(); g.fill();
  g.fillStyle = col; g.beginPath(); g.ellipse(64, 205, 30, 17, 0, 0, Math.PI * 2); g.fill();
  g.restore();
};

/** tight contact shadow right under the feet on a 128 x 128 canvas: dark core, short fall-off (multiply colour) */
export const fxContact = (p: Pen, col: string) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 128);
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [r, k] of [[0, 0], [0.32, 0.02], [0.5, 0.22], [0.66, 0.58], [0.82, 0.88], [1, 1]] as const) gr.addColorStop(r, mix(col, WHITE, k));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};

/** floating wooden plank, side-on, on a 320 x 110 canvas */
export const fxPlank = (p: Pen) => {
  p.poly(rrect(14, 30, 306, 78, 10), "#a8744a", 9);
  p.line([[40, 46], [150, 44], [270, 50]], "#7d5234", 4);
  p.line([[60, 62], [200, 64], [284, 60]], "#7d5234", 4);
  p.dot(36, 54, 5, INK); p.dot(284, 54, 5, INK);
};

/** floating marching drum (no text) on a 260 x 240 canvas: white shell, red hoops, ink zig-zag cord */
export const fxDrum = (p: Pen) => {
  p.poly(rrect(40, 70, 220, 190, 16), "#f1ece0", 9);
  p.poly(rrect(32, 58, 228, 86, 12), "#c9373a", 8);
  p.poly(rrect(32, 176, 228, 204, 12), "#c9373a", 8);
  p.line([[52, 88], [82, 172], [112, 88], [142, 172], [172, 88], [202, 172]], INK, 6);
  p.ell(130, 58, 98, 18, "#f7f3ea", 8);
};

/** soft ground contact blob on a 128 x 128 canvas, multiply colour (sRGB-encoded linear ratio) in the centre */
export const fxBlob = (p: Pen, col: string) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 128);
  // soft contact shadow: flat core, then a long smooth (roughly gaussian) fall-off to white = no change
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [r, k] of [[0, 0], [0.5, 0.04], [0.64, 0.18], [0.76, 0.42], [0.87, 0.72], [0.95, 0.92], [1, 1]] as const) gr.addColorStop(r, mix(col, WHITE, k));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};
