import React from "react";
import { HAIR } from "./shared";

/** Bentuk mata per ekspresi. */
export type EyeExpression =
  | "normal"
  | "senang"
  | "sedih"
  | "marah"
  | "kaget"
  | "ngantuk"
  | "cinta"
  | "pusing";

/**
 * Helper kedip otomatis buat Remotion: kasih frame + fps, balik nilai
 * eyeOpen (1 terbuka, 0.1 merem). Kedip tiap `everySeconds` detik,
 * nutup-buka selama ~6 frame. Kasih `offsetFrames` beda per karakter
 * supaya kedipnya nggak barengan.
 *
 *   const eyeOpen = blinkEyeOpen(frame, fps);
 *   <ChibiCharacter rig={{ eyeOpen }} />
 */
export const blinkEyeOpen = (
  frame: number,
  fps: number,
  everySeconds = 3,
  offsetFrames = 0,
): number => {
  const cycle = Math.max(1, Math.round(fps * everySeconds));
  const phase = ((frame + offsetFrames) % cycle + cycle) % cycle;
  if (phase > 6) return 1;
  // 0→3 nutup, 3→6 buka lagi
  return phase <= 3 ? 1 - (phase / 3) * 0.9 : 0.1 + ((phase - 3) / 3) * 0.9;
};

const heart = (cx: number, cy: number) =>
  `M ${cx} ${cy + 12}
   C ${cx - 18} ${cy - 2} ${cx - 14} ${cy - 16} ${cx - 6} ${cy - 16}
   C ${cx - 2} ${cy - 16} ${cx} ${cy - 12} ${cx} ${cy - 9}
   C ${cx} ${cy - 12} ${cx + 2} ${cy - 16} ${cx + 6} ${cy - 16}
   C ${cx + 14} ${cy - 16} ${cx + 18} ${cy - 2} ${cx} ${cy + 12} Z`;

/**
 * MATA — bagian terpisah. Bentuknya ikut `expression`, dan `eyeOpen`
 * (1 terbuka, 0.1 merem) tetap jalan buat kedip di bentuk yang punya bola mata.
 */
export const Eyes: React.FC<{ expression?: EyeExpression; eyeOpen?: number }> = ({
  expression = "normal",
  eyeOpen = 1,
}) => {
  const line = {
    stroke: HAIR,
    strokeWidth: 6,
    strokeLinecap: "round" as const,
    fill: "none",
  };
  const dots = (
    <g transform={`translate(0 ${158 * (1 - eyeOpen)}) scale(1 ${eyeOpen})`}>
      <circle cx={163} cy={158} r={9} fill={HAIR} />
      <circle cx={237} cy={158} r={9} fill={HAIR} />
    </g>
  );

  switch (expression) {
    case "senang":
      return (
        <>
          <path d="M 149 164 Q 163 148 177 164" {...line} />
          <path d="M 223 164 Q 237 148 251 164" {...line} />
        </>
      );
    case "ngantuk":
      return (
        <>
          <path d="M 149 154 Q 163 166 177 154" {...line} />
          <path d="M 223 154 Q 237 166 251 154" {...line} />
        </>
      );
    case "cinta":
      return (
        <>
          <path d={heart(163, 158)} fill="#F04B6B" />
          <path d={heart(237, 158)} fill="#F04B6B" />
        </>
      );
    case "pusing":
      return (
        <>
          <path d="M 153 148 L 173 168 M 173 148 L 153 168" {...line} />
          <path d="M 227 148 L 247 168 M 247 148 L 227 168" {...line} />
        </>
      );
    case "kaget":
      return (
        <g transform={`translate(0 ${158 * (1 - eyeOpen)}) scale(1 ${eyeOpen})`}>
          <circle cx={163} cy={158} r={15} fill="#FFFFFF" />
          <circle cx={237} cy={158} r={15} fill="#FFFFFF" />
          <circle cx={163} cy={160} r={6} fill={HAIR} />
          <circle cx={237} cy={160} r={6} fill={HAIR} />
        </g>
      );
    case "sedih":
      return (
        <>
          <path d="M 146 146 L 178 134" {...line} strokeWidth={5} />
          <path d="M 254 146 L 222 134" {...line} strokeWidth={5} />
          {dots}
        </>
      );
    case "marah":
      return (
        <>
          <path d="M 146 132 L 178 146" {...line} strokeWidth={6} />
          <path d="M 254 132 L 222 146" {...line} strokeWidth={6} />
          {dots}
        </>
      );
    default:
      return dots;
  }
};
