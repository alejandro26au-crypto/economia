// MOTOR 2D DE VÍDEOS LARGOS: un lienzo que pinta el plano de cada momento (escenario + objetos + personajes),
// con la cámara siempre en movimiento, golpes de zoom, rótulos y cifras que crecen, y sonidos en cada cambio.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AbsoluteFill, Audio, cancelRender, continueRender, delayRender, Easing, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FrontOpts, Pen } from "../personaje/toon";
import { FPS, indicePalabra } from "../motor/tiempo";
import { En, PropsShort, Sonido } from "../motor/tipos";
import { IDEAS_LARGAS } from "../ideas/lista";
import { clamp, FUENTE, G, gente, gordo, INK, MANO, rnd, suave } from "./base";
import { ANCHO_LUGAR, LUGARES } from "./lugares";
import { OBJETOS } from "./objetos";
import { traje } from "./reparto";
import { ActorL, Cam, EscenaL, IdeaLarga } from "./tipos";

type Plan = { e: EscenaL; ini: number; fin: number; base: number; i: number };

/** Palabra de inicio de una escena. Si va en MAYÚSCULA («Y», «No»), solo vale una palabra del guion que también
 *  empiece en mayúscula (inicio de frase): así «Y» no se confunde con la «y» de «treinta y nueve». */
