// Hoja de GESTOS del motor largo: los 15 gestos de brazos con el protagonista (para revisarlos de un vistazo).
import React, { useEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { GESTOS } from "../personaje/toon";
import { gente } from "../largo/base";
import { traje } from "../largo/reparto";

export const GestosDemo: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const g = ref.current!.getContext("2d")!;
    g.fillStyle = "#efe6d2"; g.fillRect(0, 0, 1920, 1080);
    const exprs = { pensar: "neutral", cabeza: "pained", cara: "pained", encoge: "nervous", celebra: "laugh", puno: "grin", pulgar: "smile", rasca: "nervous", para: "stern", jarras: "stern", cruzados: "stern" } as Record<string, string>;
    GESTOS.forEach((ges, i) => {
      const x = 130 + (i % 8) * 237, y = i < 8 ? 500 : 1030;
      gente(g, traje(i % 2 ? "marcos" : "tu"), x, y, 0.36, { mode: "stand", expr: (exprs[ges] ?? "smile") as never, pose: ges, poseK: 1, seed: 3 });
      g.font = "30px sans-serif"; g.fillStyle = "#222"; g.textAlign = "center"; g.fillText(ges, x, y + 32 - (i < 8 ? 0 : 0) - 0);
    });
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={1920} height={1080} /></AbsoluteFill>;
};
