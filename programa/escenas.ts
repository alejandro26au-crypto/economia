// Segundo central de cada escena de un vídeo LARGO, con el mismo cálculo que el montaje (planificar de Largo.tsx).
// node salida/escenas.js salida/props-N.json  →  JSON con [segundo, …]. Lo usa «canal revisar».
import { readFileSync } from "fs";
import { planificar } from "../src/largo/Largo";
import { IDEAS_LARGAS } from "../src/ideas/lista";

const props = JSON.parse(readFileSync(process.argv[2], "utf-8"));
const idea = IDEAS_LARGAS.find((x) => x.n === props.n);
if (!idea) { console.log("[]"); process.exit(0); }
console.log(JSON.stringify(planificar(idea, props).map((p) => Math.round(((p.ini + p.fin) / 2 / 30) * 100) / 100)));
