// VÍDEO 3: «Cómo salir de deudas sin ganar más dinero» (método bola de nieve). Motor 2D de vídeos largos (src/largo/).
// Cada escena = un plano que empieza en una palabra (se busca DESPUÉS del inicio de la escena anterior).
// Gancho (regla del vídeo 1): en los 3 primeros segundos, la bola de nieve de deudas que va hacia el protagonista
// (= la miniatura «SIN GANAR MÁS»). Metáfora: la bola rueda contra ti… o la empujas tú.
import { ActorL, EscenaL, IdeaLarga, ObjetoL, RotuloL } from "../largo/tipos";
import { En } from "../motor/tipos";

// ---- atajos
const R = (en: En, texto: string, y = 150, tam = 100, color?: string, x?: number, hasta?: En): RotuloL => ({ en, texto, y, tam, color, x, hasta });
const N = (en: En, a: number, suf = "", y = 150, tam = 130, extra: Partial<NonNullable<RotuloL["cuenta"]>> = {}, x?: number): RotuloL =>
  ({ en, y, tam, x, cuenta: { de: 0, a, suf, ...extra } });
const marcos = (x: number, y = 860, extra: Partial<ActorL> = {}): ActorL => ({ quien: "marcos", x, y, ...extra });
const tu = (x: number, y = 860, extra: Partial<ActorL> = {}): ActorL => ({ quien: "tu", x, y, ...extra });
const profe1 = (x: number, y = 860, extra: Partial<ActorL> = {}): ActorL => ({ quien: "profe1", x, y, ...extra });
const profe2 = (x: number, y = 860, extra: Partial<ActorL> = {}): ActorL => ({ quien: "profe2", x, y, ...extra });
const gente = (x: number, semilla: number, extra: Partial<ActorL> = {}): ActorL => ({ quien: "gente", semilla, x, y: 860, ...extra });
const app = (x: number, y: number, extra: Partial<ObjetoL> = {}): ObjetoL => ({ tipo: "app", x, y, k: 0.7, ...extra });
const deudas = (extra: Partial<ObjetoL> = {}): ObjetoL => ({ tipo: "deudas", x: 960, y: 600, ...extra });
const bola = (extra: Partial<ObjetoL> = {}): ObjetoL => ({ tipo: "bola", x: 1200, y: 860, r: 200, ...extra });
const lista = (extra: Partial<ObjetoL> = {}): ObjetoL => ({ tipo: "lista", x: 1250, y: 540, k: 0.95, ...extra });
const barra = (de: number, a: number, en: En, extra: Partial<ObjetoL> = {}): ObjetoL => ({ tipo: "barra", x: 960, y: 620, w: 1300, total: 4900, de, a, baja: en, dura: 2.5, tinta: "#3a2a2a", ...extra });
const YA = 0; // palabra 0: ya pasó (deuda tachada desde antes de la escena)
const ROJO = "#c0392b", VERDE = "#3f9a5a", BLANCO = "#ffffff";
const LINEAS = ["Tienda: 300 (30)", "Teléfono: 600 (40)", "Tarjeta: 1.500 (60)", "Moto: 2.500 (90)"];
/** la frase mantra en la ladera: la bola va hacia ti… y en «empujas», la empujas tú */
const mantra = (desde: En): EscenaL => ({
  desde, lugar: "ladera", cam: [1300, 560, 1.0], a: [1250, 580, 1.12],
  actores: [tu(1700, 860, { expr: "shock", acciones: [{ en: "empujas", expr: "grin", x: 1460, dura: 1.2 }] })],
  objetos: [bola({ x: 1300, x2: 1000, r: 200, r2: 210, mueve: "empujas", dura: 1.4 })],
  rotulos: [R("aplasta", "O LA BOLA TE APLASTA", 130, 84, BLANCO), R("empujas", "O LA EMPUJAS TÚ", 245, 110)],
});
// las 4 tarjetas de deudas en la pizarra: centros x = 360, 760, 1160, 1560 (y de las tarjetas ≈ 370-790)
const CX = [360, 760, 1160, 1560];

