// Segundo central de cada escena de un vídeo LARGO, con el mismo cálculo que el montaje (planificar de Largo.tsx).
// node salida/escenas.js salida/props-N.json  →  JSON con [segundo, …]. Lo usa «canal revisar».
import { readFileSync } from "fs";
import { planificar } from "../src/largo/Largo";
import { IDEAS_LARGAS } from "../src/ideas/lista";

const props = JSON.parse(readFileSync(process.argv[2], "utf-8"));
const idea = IDEAS_LARGAS.find((x) => x.n === props.n);
if (!idea) { console.log("[]"); process.exit(0); }
console.log(JSON.stringify(planificar(idea, props).map((p) => Math.round(((p.ini + p.fin) / 2 / 30) * 100) / 100)));

// node salida/escenas.js salida/props-N.json gestos  →  avisos de GESTOS repetidos (regla del usuario, 4 dic 2026):
// el mismo personaje con el mismo gesto y la misma cara en escenas seguidas, o 3 escenas seguidas con los brazos caídos.
if (process.argv[3] === "gestos") {
  const plan = planificar(idea, props), avisos: string[] = [];
  const firma = (e: (typeof plan)[number]["e"]) => (e.actores ?? []).map((a) => {
    const g = a.gesto ?? a.acciones?.find((x) => x.gesto)?.gesto ?? "nada";
    return { q: a.quien + (a.semilla ?? ""), g, ex: a.expr ?? a.acciones?.find((x) => x.expr)?.expr ?? "neutral" };
  });
  const quietos: Record<string, number> = {};
  plan.forEach((p, i) => {
    const ahora = firma(p.e), antes = i > 0 ? firma(plan[i - 1].e) : [];
    for (const a of ahora) {
      if (a.g !== "nada" && antes.some((b) => b.q === a.q && b.g === a.g)) avisos.push(`escena ${i + 1} (${(p.ini / 30).toFixed(1)} s): ${a.q} repite el gesto «${a.g}»`);
      quietos[a.q] = a.g === "nada" ? (quietos[a.q] ?? 0) + 1 : 0;
      if (quietos[a.q] === 3) avisos.push(`escena ${i + 1} (${(p.ini / 30).toFixed(1)} s): ${a.q} lleva 3 escenas con los brazos caídos`);
    }
    for (const q of Object.keys(quietos)) if (!ahora.some((a) => a.q === q)) quietos[q] = 0;
  });
  console.error(avisos.length ? "⚠️  GESTOS:\n   · " + avisos.join("\n   · ") : "✓ Gestos variados.");
}
