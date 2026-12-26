import React from "react";
import { PartProps, rot, SKIN } from "./shared";

/**
 * TANGAN — satu lengan terlentang horizontal (T-pose).
 * Terdiri dari lengan baju (bahu→siku) + lengan bawah kulit (siku→tangan).
 * side: -1 kiri, +1 kanan. Pivot bahu dan siku terpisah buat rig.
 */
export const Arm: React.FC<
  PartProps & {
    side: -1 | 1;
    shirt: string;
    skin?: string;
    /** Putar bahu. Kiri: negatif turun. Kanan: positif turun. */
    shoulderDeg?: number;
    /** Putar siku, relatif terhadap lengan atas. */
    elbowDeg?: number;
  }
> = ({ side, shirt, skin = SKIN, shoulderDeg = 0, elbowDeg = 0, highlight = true }) => {
  const shoulderX = 200 + side * 62;
  const shoulderY = 268;
  const elbowX = 200 + side * 122;
  const upperX = side < 0 ? elbowX : shoulderX - 14;
  const foreX = side < 0 ? 22 : elbowX - 4;
  return (
    <g transform={rot(shoulderDeg, shoulderX, shoulderY)}>
      {/* lengan bawah + tangan, pivot di siku */}
      <g transform={rot(elbowDeg, elbowX, shoulderY)}>
        <rect x={foreX} y={shoulderY - 16} width={78} height={32} rx={16} fill={skin} />
        {highlight && (
          <rect x={foreX + 10} y={shoulderY - 13} width={52} height={9} rx={4.5} fill="#FFFFFF" opacity={0.45} />
        )}
      </g>
      {/* lengan baju */}
      <rect x={upperX} y={shoulderY - 24} width={76} height={48} rx={22} fill={shirt} />
      {highlight && (
        <>
          <rect x={upperX + 9} y={shoulderY - 20} width={54} height={11} rx={5.5} fill="#FFFFFF" opacity={0.18} />
          <rect x={upperX + 9} y={shoulderY + 13} width={54} height={8} rx={4} fill="#000000" opacity={0.1} />
        </>
      )}
    </g>
  );
};