export const buscarDesde = (pal: PropsShort["palabras"], en: En, desde: number): number => {
  if (typeof en === "number") return indicePalabra(pal, en, desde);
  const [texto, vez] = en.split("#");
  if (texto[0] !== texto[0].toUpperCase() || texto[0] === texto[0].toLowerCase()) return indicePalabra(pal, en, desde);
  let veces = Number(vez || 1);
  const n = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ]/g, "");
  for (let i = desde; i < pal.length; i++) {
    const w = pal[i].p.replace(/^[¿¡"«(…]+/, "");
    if (w[0] && w[0] === w[0].toUpperCase() && w[0] !== w[0].toLowerCase() && n(w) === n(texto) && --veces === 0) return i;
  }
  return indicePalabra(pal, en, desde);
};

/** fotogramas de inicio de cada escena (según su palabra `desde`) */
export const planificar = (idea: IdeaLarga, props: PropsShort): Plan[] => {
  const pal = props.palabras, total = Math.ceil((props.duracion + 0.7) * FPS);
  const out: Plan[] = [];
  let base = 0;
  idea.escenas.forEach((e, i) => {
    let ini = 0;
    if (i > 0 && e.desde !== undefined) { base = buscarDesde(pal, e.desde, i === 1 ? 0 : base + 1); /* busca DESPUÉS del inicio de la escena anterior */ ini = Math.max(0, Math.round(pal[base].ini * FPS) - 3); }
    out.push({ e, ini, fin: total, base, i });
  });
  for (let i = 0; i < out.length - 1; i++) out[i].fin = out[i + 1].ini;
  return out.filter((x) => x.fin > x.ini);
};

const fmt = (v: number, dec = 0) => {
  const [ent, d] = v.toFixed(dec).split(".");
  // como en español: 4 cifras sin punto (2015, 1700); desde 10.000 con punto de miles
  return (Math.abs(v) >= 10000 ? ent.replace(/\B(?=(\d{3})+(?!\d))/g, ".") : ent) + (d ? "," + d : "");
};

/** estado de un actor en el segundo t de la escena */
const estado = (a: ActorL, t: number, T: (en: En | undefined, d?: number) => number) => {
  let x = a.x, y = a.y, expr = a.expr ?? "neutral", modo = a.modo ?? "stand", cosa: string | undefined = a.cosa, hacha = !!a.hacha, mira = a.mira ?? 0;
  let wave: number | undefined, salto = 0, tiembla = 0, andando = false;
  for (const ac of a.acciones ?? []) {
    const ta = T(ac.en, 0);
    if (t < ta) continue;
    const d = t - ta;
    if (ac.expr) expr = ac.expr;
    if (ac.modo) modo = ac.modo;
    if (ac.cosa) cosa = ac.cosa === "nada" ? undefined : ac.cosa;
    if (ac.hacha !== undefined) hacha = ac.hacha;
    if (ac.mira !== undefined) mira = ac.mira;
    if (ac.senala && d < 1.8) wave = Math.min(1, d / 0.25) * (d > 1.5 ? (1.8 - d) / 0.3 : 1);
    if (ac.salta && d < 0.5) salto = Math.sin((d / 0.5) * Math.PI) * 70;
    if (ac.tiembla && d < 0.8) tiembla = Math.sin(d * 60) * 8 * (1 - d / 0.8);
    if (ac.x !== undefined || ac.y !== undefined) {
      const dura = ac.dura ?? 1.6, u = suave(d / dura), x2 = ac.x ?? x, y2 = ac.y ?? y;
      if (d < dura) { andando = true; mira = x2 > x ? 1 : x2 < x ? -1 : mira; }
      x = x + (x2 - x) * u; y = y + (y2 - y) * u;
    }
  }
  return { x: x + tiembla, y: y - salto, expr, modo: andando ? "stroll" : modo, cosa, hacha, mira, wave };
};

/** Frases de subtítulo para los Shorts verticales: 2-4 palabras, cortando en la puntuación. */
const frasesSub = (pal: PropsShort["palabras"]) => {
  const out: { i0: number; i1: number }[] = [];
  let i0 = 0;
  pal.forEach((w, i) => {
    const corta = /[.,!?…:;»"]$/.test(w.p) || i - i0 >= 3 || (i < pal.length - 1 && pal[i + 1].ini - w.fin > 0.35);
    if (corta || i === pal.length - 1) { out.push({ i0, i1: i }); i0 = i + 1; }
  });
  return out;
};

export const Largo: React.FC<PropsShort> = (props) => {
  // SHORT VERTICAL (1080×1920): el mismo vídeo, reencuadrado a lo alto, con la voz desde `vertical.desde`
  const V = props.vertical ?? null;
  const off = V ? Math.round(V.desde * FPS) : 0, largoV = V ? Math.round((V.hasta - V.desde) * FPS) : 0;
  const W0 = V ? 1080 : 1920, H0 = V ? 1920 : 1080, SV = V ? 1920 / 1080 : 1;
  const f = useCurrentFrame() + off;
  const frases = useMemo(() => (V?.subtitulos ? frasesSub(props.palabras) : []), [V, props.palabras]);
  const ref = useRef<HTMLCanvasElement>(null);
  const idea = IDEAS_LARGAS.find((x) => x.n === props.n) ?? IDEAS_LARGAS[0];
  const plan = useMemo(() => planificar(idea, props), [idea, props]);
  const [listo, setListo] = useState(false);
  const [espera] = useState(() => delayRender("fuentes"));
  useEffect(() => {
    const fuentes = [new FontFace(FUENTE, `url(${staticFile("fuentes/InterDisplay-Black.otf")})`), new FontFace(MANO, `url(${staticFile("fuentes/patrick-hand.woff2")})`)];
    Promise.all(fuentes.map((x) => x.load())).then((fs) => { fs.forEach((x) => document.fonts.add(x)); setListo(true); continueRender(espera); }).catch((e) => cancelRender(e));
  }, [espera]);

  const k = Math.max(0, plan.findIndex((x) => f >= x.ini && f < x.fin));
  const P = plan[k] ?? plan[plan.length - 1];

  useEffect(() => {
    if (!listo || !ref.current) return;
    const g = ref.current.getContext("2d") as G;
    const p = new Pen(g);
    const e = P.e, t = (f - P.ini) / FPS, dur = (P.fin - P.ini) / FPS, gt = f / FPS;
    const Tde = (pl: Plan) => (en: En | undefined, d = 0) => {
      if (en === undefined) return d;
      try { const i = indicePalabra(props.palabras, en, pl.base); return props.palabras[i].ini - pl.ini / FPS; } catch { return d; }
    };
    const T = Tde(P);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, W0, H0);
    g.lineJoin = "round"; g.lineCap = "round";
    // ---------------- cámara
    /** encuadre vertical: centra a los personajes que se ven en el plano horizontal (y, si caben, los objetos);
     *  si no caben, abre el plano (s < 1) y el suelo y el techo se alargan con el color del borde */
    const focoV = (pl: Plan, tt: number, c: Cam): Cam => {
      const TT = Tde(pl), mitad = 960 / c[2] + 80, vw = 540 / (SV * c[2]);
      const ax = (pl.e.actores ?? []).map((ac) => estado(ac, tt, TT).x).filter((x) => Math.abs(x - c[0]) < mitad);
      const ox = (pl.e.objetos ?? []).map((o) => o.x).filter((x) => Math.abs(x - c[0]) < mitad);
      const caja = (xs: number[]) => [Math.min(...xs), Math.max(...xs)];
      const cabe = (xs: number[]) => xs.length > 0 && caja(xs)[1] - caja(xs)[0] + 340 <= 2 * vw;
      const centro = (xs: number[]) => (caja(xs)[0] + caja(xs)[1]) / 2;
      const todo = [...ax, ...ox];
      if (!todo.length) return c;
      if (cabe(todo)) return [centro(todo), c[1], c[2]];
      if (cabe(ax)) return [centro(ax), c[1], c[2]];
      const xs = ax.length ? ax : todo, hace = (caja(xs)[1] - caja(xs)[0] + 340) / 2;
      return [centro(xs), c[1], c[2] * Math.max(0.6, vw / hace)];
    };
    const camDe = (pl: Plan, tt: number, durPl: number): Cam => {
      const ee = pl.e, aa: Cam = ee.a ?? [ee.cam[0], ee.cam[1], ee.cam[2] * 1.08];
      const uu = Easing.inOut(Easing.cubic)(clamp(tt / Math.max(0.5, durPl)));
      const c: Cam = [ee.cam[0] + (aa[0] - ee.cam[0]) * uu, ee.cam[1] + (aa[1] - ee.cam[1]) * uu, ee.cam[2] + (aa[2] - ee.cam[2]) * uu];
      return V ? focoV(pl, tt, c) : c;
    };
    let [cx, cy, z] = camDe(P, t, dur);
    // cambio de toma en el MISMO escenario: la cámara viaja suave desde donde acabó la toma anterior (sin corte seco
    // ni sonido); al cambiar de escenario, iris de tinta y un ligero asentamiento
    const prev = plan[k - 1], DESLIZA = 0.7;
    if (prev && prev.e.lugar === e.lugar && t < DESLIZA) {
      const dp = (prev.fin - prev.ini) / FPS, pa = camDe(prev, dp, dp);
      const v = Easing.inOut(Easing.cubic)(clamp(t / DESLIZA));
      cx = pa[0] + (cx - pa[0]) * v; cy = pa[1] + (cy - pa[1]) * v; z = pa[2] + (z - pa[2]) * v;
    } else z *= 1 + 0.03 * Math.exp(-t * 7); // asentamiento al cambiar de escenario
    cx += Math.sin(gt * 0.7) * 6; cy += Math.sin(gt * 0.9 + 1) * 4; // respiración de la cámara
    let sx = 0, sy = 0;
    for (const gp of e.golpes ?? []) {
      const d = t - T(gp.en, -99);
      if (d >= 0 && d < 1.2) { const b = d < 0.12 ? d / 0.12 : Math.exp(-(d - 0.12) * 3.5); z *= 1 + ((gp.z ?? 1.15) - 1) * b; if (d < 0.4) { sx = Math.sin(d * 80) * 10 * (1 - d / 0.4); sy = Math.cos(d * 70) * 7 * (1 - d / 0.4); } }
    }
    const S = z * SV, W = ANCHO_LUGAR[e.lugar], vw = W0 / 2 / S, vh = H0 / 2 / S;
    cx = W > 2 * vw ? clamp(cx, vw, W - vw) : W / 2; cy = 1080 > 2 * vh ? clamp(cy, vh, 1080 - vh) : 540;
    g.save();
    g.translate(W0 / 2 + sx, H0 / 2 + sy); g.scale(S, S); g.translate(-cx, -cy);
    LUGARES[e.lugar](g, p, gt);
    const objs = e.objetos ?? [];
    const pintaObj = (delante: boolean) => {
      for (const o of objs) {
        if (!!o.delante !== delante) continue;
        const ta = o.en !== undefined ? T(o.en as En, 0) : 0;
        if (t < ta) continue;
        const vida = t - ta;
        let alfa = 1;
        if (o.hasta !== undefined) { const th = T(o.hasta as En, 1e9); if (t > th + 0.3) continue; if (t > th) alfa = 1 - (t - th) / 0.3; }
        const pop = o.en !== undefined && o.sinPop !== true ? Math.min(1, vida / 0.12) * (1 + 0.12 * Math.sin(Math.min(1, vida / 0.35) * Math.PI)) : 1;
        g.save(); g.globalAlpha = alfa;
        if (pop !== 1) { g.translate(o.x, o.y); g.scale(pop, pop); g.translate(-o.x, -o.y); }
        OBJETOS[o.tipo]?.(g, p, o, { t, vida, T, f });
        g.restore();
      }
    };
    pintaObj(false);
    const act = [...(e.actores ?? [])].map((ac, i) => ({ ac, i, s: estado(ac, t, T) })).sort((x, y) => x.s.y - y.s.y);
    for (const { ac, i, s } of act) {
      let kk = ac.k ?? 0.5, dy = 0;
      if (ac.entra !== undefined) { const d = t - T(ac.entra, 0); if (d < 0) continue; const pr = Math.min(1, d / 0.3); dy = (1 - pr) * 60; kk *= 0.6 + 0.4 * pr + 0.06 * Math.sin(pr * Math.PI); }
      const blink = (f + i * 37) % 97 < 4 || (f + i * 53) % 151 < 3;
      const opts: FrontOpts = {
        mode: s.modo as FrontOpts["mode"], expr: s.expr, phase: gt * 1.3 + i * 0.3, seed: 3 + i, blink, wave: s.wave, facing: s.mira,
        prop: s.hacha ? ["hacha", Math.abs(Math.sin(gt * Math.PI * 1.2))] : s.cosa ? { cosa: s.cosa as never } : null,
        headTilt: Math.sin(gt * 1.1 + i) * 2.5, tilt: s.modo === "stand" ? Math.sin(gt * 0.8 + i) * 1.2 : 0,
      };
      // sombra en el suelo
      g.save(); g.globalAlpha = 0.18; g.fillStyle = INK; g.beginPath(); g.ellipse(s.x, s.y, 130 * kk * 2, 18 * kk * 2, 0, 0, Math.PI * 2); g.fill(); g.restore();
      g.save();
      if (ac.sombra) g.filter = "brightness(0)";
      gente(g, traje(ac.quien, ac.semilla ?? 1), s.x, s.y + dy, kk, opts);
      g.restore();
    }
    pintaObj(true);
    g.restore();
    if (V) {
      // plano abierto en vertical: el techo y el suelo siguen con el color de su borde
      const arriba = Math.floor(H0 / 2 + sy - cy * S), abajo = Math.ceil(H0 / 2 + sy + (1080 - cy) * S);
      if (arriba > 0) g.drawImage(ref.current, 0, arriba + 2, W0, 1, 0, 0, W0, arriba + 3);
      if (abajo < H0) g.drawImage(ref.current, 0, abajo - 3, W0, 1, 0, abajo - 3, W0, H0 - abajo + 3);
    }
    // ---------------- rótulos (fijos en pantalla)
    for (const r of e.rotulos ?? []) {
      const ta = T(r.en, 0);
      if (t < ta) continue;
      const th = r.hasta !== undefined ? T(r.hasta, dur) : dur;
      if (t > th + 0.25) continue;
      const d = t - ta, pop = Math.min(1, d / 0.14) * (1 + 0.15 * Math.sin(Math.min(1, d / 0.4) * Math.PI)), fuera = t > th ? 1 - (t - th) / 0.25 : 1;
      let txt = r.texto ?? "";
      if (r.cuenta) { const c = r.cuenta, v = c.de + (c.a - c.de) * Easing.out(Easing.cubic)(clamp(d / (c.dura ?? 1.6))); txt = (c.pre ?? "") + fmt(v, c.dec ?? 0) + (c.suf ?? ""); }
      // en vertical: la misma posición relativa, en la franja central, y nunca más ancho que la pantalla
      const rx = V ? 540 + ((r.x ?? 960) - 960) * 0.5 : r.x ?? 960, ry = V ? 470 + (r.y ?? 150) * 0.85 : r.y ?? 150;
      let encaja = 1;
      if (V) { g.font = `${r.tam ?? 96}px "${FUENTE}"`; encaja = Math.min(1.15, 1000 / Math.max(1, g.measureText(txt).width + 40)); }
      g.save(); g.globalAlpha = fuera; g.translate(rx, ry); g.rotate(r.giro ?? 0); g.scale(pop * encaja, pop * encaja);
      gordo(g, txt, 0, 0, r.tam ?? 96, r.color ?? "#ffd23f");
      g.restore();
    }
    // ---------------- transición: iris de tinta al cambiar de escenario
    const antes = plan[k - 1];
    if (antes && antes.e.lugar !== e.lugar && t < 0.45) {
      const rr = Easing.out(Easing.cubic)(t / 0.45) * 1250;
      g.save(); g.fillStyle = INK; g.beginPath(); g.rect(0, 0, W0, H0); g.arc(W0 / 2, H0 / 2, Math.max(1, rr), 0, Math.PI * 2, true); g.fill("evenodd"); g.restore();
    }
    // viñeta suave
    const vg = g.createRadialGradient(W0 / 2, H0 / 2, 500, W0 / 2, H0 / 2, 1150); vg.addColorStop(0, "rgba(36,23,38,0)"); vg.addColorStop(1, "rgba(36,23,38,0.28)");
    g.fillStyle = vg; g.fillRect(0, 0, W0, H0);
    if (e.noche) { g.fillStyle = "rgba(20,25,60,0.18)"; g.fillRect(0, 0, W0, H0); }
    if (V) {
      // ---------------- capa del Short: gancho arriba, subtítulos grandes en el centro-abajo (fuera de los botones)
      const ancho = (txt: string, tam: number) => { g.font = `${tam}px "${FUENTE}"`; return g.measureText(txt).width; };
      const linea = (txt: string, y: number, tam: number, col: string) => { const k2 = Math.min(1, 1000 / (ancho(txt, tam) + 30)); gordo(g, txt, 540, y, tam * k2, col); };
      if (V.parte) linea(`PARTE ${V.parte}`, 175, 44, "#ffffff");
      if (V.gancho) { const [l1, l2] = V.gancho.split("|"); linea(l1, 265, 80, "#ffd23f"); if (l2) linea(l2, 360, 58, "#ffffff"); }
      const s = f / FPS, fr = frases.find((x) => s >= props.palabras[x.i0].ini - 0.05 && s <= props.palabras[x.i1].fin + 0.25);
      if (fr) {
        const ws = props.palabras.slice(fr.i0, fr.i1 + 1).map((w) => w.p.toUpperCase());
        const tam = 76, esp = ancho(" ", tam), anchos = ws.map((w) => ancho(w, tam)), tot = anchos.reduce((x, y) => x + y, 0) + esp * (ws.length - 1);
        const k2 = Math.min(1, 1000 / tot);
        let x = 540 - (tot * k2) / 2;
        ws.forEach((w, j) => {
          const dicha = s >= props.palabras[fr.i0 + j].ini;
          gordo(g, w, x + (anchos[j] * k2) / 2, 1330, tam * k2, dicha ? "#ffd23f" : "#ffffff", 12 * k2);
          x += (anchos[j] + esp) * k2;
        });
      }
      const fin = (largoV - (f - off)) / FPS, empieza = (f - off) / FPS; // fundidos de entrada y salida
      const negro = Math.max(0, 1 - empieza / 0.25, 1 - fin / 0.3);
      if (negro > 0) { g.fillStyle = `rgba(0,0,0,${Math.min(1, negro)})`; g.fillRect(0, 0, W0, H0); }
    }
    // subtítulos SOLO en las pruebas sin voz (para ver el ritmo); el vídeo final va sin subtítulos
    if (!props.voz && !V) {
      const s = f / FPS, i0 = props.palabras.findIndex((w) => w.fin >= s);
      if (i0 >= 0) {
        const linea = props.palabras.slice(Math.max(0, i0 - 4), i0 + 5).map((w) => w.p).join(" ");
        g.font = `40px "${MANO}"`; g.textAlign = "center"; g.fillStyle = "rgba(0,0,0,0.55)"; const w = g.measureText(linea).width;
        g.fillRect(960 - w / 2 - 20, 1000, w + 40, 56); g.fillStyle = "#ffffff"; g.fillText(linea, 960, 1040);
      }
      g.font = `28px "${MANO}"`; g.textAlign = "left"; g.fillStyle = "#ffffff"; g.fillText(`escena ${P.i + 1} · ${e.lugar}`, 24, 40);
    }
  }, [f, listo, P, plan, k, props, V, W0, H0, SV, frases, off, largoV]);

  // ---------------- sonidos
  const sonidos = useMemo(() => {
    const out: { f: number; s: Sonido; vol: number }[] = [];
    plan.forEach((pl, i) => {
      const T = (en: En) => { try { return Math.round(props.palabras[indicePalabra(props.palabras, en, pl.base)].ini * FPS); } catch { return pl.ini; } };
      // SONIDOS CON MESURA (regla del usuario, 30 nov 2026): nada en los cambios de toma ni en los rótulos; solo un
      // «whoosh» suave al cambiar de escenario, un «ding» cuando una cifra termina de crecer y los golpes de zoom
      if (i > 0 && pl.e.lugar !== plan[i - 1].e.lugar) out.push({ f: pl.ini, s: "whoosh2", vol: 0.22 });
      for (const r of pl.e.rotulos ?? []) if (r.cuenta) out.push({ f: T(r.en) + Math.round((r.cuenta.dura ?? 1.6) * FPS), s: "ding", vol: 0.22 });
      for (const gp of pl.e.golpes ?? []) out.push({ f: T(gp.en), s: "golpe", vol: 0.3 });
      for (const so of pl.e.sonidos ?? []) out.push({ f: T(so.en), s: so.s, vol: so.vol ?? 0.4 });
    });
    return out.filter((x) => x.f >= off && (!V || x.f < off + largoV)).map((x) => ({ ...x, f: x.f - off }));
  }, [plan, props.palabras, off, V, largoV]);
  const fundido = (fr: number) => (V ? Math.max(0, Math.min(1, fr / 5, (largoV - fr) / 9)) : 1);

  return (
    <AbsoluteFill style={{ background: "#efe6d2" }}>
      <canvas ref={ref} width={W0} height={H0} style={{ position: "absolute", inset: 0 }} />
      {sonidos.map((x, i) => (
        <Sequence key={i} from={x.f} durationInFrames={Math.round(FPS * 1.6)} name={`sfx ${x.s}`}>
          <Audio src={staticFile(`sfx/${x.s}.wav`)} volume={x.vol} />
        </Sequence>
      ))}
      {props.voz && <Audio src={staticFile(props.voz)} trimBefore={off || undefined} volume={fundido} />}
      {props.musica && <Audio src={staticFile(props.musica)} volume={(fr) => 0.08 * fundido(fr)} loop />}
    </AbsoluteFill>
  );
};
export const _r = rnd;
