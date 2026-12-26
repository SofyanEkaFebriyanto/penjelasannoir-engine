import React from "react";
import { PANTS, PartProps, rot } from "./shared";

/**
 * KAKI — celana satu sisi, lurus ke bawah. Sepatu bagian terpisah (Shoe).
 * side: -1 kiri, +1 kanan. Pivot di pinggul.
 */
export const Leg: React.FC<
  PartProps & { side: -1 | 1; deg?: number; pants?: string }
> = ({ side, deg = 0, pants = PANTS, highlight = true }) => {
  const hipX = 200 + side * 34;
  const hipY = 378;
  return (
    <g transform={rot(deg, hipX, hipY)}>
      <rect x={hipX - 23} y={hipY - 6} width={46} height={138} rx={10} fill={pants} />
      {highlight && (
        <>
          <rect x={hipX - 17} y={hipY + 4} width={11} height={116} rx={5.5} fill="#FFFFFF" opacity={0.09} />
          <rect x={hipX + 12} y={hipY + 4} width={8} height={116} rx={4} fill="#000000" opacity={0.14} />
        </>
      )}
    </g>
  );
};
