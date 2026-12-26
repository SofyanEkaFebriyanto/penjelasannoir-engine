import React from "react";
import { HAIR } from "./shared";

/** Ekspresi mulut yang tersedia. */
export type MouthExpression =
  | "senyum"
  | "datar"
  | "o"
  | "sedih"
  | "buka"
  | "ketawa"
  | "marah";

/**
 * MULUT — bagian terpisah, di tengah wajah bawah mata (200, 190).
 * Ganti ekspresi lewat prop, atau animasikan `open` (0 tertutup, 1 terbuka
 * penuh) buat ngomong/lip-sync sederhana di Remotion.
 */
export const Mouth: React.FC<{
  expression?: MouthExpression;
  /** 0..1, membuka mulut dari ekspresi dasarnya. Default 0. */
  open?: number;
}> = ({ expression = "senyum", open = 0 }) => {
  const stroke = {
    stroke: HAIR,
    strokeWidth: 5,
    strokeLinecap: "round" as const,
    fill: "none",
  };

  if (expression === "o" || open > 0.55) {
    const ry = expression === "o" ? 10 : 6 + open * 12;
    return <ellipse cx={200} cy={192} rx={9} ry={ry} fill="#8A4B3A" />;
  }
  if (expression === "buka") {
    return (
      <>
        <path d="M 180 186 Q 200 216 220 186 Q 200 196 180 186 Z" fill="#8A4B3A" />
        <path d="M 188 202 Q 200 210 212 202 Q 200 206 188 202 Z" fill="#E58A8A" />
      </>
    );
  }
  if (expression === "ketawa") {
    return (
      <>
        <path d="M 176 184 Q 200 224 224 184 Q 200 196 176 184 Z" fill="#8A4B3A" />
        <path d="M 186 206 Q 200 216 214 206 Q 200 211 186 206 Z" fill="#E58A8A" />
      </>
    );
  }
  if (expression === "marah") {
    return <path d="M 184 200 L 192 192 L 200 200 L 208 192 L 216 200" {...stroke} />;
  }
  if (expression === "datar") {
    return <path d="M 186 192 L 214 192" {...stroke} />;
  }
  if (expression === "sedih") {
    return <path d="M 184 198 Q 200 184 216 198" {...stroke} />;
  }
  // senyum, makin terbuka makin dalam lengkungnya
  const depth = 14 + open * 16;
  return <path d={`M 182 188 Q 200 ${188 + depth} 218 188`} {...stroke} />;
};
