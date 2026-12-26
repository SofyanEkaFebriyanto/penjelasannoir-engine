import React from "react";
import { PartProps, SKIN } from "./shared";

/** WAJAH — bentuk dasar kulit + kedalaman (highlight dahi, blush, bayangan dagu).
 *  Mata dan rambut bagian terpisah. */
export const Face: React.FC<PartProps & { skin?: string }> = ({ skin = SKIN, highlight = true }) => (
  <>
    <rect x={112} y={84} width={176} height={142} rx={52} fill={skin} />
    {highlight && (
      <>
        <ellipse cx={172} cy={136} rx={34} ry={12} fill="#FFFFFF" opacity={0.18} />
        <ellipse cx={138} cy={184} rx={17} ry={10} fill="#F49B8A" opacity={0.35} />
        <ellipse cx={262} cy={184} rx={17} ry={10} fill="#F49B8A" opacity={0.35} />
        <path d="M 150 218 Q 200 234 250 218 Q 200 226 150 218 Z" fill="#000000" opacity={0.07} />
      </>
    )}
  </>
);
