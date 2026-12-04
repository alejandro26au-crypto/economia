// Todas las ideas. Para añadir una: crea su ficha y guion («./canal guion nuevo N …»), src/ideas/N.ts y apúntala aquí.
// 8.ts = EJEMPLO: el vídeo de los submarinos de Holland del canal del océano (formato vertical, motor 3D).
// IDEAS_LARGAS = vídeos largos del canal con el motor 2D (src/largo/), composición «largo».
import { Idea } from "../motor/tipos";
import { IdeaLarga } from "../largo/tipos";
import { idea8 } from "./8";
import { idea1 } from "./1";
import { idea2 } from "./2";
import { idea3 } from "./3";

export const IDEAS: Idea[] = [idea8];
export const IDEAS_LARGAS: IdeaLarga[] = [idea1, idea2, idea3];