const escenas: EscenaL[] = [
  // ======== GANCHO (0-12 s): la bola de deudas baja por la loma hacia el protagonista (= la miniatura)
  {
    lugar: "ladera", cam: [1150, 560, 1.0], a: [1300, 600, 1.12],
    actores: [tu(1750, 860, { expr: "shock", mira: -1 })],
    objetos: [bola({ x: 640, y: 640, x2: 1150, y2: 860, r: 190, r2: 230, dura: 3 })],
    rotulos: [R("Quieres", "¿SALIR DE DEUDAS?", 150, 100, BLANCO), R("ganar", "SIN GANAR MÁS", 930, 120)],
  },
  {
    desde: "Mira",
    lugar: "ladera", cam: [1500, 600, 1.15], a: [1700, 600, 1.35],
    actores: [tu(1800, 860, { expr: "shock", mira: -1, acciones: [{ en: "directa", tiembla: true, x: 2150, dura: 1.5, expr: "pained" }] })],
    objetos: [bola({ x: 1150, x2: 1600, r: 220, r2: 270, dura: 4 })],
    rotulos: [R("hecha", "HECHA DE DEUDAS", 930, 90, BLANCO)],
    golpes: [{ en: "directa", z: 1.15 }],
  },
  // ======== identificación
  {
    desde: "Pagas",
    lugar: "salon", cam: [1050, 540, 1.15], a: [1150, 540, 1.3],
    actores: [tu(650, 860, { cosa: "telefono", expr: "neutral" })],
    objetos: [app(1300, 540, { titulo: "Pagos del mes", lineas: ["Tarjeta", "Teléfono a cuotas", "Préstamo"], grande: "-220", grandeColor: ROJO })],
  },
  {
    desde: "Todos",
    lugar: "pizarra", cam: [960, 560, 1.0], a: [960, 600, 1.15],
    objetos: [barra(4900, 4760, "baja")],
    rotulos: [R("baja", "CASI NO BAJA", 150, 110)],
  },
  {
    desde: "suena",
    lugar: "salon", cam: [900, 560, 1.2], a: [900, 600, 1.45],
    actores: [tu(900, 860, { expr: "pained" })],
    objetos: [{ tipo: "facturas", x: 900, y: 560, n: 9, r: 380, delante: true }],
    rotulos: [R("suena", "¿TE SUENA?", 150, 110, BLANCO)],
  },
  {
    desde: "malo",
    lugar: "salon", cam: [900, 600, 1.4], a: [900, 560, 1.2],
    actores: [tu(900, 860, { expr: "pained", acciones: [{ en: "nadie", expr: "shock" }] })],
    rotulos: [R("malo", "NO ES CULPA TUYA", 150, 100, BLANCO)],
  },
  {
    desde: "nadie",
    lugar: "pizarra", cam: [960, 560, 1.0], a: [960, 520, 1.1],
    objetos: [deudas({ sinCifras: true }), { tipo: "interroga", x: 960, y: 220, tam: 160 }],
    rotulos: [R("enseñó", "NADIE TE LO ENSEÑÓ", 930, 90)],
  },
  // ======== promesa
  {
    desde: "Hoy",
    lugar: "pizarra", cam: [960, 560, 1.0], a: [1000, 560, 1.1],
    actores: [marcos(200, 1000, { k: 0.42, expr: "neutral" })],
    objetos: [deudas({ sinCifras: true, x: 1060, k: 0.85 })],
    rotulos: [R("cuatro", "4 DEUDAS", 150, 110), R("sueldo", "SUELDO NORMAL", 930, 80, BLANCO)],
  },
  {
    desde: "salió",
    lugar: "pizarra", cam: [960, 560, 1.1], a: [960, 540, 1.25],
    actores: [marcos(960, 960, { k: 0.5, expr: "smile", acciones: [{ en: "salió", salta: true, expr: "grin" }] })],
    rotulos: [N("diez", 10, " MESES ANTES", 170, 120)],
    golpes: [{ en: "diez", z: 1.12 }],
  },
  {
    desde: "Sin",
    lugar: "pizarra", cam: [960, 540, 1.25], a: [960, 560, 1.1],
    actores: [marcos(960, 960, { k: 0.5, expr: "grin" })],
    rotulos: [R("Sin", "SIN GANAR MÁS", 170, 120)],
  },
  {
    desde: "curioso",
    lugar: "banco", cam: [960, 560, 1.0], a: [1000, 580, 1.15],
    actores: [{ quien: "banquero", x: 1000, y: 860, expr: "smile", acciones: [{ en: "banco", expr: "shock" }] }],
    objetos: [{ tipo: "tacha", x: 1000, y: 600, r: 200, en: "banco", delante: true }],
    rotulos: [R("banco", "NO FUE UN BANCO", 150, 100, BLANCO)],
  },
  {
    desde: "investigadores",
    lugar: "universidad", cam: [960, 560, 1.0], a: [960, 580, 1.12],
    actores: [profe1(620, 860, { expr: "smile" }), profe2(1300, 860, { expr: "smile", acciones: [{ en: "seis", senala: true }] })],
    rotulos: [R("seis", "6.000 PERSONAS", 150, 110), R("llenas", "LLENAS DE DEUDAS", 930, 80, BLANCO)],
  },
  mantra("caminos"),
  // ======== Marcos
  {
    desde: "presento",
    lugar: "calle", cam: [1200, 560, 1.15], a: [1200, 580, 1.3],
    actores: [marcos(1200, 860, { entra: "Marcos", expr: "smile", acciones: [{ en: "Marcos", senala: true }] })],
    rotulos: [R("Marcos", "MARCOS", 150, 110, BLANCO)],
  },
  {
    desde: "Trabaja",
    lugar: "calle", cam: [1000, 560, 1.0], a: [1300, 560, 1.1],
    actores: [marcos(800, 860, { cosa: "telefono", expr: "neutral", acciones: [{ en: "Trabaja", x: 1500, dura: 3.5 }] })],
    rotulos: [R("cobra", "COBRA A FIN DE MES", 150, 90, BLANCO)],
  },
  {
    desde: "tanta",
    lugar: "pizarra", cam: [960, 560, 1.0], a: [960, 580, 1.08],
    actores: [marcos(1760, 1010, { k: 0.38, expr: "nervous" })],
    objetos: [deudas({ sinCifras: true, x: 900, k: 0.85 })],
    rotulos: [R("cuatro", "4 DEUDAS", 150, 110)],
  },
  // las 4 deudas, una a una (la cámara pasa de tarjeta en tarjeta)
  { desde: "Una", lugar: "pizarra", cam: [CX[0], 560, 1.9], a: [CX[0], 560, 2.05], objetos: [deudas({ foco: 0 })] },
  { desde: "teléfono", lugar: "pizarra", cam: [CX[1], 560, 1.9], a: [CX[1], 560, 2.05], objetos: [deudas({ foco: 1 })] },
  { desde: "crédito", lugar: "pizarra", cam: [CX[2], 560, 1.9], a: [CX[2], 560, 2.05], objetos: [deudas({ foco: 2 })] },
  { desde: "Y", lugar: "pizarra", cam: [CX[3], 560, 1.9], a: [CX[3], 560, 2.05], objetos: [deudas({ foco: 3 })] },
  {
    desde: "total",
    lugar: "pizarra", cam: [960, 560, 1.3], a: [960, 560, 1.0],
    objetos: [deudas()],
    rotulos: [R("cuatro", "TOTAL: 4.900", 150, 110)],
    golpes: [{ en: "cuatro", z: 1.08 }],
  },
  {
    desde: "Cuatro",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.1],
    objetos: [{ tipo: "monedas", x: 600, y: 700, x2: 1320, y2: 700, n: 6, curva: 220 }, { tipo: "dinero", x: 960, y: 900, n: 16, k: 1.1, en: "dólares" }],
    rotulos: [R("euros", "4.900 € · $4.900", 150, 100), R("cuenta", "LA CUENTA ES LA MISMA", 930, 80, BLANCO)],
  },
  {
    desde: "mínimas",
    lugar: "pizarra", cam: [960, 600, 1.05], a: [960, 640, 1.2],
    objetos: [deudas()],
    rotulos: [R("doscientos", "220 AL MES", 150, 110)],
  },
  {
    desde: "Puntual",
    lugar: "salon", cam: [1050, 540, 1.15], a: [1100, 560, 1.3],
    actores: [marcos(650, 860, { cosa: "telefono", expr: "smile" })],
    objetos: [app(1300, 540, { titulo: "Pago realizado", lineas: ["4 cuotas mínimas"], grande: "-220 ✓", grandeColor: VERDE })],
    rotulos: [R("Puntual", "PUNTUAL", 150, 100, BLANCO)],
  },
  {
    desde: "pequeña",
    lugar: "pizarra", cam: [CX[0], 560, 1.6], a: [CX[0], 560, 1.85],
    objetos: [deudas({ foco: 0 })],
    rotulos: [R("pequeña", "LA MÁS PEQUEÑA", 150, 90)],
  },
  // ======== la forma de siempre: un poco de todo
  {
    desde: "hace",
    lugar: "pizarra", cam: [960, 560, 1.0], a: [960, 580, 1.08],
    objetos: [deudas({ k: 0.85, y: 640 }), ...CX.map((x, i): ObjetoL => ({ tipo: "monedas", x: 960, y: 160, x2: 960 + (x - 960) * 0.85, y2: 420, n: 3, r: 20, curva: 80 + i * 10 }))],
    rotulos: [R("poco", "UN POCO DE TODO", 120, 80)],
  },
  {
    desde: "espera",
    lugar: "salon", cam: [900, 600, 1.2], a: [900, 600, 1.4],
    actores: [marcos(900, 860, { expr: "whistle" })],
  },
  {
    desde: "aplicación",
    lugar: "salon", cam: [1050, 540, 1.15], a: [1150, 540, 1.3],
    actores: [marcos(650, 860, { cosa: "telefono", expr: "neutral", acciones: [{ en: "debe", expr: "nervous" }] })],
    objetos: [app(1300, 540, { titulo: "Lo que debes", lineas: ["4 deudas"], grande: "4.760", grandeColor: ROJO, en: "aplicación" })],
  },
  {
    desde: "cierra",
    lugar: "salon", cam: [900, 380, 2.0], a: [900, 400, 2.3],
    actores: [marcos(900, 860, { expr: "pained" })],
  },
  {
    desde: "número",
    lugar: "pizarra", cam: [960, 600, 1.1], a: [960, 620, 1.25],
    objetos: [barra(4900, 4820, "mueve")],
    rotulos: [R("mueve", "NO SE MUEVE", 150, 110)],
  },
  {
    desde: "pasado",
    lugar: "salon", cam: [900, 560, 1.2], a: [900, 520, 1.35],
    actores: [tu(900, 860, { cosa: "telefono", expr: "pained" })],
    rotulos: [R("pasado", "¿TE HA PASADO?", 150, 100, BLANCO)],
  },
  {
    desde: "miras",
    lugar: "salon", cam: [900, 420, 1.9], a: [900, 400, 2.1],
    actores: [tu(900, 860, { cosa: "telefono", expr: "pained" })],
  },
  // ======== pasa el tiempo: la primera deuda termina… y su cuota desaparece
  {
    desde: "año",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.12],
    rotulos: [N("trece", 13, "", 470, 260, { pre: "MES " })],
  },
  {
    desde: "termina",
    lugar: "pizarra", cam: [CX[0] + 200, 560, 1.4], a: [CX[0] + 200, 560, 1.55],
    actores: [marcos(CX[0] + 560, 1000, { k: 0.4, expr: "smile", acciones: [{ en: "menos", salta: true, expr: "grin" }] })],
    objetos: [deudas({ tachas: [{ i: 0, en: "tienda" }] })],
    rotulos: [R("menos", "¡UNA MENOS!", 150, 110)],
  },
  {
    desde: "treinta",
    lugar: "pizarra", cam: [960, 540, 1.1], a: [960, 520, 1.25],
    objetos: [{ tipo: "dinero", x: 960, y: 760, n: 10, k: 1.2 }, { tipo: "interroga", x: 1380, y: 420, tam: 200 }],
    rotulos: [R("treinta", "30 LIBRES AL MES", 150, 100)],
  },
  {
    desde: "cena",
    lugar: "calle", cam: [1100, 560, 1.0], a: [1300, 560, 1.12],
    actores: [marcos(900, 860, { expr: "grin", cosa: "telefono", acciones: [{ en: "cena", x: 1500, dura: 3 }] })],
    objetos: [{ tipo: "dinero", x: 1200, y: 400, n: 8, k: 0.8, hasta: "desaparecen" }],
    rotulos: [R("cena", "UNA CENA…", 150, 90, BLANCO, undefined, "pedido"), R("pedido", "UN PEDIDO…", 150, 90, BLANCO)],
  },
  {
    desde: "desaparecen",
    lugar: "pizarra", cam: [960, 540, 1.15], a: [960, 540, 1.0],
    objetos: [{ tipo: "tacha", x: 960, y: 540, r: 180, en: "desaparecen" }],
    rotulos: [R("desaparecen", "¡DESAPARECEN!", 540, 130, ROJO)],
  },
  {
    desde: "diecinueve",
    lugar: "pizarra", cam: [CX[1], 560, 1.5], a: [CX[1] - 100, 560, 1.65],
    objetos: [deudas({ tachas: [{ i: 0, en: YA }, { i: 1, en: "teléfono" }] })],
    rotulos: [R("diecinueve", "MES 19", 150, 110)],
  },
  {
    desde: "también",
    lugar: "salon", cam: [900, 560, 1.2], a: [900, 600, 1.4],
    actores: [marcos(900, 860, { expr: "nervous" })],
    rotulos: [R("desaparece", "TAMBIÉN DESAPARECE", 150, 90, BLANCO)],
  },
  // ======== resultado de la forma de siempre
  {
    desde: "Resultado",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 520, 1.15],
    actores: [marcos(1600, 1000, { k: 0.42, expr: "pained" })],
    rotulos: [N("cuarenta", 40, " MESES", 470, 200)],
    golpes: [{ en: "cuarenta", z: 1.1 }],
  },
  {
    desde: "Tres",
    lugar: "pizarra", cam: [960, 540, 1.15], a: [960, 540, 1.0],
    rotulos: [R("Tres", "3 AÑOS Y 4 MESES", 470, 140)],
  },
  {
    desde: "ochocientos",
    lugar: "pizarra", cam: [960, 600, 1.0], a: [960, 640, 1.15],
    objetos: [{ tipo: "dinero", x: 960, y: 860, n: 40, k: 1.3, dura: 1.5 }],
    rotulos: [R("ochocientos", "+1.800 EN INTERESES", 150, 110, ROJO)],
    golpes: [{ en: "intereses", z: 1.1 }],
  },
  {
    desde: "compraron",
    lugar: "pizarra", cam: [960, 640, 1.15], a: [960, 640, 1.3],
    objetos: [{ tipo: "dinero", x: 960, y: 860, n: 40, k: 1.3, dura: 0.1 }, { tipo: "tacha", x: 960, y: 700, r: 220, en: "compraron", delante: true }],
    rotulos: [R("nada", "NO COMPRARON NADA", 150, 100)],
  },
  // ======== y aún es peor: el pago mínimo
  {
    desde: "peor",
    lugar: "ladera", cam: [1400, 560, 1.05], a: [1600, 600, 1.25],
    actores: [tu(1900, 860, { expr: "shock", mira: -1 })],
    objetos: [bola({ x: 900, x2: 1500, r: 230, r2: 290, dura: 3 })],
    rotulos: [R("peor", "Y AÚN ES PEOR", 150, 110)],
    golpes: [{ en: "peor", z: 1.15 }],
  },
  {
    desde: "Mucha",
    lugar: "banco", cam: [1000, 560, 1.0], a: [1000, 580, 1.12],
    actores: [gente(560, 4, { cosa: "telefono", expr: "neutral" }), { quien: "banquero", x: 1400, y: 860, expr: "smile" }],
    objetos: [app(980, 520, { titulo: "Tu tarjeta", lineas: ["Pago mínimo"], grande: "60", grandeColor: "#2f7f80", k: 0.6 })],
    rotulos: [R("mínimo", "EL PAGO MÍNIMO", 150, 100, BLANCO)],
  },
  {
    desde: "baja",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.1],
    rotulos: [R("baja", "MÍNIMO: 60", 380, 110, undefined, 960, "deuda"), R("deuda", "MÍNIMO: 50 → 40 → 30…", 380, 100), R("deuda", "Y LA DEUDA, CASI IGUAL", 650, 80, ROJO)],
  },
  {
    desde: "favor",
    lugar: "banco", cam: [1300, 560, 1.4], a: [1350, 540, 1.6],
    actores: [{ quien: "banquero", x: 1350, y: 860, expr: "grin" }],
    rotulos: [R("favor", "¿UN FAVOR?", 150, 100, BLANCO, undefined, "No"), R("No", "NO LO ES", 930, 120)],
  },
  {
    desde: "Mira",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 560, 1.1],
    objetos: [{ tipo: "tarjeta", x: 960, y: 560, k: 1.0 }],
    rotulos: [R("quinientos", "1.500 DE DEUDA", 150, 100), R("medio", "2,5 % AL MES", 930, 90, BLANCO), R("mínimo", "SOLO EL MÍNIMO", 930, 90, ROJO)],
  },
  {
    desde: "Cuánto",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 520, 1.15],
    objetos: [{ tipo: "interroga", x: 300, y: 400, tam: 220 }],
    rotulos: [N("ocho", 8, " AÑOS", 470, 220, { pre: "CASI " })],
    golpes: [{ en: "Ocho", z: 1.18 }],
  },
  {
    desde: "pagado",
    lugar: "pizarra", cam: [960, 600, 1.0], a: [960, 640, 1.12],
    objetos: [{ tipo: "dinero", x: 960, y: 880, n: 56, k: 1.3, dura: 2 }],
    rotulos: [R("doscientos", "MÁS DE 3.200", 150, 120, ROJO), R("doble", "¡MÁS DEL DOBLE!", 400, 100)],
  },
  {
    desde: "crecer",
    lugar: "ladera", cam: [1500, 560, 1.1], a: [1750, 600, 1.4],
    actores: [tu(2050, 860, { expr: "shock", mira: -1, acciones: [{ en: "ti", tiembla: true }] })],
    objetos: [bola({ x: 1200, x2: 1700, r: 260, r2: 330, dura: 3.5 })],
    golpes: [{ en: "ti", z: 1.18 }],
  },
  mantra("O"),
  // ======== los investigadores (Kellogg, 2012)
  {
    desde: "Ahora",
    lugar: "universidad", cam: [960, 560, 1.0], a: [960, 520, 1.1],
    rotulos: [R("doce", "2012", 150, 120)],
  },
  {
    desde: "profesores",
    lugar: "universidad", cam: [960, 580, 1.15], a: [960, 580, 1.0],
    actores: [profe1(620, 860, { entra: "profesores", expr: "smile" }), profe2(1300, 860, { entra: "profesores", expr: "smile" })],
    rotulos: [R("Unidos", "UNA UNIVERSIDAD DE EE. UU.", 150, 80, BLANCO)],
  },
  {
    desde: "datos",
    lugar: "universidad", cam: [960, 560, 1.1], a: [960, 540, 1.25],
    actores: [profe1(600, 860, { cosa: "papeles", expr: "shock" })],
    objetos: [{ tipo: "facturas", x: 1200, y: 480, n: 12, r: 380, delante: true }],
    rotulos: [R("seis", "CASI 6.000 PERSONAS", 150, 100)],
  },
  {
    desde: "Todas",
    lugar: "calle", cam: [1200, 560, 1.0], a: [1200, 580, 1.1],
    actores: [gente(800, 11, { expr: "pained" }), gente(1150, 12, { expr: "nervous" }), gente(1500, 13, { expr: "pained" })],
    objetos: [{ tipo: "facturas", x: 1150, y: 520, n: 10, r: 520, delante: true }],
    rotulos: [R("ayuda", "PIDIERON AYUDA", 150, 100, BLANCO)],
  },
  {
    desde: "duro",
    lugar: "universidad", cam: [620, 420, 1.8], a: [620, 400, 2.0],
    actores: [profe1(620, 860, { expr: "pained" })],
  },
  {
    desde: "abandonaron",
    lugar: "calle", cam: [1200, 560, 1.0], a: [1300, 560, 1.1],
    actores: [gente(900, 11, { expr: "pained", acciones: [{ en: "abandonaron", x: 200, dura: 3 }] }), gente(1300, 12, { expr: "pained", acciones: [{ en: "abandonaron", x: 2300, dura: 3.5 }] })],
    rotulos: [R("abandonaron", "MÁS DE 1.500 ABANDONARON", 150, 84, BLANCO)],
  },
  {
    desde: "Ni",
    lugar: "pizarra", cam: [960, 560, 1.0], a: [960, 560, 1.1],
    objetos: [deudas({ sinCifras: true })],
    rotulos: [R("Ni", "NI UNA", 150, 130, ROJO)],
  },
  {
    desde: "plan",
    lugar: "calle", cam: [1400, 560, 1.3], a: [1500, 560, 1.15],
    actores: [gente(1300, 14, { expr: "pained", cosa: "papeles", acciones: [{ en: "dejaron", cosa: "nada", x: 1900, dura: 2.5 }] })],
    rotulos: [R("dejaron", "LO DEJARON", 150, 100, BLANCO)],
  },
  {
    desde: "cansancio",
    lugar: "salon", cam: [900, 560, 1.2], a: [900, 600, 1.4],
    actores: [tu(900, 860, { expr: "pained" })],
    rotulos: [R("cansancio", "CANSANCIO", 150, 110, BLANCO)],
  },
  {
    desde: "Meses",
    lugar: "pizarra", cam: [960, 600, 1.0], a: [960, 620, 1.12],
    objetos: [barra(4900, 4850, "avance")],
    rotulos: [R("avance", "SIN VER AVANCES", 150, 100)],
  },
  {
    desde: "pregunta",
    lugar: "universidad", cam: [960, 560, 1.0], a: [960, 520, 1.15],
    actores: [profe1(400, 860, { expr: "shock" }), profe2(1500, 860, { expr: "smile", acciones: [{ en: "quién", senala: true }] })],
    objetos: [{ tipo: "interroga", x: 1000, y: 330, tam: 180, en: "quién" }],
    rotulos: [R("Quién", "¿QUIÉN SALE DE VERDAD?", 930, 84)],
  },
  {
    desde: "lógico",
    lugar: "pizarra", cam: [960, 560, 1.0], a: [960, 580, 1.1],
    actores: [gente(560, 21, { k: 0.45, y: 1000, expr: "smile", entra: "menos" }), gente(1360, 22, { k: 0.45, y: 1000, expr: "grin", entra: "gana" })],
    rotulos: [R("menos", "¿EL QUE MENOS DEBE?", 150, 70, undefined, 560), R("gana", "¿EL QUE MÁS GANA?", 150, 70, undefined, 1360)],
  },
  {
    desde: "Pues",
    lugar: "pizarra", cam: [960, 560, 1.1], a: [960, 560, 1.0],
    actores: [gente(560, 21, { k: 0.45, y: 1000, expr: "shock" }), gente(1360, 22, { k: 0.45, y: 1000, expr: "shock" })],
    objetos: [{ tipo: "tacha", x: 560, y: 760, r: 150, en: "Pues", delante: true }, { tipo: "tacha", x: 1360, y: 760, r: 150, en: "no", delante: true }],
    rotulos: [R("Pues", "PUES NO", 150, 130, ROJO)],
  },
  {
    desde: "conseguían",
    lugar: "pizarra", cam: [CX[0] + 300, 560, 1.4], a: [CX[0] + 300, 560, 1.55],
    objetos: [deudas({ tachas: [{ i: 0, en: "pequeña" }] })],
    rotulos: [R("primero", "PRIMERO, UNA PEQUEÑA", 150, 90)],
  },
  {
    desde: "probabilidades",
    lugar: "pizarra", cam: [960, 560, 1.0], a: [960, 540, 1.12],
    actores: [marcos(960, 1000, { k: 0.45, expr: "grin", acciones: [{ en: "todas", salta: true }] })],
    rotulos: [R("probabilidades", "MÁS PROBABILIDADES", 150, 100), R("todas", "DE SALIR DE TODAS", 260, 90, BLANCO)],
  },
  {
    desde: "tachada",
    lugar: "salon", cam: [1100, 540, 1.15], a: [1200, 540, 1.3],
    actores: [tu(650, 860, { cosa: "telefono", expr: "smile", acciones: [{ en: "cero", expr: "grin" }] })],
    objetos: [lista({ lineas: LINEAS, tachas: [{ i: 0, en: "tachada" }] })],
    rotulos: [R("cero", "0", 150, 140, VERDE)],
  },
  {
    desde: "fuerza",
    lugar: "salon", cam: [900, 560, 1.2], a: [900, 540, 1.35],
    actores: [tu(900, 860, { expr: "grin", acciones: [{ en: "victoria", salta: true }] })],
    rotulos: [R("victoria", "UNA PEQUEÑA VICTORIA", 150, 90, BLANCO)],
  },
  {
    desde: "difícil",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.12],
    rotulos: [R("semana", "¿LA PRIMERA SEMANA?", 380, 90, BLANCO, undefined, "catorce"), N("catorce", 14, "", 470, 260, { pre: "MES " })],
  },
  {
    desde: "cansado",
    lugar: "ladera", cam: [1700, 560, 1.0], a: [1900, 580, 1.1],
    actores: [tu(1500, 860, { expr: "pained", acciones: [{ en: "cansado", x: 2100, dura: 4.5 }] })],
  },
  // ======== el método de la bola de nieve
  {
    desde: "método",
    lugar: "ladera", cam: [1600, 600, 1.15], a: [1600, 580, 1.0],
    actores: [tu(1950, 860, { expr: "smile", mira: -1 })],
    objetos: [bola({ x: 1600, pagos: true, r: 150, gira: 0 })],
    rotulos: [R("bola", "EL MÉTODO DE LA BOLA DE NIEVE", 150, 76)],
  },
  {
    desde: "Uno",
    lugar: "pizarra", cam: [960, 580, 1.0], a: [960, 600, 1.1],
    objetos: [deudas({ k: 0.85, y: 660 })],
    rotulos: [R("Uno", "1. EL MÍNIMO DE TODAS", 150, 90)],
  },
  {
    desde: "Dos",
    lugar: "pizarra", cam: [960, 580, 1.0], a: [CX[0] + 200, 580, 1.25],
    objetos: [deudas({ k: 0.85, y: 660, foco: 0 }), { tipo: "monedas", x: 960, y: 200, x2: 960 + (CX[0] - 960) * 0.85, y2: 420, n: 5, curva: 120, en: "más" }],
    rotulos: [R("Dos", "2. LO EXTRA, A LA MÁS PEQUEÑA", 150, 76)],
  },
  {
    desde: "secreto",
    lugar: "pizarra", cam: [CX[0] + 200, 580, 1.3], a: [CX[0] + 200, 580, 1.4],
    objetos: [deudas({ tachas: [{ i: 0, en: "terminas" }], cuotas: [{ i: 1, v: 70, en: "Pasa" }] }), { tipo: "flecha", x: CX[0] + 60, y: 380, x2: CX[1] - 60, y2: 380, curva: 120, en: "Pasa" }],
    rotulos: [R("Pasa", "3. SU CUOTA PASA A LA SIGUIENTE", 150, 70)],
  },
  // ======== Marcos, ahora con la bola de nieve
  {
    desde: "Vamos",
    lugar: "calle", cam: [1100, 560, 1.0], a: [1300, 560, 1.1],
    actores: [marcos(800, 860, { expr: "smile", acciones: [{ en: "Vamos", x: 1500, dura: 3 }] })],
    rotulos: [R("Mismo", "MISMO SUELDO", 150, 100, BLANCO)],
  },
  {
    desde: "Mismos",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.1],
    rotulos: [R("doscientos", "220 AL MES", 380, 130), R("Ni", "NI UNO MÁS", 620, 90, BLANCO)],
  },
  {
    desde: "ahora",
    lugar: "pizarra", cam: [CX[0] + 200, 560, 1.4], a: [CX[0] + 200, 560, 1.55],
    objetos: [deudas({ tachas: [{ i: 0, en: "termina" }] })],
  },
  {
    desde: "cenas",
    lugar: "pizarra", cam: [CX[0] + 200, 560, 1.4], a: [CX[1], 560, 1.55],
    objetos: [deudas({ tachas: [{ i: 0, en: YA }], cuotas: [{ i: 1, v: 70, en: "Setenta" }] }), { tipo: "flecha", x: CX[0] + 60, y: 380, x2: CX[1] - 60, y2: 380, curva: 120, en: "suman" }],
    rotulos: [R("suman", "30 + 40 = 70", 150, 110)],
  },
  {
    desde: "Termina",
    lugar: "pizarra", cam: [CX[1] + 200, 560, 1.4], a: [CX[2], 560, 1.55],
    objetos: [deudas({ tachas: [{ i: 0, en: YA }, { i: 1, en: "Termina" }], cuotas: [{ i: 1, v: 70, en: YA }, { i: 2, v: 130, en: "ciento" }] }), { tipo: "flecha", x: CX[1] + 60, y: 380, x2: CX[2] - 60, y2: 380, curva: 120, en: "pasa" }],
    rotulos: [R("ciento", "70 + 60 = 130", 150, 110)],
  },
  {
    desde: "Termina",
    lugar: "pizarra", cam: [CX[2] + 200, 560, 1.4], a: [CX[3], 560, 1.55],
    objetos: [deudas({ tachas: [{ i: 0, en: YA }, { i: 1, en: YA }, { i: 2, en: "Termina" }], cuotas: [{ i: 1, v: 70, en: YA }, { i: 2, v: 130, en: YA }, { i: 3, v: 220, en: "doscientos" }] }), { tipo: "flecha", x: CX[2] + 60, y: 380, x2: CX[3] - 60, y2: 380, curva: 120, en: "moto" }],
    rotulos: [R("doscientos", "130 + 90 = 220", 150, 110)],
  },
  {
    desde: "Hasta",
    lugar: "pizarra", cam: [960, 560, 1.4], a: [960, 560, 1.0],
    objetos: [deudas({ tachas: [{ i: 0, en: YA }, { i: 1, en: YA }, { i: 2, en: YA }, { i: 3, en: "final" }], cuotas: [{ i: 1, v: 70, en: YA }, { i: 2, v: 130, en: YA }, { i: 3, v: 220, en: YA }] })],
  },
  {
    desde: "ves",
    lugar: "ladera", cam: [1600, 580, 1.0], a: [1300, 600, 1.1],
    actores: [tu(2150, 860, { expr: "grin", mira: -1, acciones: [{ en: "crece", x: 1500, dura: 4 }] })],
    objetos: [bola({ x: 1900, x2: 1250, r: 110, r2: 260, pagos: true, mueve: "crece", dura: 4 })],
    rotulos: [R("crece", "LA BOLA CRECE", 150, 110), R("lado", "HACIA EL OTRO LADO", 930, 84, BLANCO)],
  },
  {
    desde: "Resultado",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 520, 1.12],
    actores: [marcos(1600, 1000, { k: 0.42, expr: "grin" })],
    rotulos: [N("Treinta", 30, " MESES", 470, 200), R("cuarenta", "(ANTES: 40)", 700, 80, BLANCO)],
  },
  {
    desde: "Diez",
    lugar: "pizarra", cam: [960, 540, 1.1], a: [960, 540, 1.25],
    actores: [marcos(960, 1000, { k: 0.45, expr: "grin", acciones: [{ en: "Diez", salta: true }] })],
    rotulos: [N("Diez", 10, " MESES ANTES", 200, 120)],
    golpes: [{ en: "Diez", z: 1.12 }],
  },
  {
    desde: "trescientos",
    lugar: "pizarra", cam: [960, 600, 1.0], a: [960, 620, 1.12],
    objetos: [{ tipo: "dinero", x: 960, y: 860, n: 24, k: 1.2, dura: 1.5 }],
    rotulos: [R("trescientos", "CASI 300 MENOS DE INTERESES", 150, 84, VERDE)],
  },
  {
    desde: "Sin",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.1],
    rotulos: [R("Sin", "SIN GANAR MÁS", 380, 110), R("pedir", "SIN OTRO PRÉSTAMO", 560, 90, BLANCO)],
  },
  {
    desde: "soltar",
    lugar: "pizarra", cam: [960, 540, 1.2], a: [960, 540, 1.0],
    rotulos: [R("soltar", "SIN SOLTAR LA CUOTA", 470, 130)],
    golpes: [{ en: "cuota", z: 1.12 }],
  },
  {
    desde: "ojo",
    lugar: "banco", cam: [1000, 560, 1.0], a: [1000, 560, 1.15],
    actores: [{ quien: "banquero", x: 1000, y: 860, sombra: true, expr: "grin" }],
    rotulos: [R("trampa", "UNA TRAMPA", 150, 110, ROJO)],
  },
  mantra("O"),
  // ======== los matemáticos y el método avalancha
  {
    desde: "matemáticos",
    lugar: "universidad", cam: [960, 560, 1.0], a: [1100, 560, 1.15],
    actores: [profe2(1250, 860, { expr: "shock", acciones: [{ en: "mano", senala: true }] })],
    rotulos: [R("matemáticos", "LOS MATEMÁTICOS", 150, 100, BLANCO), R("así", "«ASÍ NO»", 930, 90)],
  },
  {
    desde: "correcto",
    lugar: "pizarra", cam: [960, 580, 1.0], a: [960, 600, 1.1],
    objetos: [deudas({ k: 0.85, y: 660 })],
    rotulos: [R("alto", "PRIMERO, EL INTERÉS MÁS ALTO", 150, 76)],
  },
  {
    desde: "avalancha",
    lugar: "ladera", cam: [1200, 560, 1.0], a: [1200, 580, 1.1],
    rotulos: [R("avalancha", "MÉTODO AVALANCHA", 150, 110, BLANCO), R("teoría", "EN TEORÍA, AHORRA MÁS", 930, 80)],
  },
  {
    desde: "práctica",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.1],
    actores: [marcos(1760, 1010, { k: 0.38, expr: "neutral" })],
    rotulos: [R("cuenta", "BOLA DE NIEVE: 30 MESES", 380, 84), R("treinta", "AVALANCHA: 30 MESES", 560, 84, BLANCO)],
  },
  {
    desde: "ahorra",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.2],
    rotulos: [R("ahorra", "¿CUÁNTO AHORRA?", 150, 90, BLANCO), R("Dos", "2", 500, 300)],
    golpes: [{ en: "Dos", z: 1.15 }],
  },
  {
    desde: "café",
    lugar: "salon", cam: [900, 560, 1.2], a: [900, 520, 1.35],
    actores: [marcos(900, 860, { expr: "grin" })],
    rotulos: [R("café", "NI UN CAFÉ", 150, 110)],
  },
  // ======== el estudio de 2016
  {
    desde: "dieciséis",
    lugar: "universidad", cam: [960, 560, 1.0], a: [960, 580, 1.12],
    actores: [profe1(960, 860, { expr: "smile", entra: "equipo" })],
    rotulos: [R("dieciséis", "2016", 150, 120)],
  },
  {
    desde: "estudió",
    lugar: "calle", cam: [1200, 560, 1.0], a: [1200, 580, 1.12],
    actores: [gente(800, 41, { cosa: "telefono", expr: "neutral" }), gente(1200, 42, { cosa: "telefono", expr: "nervous" }), gente(1600, 43, { cosa: "telefono", expr: "smile" })],
    rotulos: [R("miles", "MILES DE PERSONAS", 150, 90, BLANCO)],
  },
  {
    desde: "concentraban",
    lugar: "pizarra", cam: [960, 580, 1.0], a: [CX[0] + 200, 580, 1.2],
    objetos: [deudas({ k: 0.85, y: 660, foco: 0, sinCifras: true }), { tipo: "monedas", x: 960, y: 200, x2: 960 + (CX[0] - 960) * 0.85, y2: 420, n: 5, curva: 120 }],
    rotulos: [R("rápido", "UNA A UNA: MÁS RÁPIDO", 150, 90)],
  },
  {
    desde: "repartían",
    lugar: "pizarra", cam: [960, 580, 1.0], a: [960, 600, 1.08],
    objetos: [deudas({ k: 0.85, y: 660, sinCifras: true }), ...CX.map((x): ObjetoL => ({ tipo: "monedas", x: 960, y: 160, x2: 960 + (x - 960) * 0.85, y2: 420, n: 2, r: 18, curva: 80 }))],
    rotulos: [R("Marcos", "COMO MARCOS AL PRINCIPIO", 150, 76, BLANCO)],
  },
  {
    desde: "condición",
    lugar: "universidad", cam: [960, 560, 1.15], a: [960, 540, 1.3],
    actores: [profe1(960, 860, { expr: "neutral", acciones: [{ en: "importante", senala: true }] })],
    rotulos: [R("condición", "UNA CONDICIÓN", 150, 100)],
  },
  {
    desde: "parecen",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.1],
    rotulos: [R("parecen", "INTERESES PARECIDOS", 470, 110)],
  },
  {
    desde: "brutal",
    lugar: "salon", cam: [1050, 540, 1.15], a: [1150, 540, 1.3],
    actores: [tu(650, 860, { cosa: "telefono", expr: "shock" })],
    objetos: [app(1300, 540, { titulo: "Préstamo rápido", lineas: ["Interés"], grande: "¡ALTÍSIMO!", grandeColor: ROJO, color: "#8c3b4a", cabecera: "PrestaYa" })],
    rotulos: [R("brutal", "INTERÉS BRUTAL", 150, 100, ROJO)],
  },
  {
    desde: "prestamista",
    lugar: "calle", cam: [1200, 560, 1.15], a: [1250, 560, 1.3],
    actores: [gente(1000, 31, { expr: "pained" }), { quien: "gente", semilla: 32, x: 1450, y: 860, sombra: true, acciones: [{ en: "cobra", senala: true }] }],
    rotulos: [R("cobra", "COBRA CADA SEMANA", 150, 90, BLANCO, undefined, "primero"), R("primero", "ESA VA PRIMERO. SIEMPRE.", 150, 90)],
  },
  {
    desde: "Esa",
    lugar: "pizarra", cam: [960, 540, 1.1], a: [960, 540, 1.3],
    rotulos: [R("bola", "NO ES UNA BOLA DE NIEVE", 380, 80, BLANCO), R("incendio", "¡ES UN INCENDIO!", 560, 130, ROJO)],
    golpes: [{ en: "incendio", z: 1.18 }],
  },
  // ======== la trampa final
  {
    desde: "trampa",
    lugar: "banco", cam: [1000, 560, 1.0], a: [1000, 580, 1.12],
    actores: [{ quien: "banquero", x: 1000, y: 860, expr: "grin" }],
    rotulos: [R("trampa", "LA TRAMPA FINAL", 150, 110, ROJO)],
  },
  {
    desde: "cupo",
    lugar: "salon", cam: [1050, 540, 1.15], a: [1150, 540, 1.3],
    actores: [marcos(650, 860, { cosa: "telefono", expr: "shock", acciones: [{ en: "cupo", expr: "grin" }] })],
    objetos: [app(1300, 540, { titulo: "¡Buenas noticias!", lineas: ["Tu nuevo cupo"], grande: "+1.000", grandeColor: VERDE, en: "cupo" })],
  },
  {
    desde: "oferta",
    lugar: "salon", cam: [1150, 540, 1.3], a: [1250, 540, 1.45],
    actores: [marcos(650, 860, { cosa: "telefono", expr: "grin" })],
    objetos: [app(1300, 540, { titulo: "Oferta para ti", lineas: ["Solo hoy"], grande: "-30 %", grandeColor: ROJO, en: "oferta" })],
  },
  {
    desde: "merezco",
    lugar: "electro", cam: [1200, 560, 1.0], a: [1200, 580, 1.15],
    actores: [marcos(1000, 860, { expr: "grin", acciones: [{ en: "merezco", salta: true }] })],
    rotulos: [R("merezco", "«ME LO MEREZCO»", 150, 100, BLANCO)],
  },
  {
    desde: "sobraba",
    lugar: "pizarra", cam: [960, 600, 1.0], a: [960, 620, 1.12],
    objetos: [{ tipo: "dinero", x: 960, y: 820, n: 10, k: 1.2, hasta: "cosa" }, { tipo: "flecha", x: 960, y: 560, x2: 1700, y2: 300, curva: 100, en: "va" }],
    rotulos: [R("va", "…Y SE VA", 150, 110)],
  },
  {
    desde: "Marcos",
    lugar: "salon", cam: [900, 560, 1.2], a: [900, 600, 1.4],
    actores: [marcos(900, 860, { expr: "pained" })],
  },
  {
    desde: "La",
    lugar: "ladera", cam: [1500, 600, 1.2], a: [1500, 600, 1.3],
    actores: [marcos(1800, 860, { expr: "pained", mira: -1 })],
    objetos: [bola({ x: 1500, pagos: true, r: 130, gira: 0 })],
    rotulos: [R("paró", "LA BOLA SE PARÓ", 150, 100, BLANCO)],
  },
  {
    desde: "fíjate",
    lugar: "pizarra", cam: [CX[0] + 200, 600, 1.3], a: [CX[0] + 200, 640, 1.45],
    objetos: [deudas({ tachas: [{ i: 0, en: YA }, { i: 1, en: YA }] })],
    rotulos: [R("tienda", "30 + 40", 150, 110)],
  },
  {
    desde: "acostumbrado",
    lugar: "salon", cam: [900, 560, 1.2], a: [900, 540, 1.35],
    actores: [marcos(900, 860, { expr: "smile", cosa: "telefono" })],
    rotulos: [R("acostumbrado", "YA VIVÍA SIN ESE DINERO", 150, 76, BLANCO)],
  },
  {
    desde: "echar",
    lugar: "salon", cam: [900, 420, 1.8], a: [900, 400, 2.0],
    actores: [marcos(900, 860, { expr: "smile_closed" })],
  },
  {
    desde: "método",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.12],
    rotulos: [R("ganar", "NO TE PIDE GANAR MÁS", 380, 90, BLANCO), R("usa", "USA LO QUE YA PAGABAS", 560, 100)],
  },
  {
    desde: "celébralo",
    lugar: "salon", cam: [900, 560, 1.2], a: [900, 540, 1.35],
    actores: [tu(900, 860, { expr: "grin", acciones: [{ en: "celébralo", salta: true }] })],
    rotulos: [R("celébralo", "¡CELÉBRALO!", 150, 110)],
  },
  {
    desde: "Táchala",
    lugar: "salon", cam: [1200, 540, 1.3], a: [1250, 540, 1.45],
    actores: [tu(650, 860, { cosa: "telefono", expr: "grin" })],
    objetos: [lista({ lineas: LINEAS, tachas: [{ i: 0, en: "Táchala" }] })],
  },
  {
    desde: "toca",
    lugar: "pizarra", cam: [CX[0] + 200, 580, 1.3], a: [CX[1], 580, 1.45],
    objetos: [deudas({ tachas: [{ i: 0, en: YA }], cuotas: [{ i: 1, v: 70, en: "Pasa" }] }), { tipo: "flecha", x: CX[0] + 60, y: 380, x2: CX[1] - 60, y2: 380, curva: 120, en: "Pasa" }],
    rotulos: [R("toca", "LA CUOTA NO SE TOCA", 150, 90)],
  },
  // ======== la lección
  {
    desde: "lección",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.1],
    rotulos: [R("una", "DE UNA EN UNA", 330, 100), R("pequeña", "DE PEQUEÑA A GRANDE", 520, 100, BLANCO), R("sueltes", "Y NO SUELTES LA CUOTA", 710, 100)],
  },
  // ======== tu bolsillo
  {
    desde: "bolsillo",
    lugar: "salon", cam: [900, 560, 1.15], a: [900, 560, 1.3],
    actores: [tu(900, 860, { expr: "smile" })],
    rotulos: [R("bolsillo", "TU BOLSILLO", 150, 110)],
  },
  {
    desde: "encuentras",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 540, 1.12],
    objetos: [{ tipo: "dinero", x: 960, y: 820, n: 8, k: 1.1 }],
    rotulos: [R("treinta", "+30 AL MES", 380, 140, VERDE)],
  },
  {
    desde: "suscripción",
    lugar: "salon", cam: [1050, 540, 1.15], a: [1150, 540, 1.3],
    actores: [tu(650, 860, { cosa: "telefono", expr: "neutral", acciones: [{ en: "usas", expr: "grin" }] })],
    objetos: [app(1300, 540, { titulo: "Suscripciones", lineas: ["La que no usas"], cambia: ["Activa", "Cancelada"], en2: "usas" })],
  },
  {
    desde: "pedido",
    lugar: "calle", cam: [1200, 560, 1.15], a: [1200, 560, 1.3],
    actores: [tu(1100, 860, { expr: "smile" })],
    objetos: [{ tipo: "tacha", x: 1500, y: 560, r: 120, en: "semana", delante: true }, { tipo: "iconos", x: 1500, y: 560 }],
    rotulos: [R("pedido", "UN PEDIDO MENOS", 150, 100, BLANCO)],
  },
  {
    desde: "Con",
    lugar: "pizarra", cam: [960, 540, 1.0], a: [960, 520, 1.12],
    actores: [marcos(960, 1000, { k: 0.7, expr: "grin" })],
    rotulos: [N("treinta", 25, " MESES", 300, 160)],
  },
  {
    desde: "Quince",
    lugar: "pizarra", cam: [960, 540, 1.1], a: [960, 540, 1.25],
    rotulos: [R("Quince", "TODO PAGADO EN 25 MESES", 330, 80, BLANCO), N("Quince", 15, " MESES ANTES", 520, 140)],
    golpes: [{ en: "Quince", z: 1.1 }],
  },
  {
    desde: "quinientos",
    lugar: "pizarra", cam: [960, 600, 1.0], a: [960, 620, 1.12],
    objetos: [{ tipo: "dinero", x: 960, y: 860, n: 36, k: 1.3, dura: 1.6 }],
    rotulos: [R("quinientos", "+500 PARA TI", 150, 120, VERDE)],
  },
  {
    desde: "mejor",
    lugar: "arbol", cam: [960, 620, 1.2], a: [960, 520, 1.0],
    actores: [marcos(700, 920, { expr: "smile", acciones: [{ en: "veintiséis", expr: "grin" }] })],
    objetos: [{ tipo: "arbol", x: 1250, y: 900, k: 0.9, de: 0.3, a: 1, en: "mejor" }],
    rotulos: [R("veintiséis", "MES 26", 150, 110)],
  },
  {
    desde: "cincuenta",
    lugar: "pizarra", cam: [960, 600, 1.0], a: [960, 620, 1.12],
    objetos: [{ tipo: "dinero", x: 960, y: 860, n: 30, k: 1.3, dura: 1.4 }],
    rotulos: [R("cincuenta", "250 LIBRES CADA MES", 150, 100, VERDE)],
  },
  {
    desde: "suyos",
    lugar: "arbol", cam: [800, 560, 1.3], a: [800, 540, 1.45],
    actores: [marcos(800, 920, { expr: "grin", acciones: [{ en: "suyos", salta: true }] })],
    rotulos: [R("suyos", "AHORA SON SUYOS", 150, 100)],
  },
  {
    desde: "imprevisto",
    lugar: "salon", cam: [900, 560, 1.2], a: [900, 580, 1.35],
    actores: [marcos(900, 860, { expr: "smile_closed" })],
    rotulos: [R("tranquilo", "MÁS TRANQUILO", 150, 100, BLANCO)],
  },
  // ======== acción: esta noche, en el teléfono
  {
    desde: "noche",
    lugar: "salon", noche: true, cam: [900, 560, 1.15], a: [900, 540, 1.3],
    actores: [tu(900, 860, { cosa: "telefono", expr: "smile" })],
    rotulos: [R("noche", "ESTA NOCHE", 150, 110)],
  },
  {
    desde: "notas",
    lugar: "salon", noche: true, cam: [1150, 540, 1.2], a: [1250, 540, 1.4],
    actores: [tu(650, 860, { cosa: "telefono", expr: "neutral" })],
    objetos: [lista({ lineas: ["Quién · cuánto · cuota", ...LINEAS], aparece: true, en: "lista" })],
    rotulos: [R("lista", "HAZ UNA LISTA", 980, 90, BLANCO)],
  },
  {
    desde: "Ordénalas",
    lugar: "salon", noche: true, cam: [1250, 540, 1.4], a: [1250, 520, 1.55],
    actores: [tu(650, 860, { cosa: "telefono", expr: "smile" })],
    objetos: [lista({ lineas: LINEAS, aparece: true, en: "Ordénalas" })],
    rotulos: [R("Ordénalas", "DE PEQUEÑA A GRANDE", 980, 80, BLANCO)],
  },
  {
    desde: "brutal",
    lugar: "salon", noche: true, cam: [1250, 540, 1.4], a: [1250, 500, 1.6],
    actores: [tu(650, 860, { cosa: "telefono", expr: "neutral" })],
    objetos: [lista({ lineas: ["¡Préstamo app!", ...LINEAS] })],
    rotulos: [R("súbela", "LA DEL INTERÉS BRUTAL, ARRIBA", 980, 70, ROJO)],
  },
  {
    desde: "Pon",
    lugar: "salon", noche: true, cam: [1050, 540, 1.15], a: [1150, 540, 1.3],
    actores: [tu(650, 860, { cosa: "telefono", expr: "neutral", acciones: [{ en: "automático", expr: "grin" }] })],
    objetos: [app(1300, 540, { titulo: "Pago automático", lineas: ["Pagos mínimos", "Día después de cobrar"], cambia: ["Desactivado", "Activado"], en2: "automático" })],
  },
  {
    desde: "sobre",
    lugar: "salon", noche: true, cam: [1250, 540, 1.4], a: [1250, 460, 1.6],
    actores: [tu(650, 860, { cosa: "telefono", expr: "smile" })],
    objetos: [lista({ lineas: LINEAS }), { tipo: "monedas", x: 600, y: 300, x2: 1150, y2: 360, n: 4, r: 22, curva: 120 }],
    rotulos: [R("primera", "TODO LO EXTRA, A LA PRIMERA", 980, 70)],
  },
  {
    desde: "termines",
    lugar: "salon", noche: true, cam: [1250, 540, 1.4], a: [1250, 500, 1.5],
    actores: [tu(650, 860, { cosa: "telefono", expr: "grin" })],
    objetos: [lista({ lineas: LINEAS, tachas: [{ i: 0, en: "táchala" }] })],
    rotulos: [R("siguiente", "Y SU CUOTA, A LA SIGUIENTE", 980, 76, BLANCO)],
  },
  {
    desde: "piensas",
    lugar: "salon", cam: [900, 560, 1.2], a: [900, 600, 1.35],
    actores: [tu(900, 860, { expr: "nervous" })],
    rotulos: [R("funcionar", "«ESTO NO VA A FUNCIONAR»", 150, 80, BLANCO)],
  },
  {
    desde: "pensaba",
    lugar: "calle", cam: [1200, 560, 1.15], a: [1200, 580, 1.3],
    actores: [marcos(1200, 860, { expr: "nervous" })],
  },
  {
    desde: "estudio",
    lugar: "universidad", cam: [960, 560, 1.0], a: [960, 540, 1.12],
    actores: [profe1(620, 860, { expr: "smile" }), profe2(1300, 860, { expr: "smile" })],
    rotulos: [R("estudio", "CASI 6.000 PERSONAS", 930, 80, BLANCO)],
  },
  {
    desde: "empieza",
    lugar: "salon", cam: [1150, 540, 1.2], a: [1250, 540, 1.4],
    actores: [tu(650, 860, { cosa: "telefono", expr: "smile", acciones: [{ en: "puede", expr: "grin", salta: true }] })],
    objetos: [lista({ lineas: LINEAS, tachas: [{ i: 0, en: "pequeña" }] })],
    rotulos: [R("puede", "SÍ SE PUEDE", 150, 120)],
  },
  // ======== cierre: la bola de pagos
  {
    desde: "principio",
    lugar: "ladera", cam: [1700, 620, 1.3], a: [1650, 620, 1.4],
    actores: [tu(1900, 860, { expr: "smile", mira: -1 })],
    objetos: [bola({ x: 1700, r: 80, pagos: true, gira: 0 })],
    rotulos: [R("Treinta", "30 AL MES", 150, 110)],
  },
  {
    desde: "tachas",
    lugar: "ladera", cam: [1600, 600, 1.2], a: [1400, 600, 1.05],
    actores: [tu(1900, 860, { expr: "grin", mira: -1, acciones: [{ en: "tachas", x: 1550, dura: 3.5 }] })],
    objetos: [bola({ x: 1700, x2: 1250, r: 80, r2: 230, pagos: true, mueve: "tachas", dura: 3.5 })],
    rotulos: [R("grande", "MÁS GRANDE", 150, 110)],
  },
  {
    desde: "corres",
    lugar: "ladera", cam: [1300, 580, 1.0], a: [1150, 580, 1.08],
    actores: [tu(1650, 860, { expr: "smile_closed", mira: -1, acciones: [{ en: "corres", x: 1350, dura: 3 }] })],
    objetos: [bola({ x: 1250, x2: 950, r: 230, r2: 250, pagos: true, mueve: "corres", dura: 3 })],
  },
  {
    desde: "estaba",
    lugar: "ladera", cam: [1300, 560, 1.0], a: [1300, 560, 1.1],
    actores: [tu(1750, 860, { expr: "neutral", mira: -1 })],
    objetos: [bola({ x: 1250, r: 230, gira: 0 })],
    rotulos: [R("deudas", "ESTABA HECHA DE DEUDAS", 150, 90, BLANCO)],
  },
  {
    desde: "pagos",
    lugar: "ladera", cam: [1100, 560, 1.0], a: [900, 520, 1.05],
    actores: [tu(1550, 860, { expr: "grin", mira: -1, acciones: [{ en: "rueda", x: 1150, dura: 3 }] })],
    objetos: [bola({ x: 1250, x2: 850, y2: 740, r: 230, r2: 240, pagos: true, mueve: "rueda", dura: 3 })],
    rotulos: [R("pagos", "AHORA, DE PAGOS", 150, 110)],
  },
  mantra("O"),
];

export const idea3: IdeaLarga = { n: 3, titulo: "Cómo salir de deudas sin ganar más dinero", largo: true, escenas };
