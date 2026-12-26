import React from "react";
import { PartProps, rot, SHOE } from "./shared";

/**
 * SEPATU — satu sisi, nempel di ujung kaki. Pivot sama dengan pinggul
 * supaya ikut berputar bareng kaki (atau bisa diputar sendiri buat langkah).
 * side: -1 kiri, +1 kanan.
 */
export const Shoe: React.FC<PartProps & { side: -1 | 1; deg?: number }> = ({
  side,
  deg = 0,
  highlight = true,
}) => {
  const hipX = 200 + side * 34;
  const hipY = 378;
  return (
    <g transform={rot(deg, hipX, hipY)}>
      <path
        d={`M ${hipX - 25} 540 L ${hipX - 25} 518 Q ${hipX - 25} 506 ${hipX - 12} 506
            L ${hipX + 14} 506 Q ${hipX + 27} 506 ${hipX + 27} 520 L ${hipX + 27} 540 Z`}
        fill={SHOE}
      />
      {highlight && <ellipse cx={hipX - 9} cy={514} rx={11} ry={4.5} fill="#FFFFFF" opacity={0.4} />}
      {/* sol putih */}
      <rect x={hipX - 25} y={532} width={52} height={8} rx={4} fill="#FFFFFF" />
    </g>
  );
};
