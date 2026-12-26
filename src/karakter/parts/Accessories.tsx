import React from "react";
import { HAIR } from "./shared";
import type { Accessory } from "../characters";

/** AKSESORI — kacamata, pita, bando, kumis, anting, bintik wajah.
 *  Digambar di atas wajah/rambut, ikut pivot kepala. */
export const Accessories: React.FC<{ items?: Accessory[] }> = ({ items = [] }) => (
  <>
    {items.includes("bintik") && (
      <g fill="#A96A44" opacity={0.8}>
        <circle cx={146} cy={176} r={3} />
        <circle cx={158} cy={182} r={3} />
        <circle cx={136} cy={184} r={2.6} />
        <circle cx={254} cy={176} r={3} />
        <circle cx={242} cy={182} r={3} />
        <circle cx={264} cy={184} r={2.6} />
        <circle cx={200} cy={180} r={2.6} />
      </g>
    )}
    {items.includes("anting") && (
      <>
        <circle cx={110} cy={196} r={7} fill="none" stroke="#F2C531" strokeWidth={4} />
        <circle cx={290} cy={196} r={7} fill="none" stroke="#F2C531" strokeWidth={4} />
      </>
    )}
    {items.includes("bando") && (
      <path
        d="M 116 132 C 124 76 160 50 200 50 C 240 50 276 76 284 132
           L 268 136 C 260 90 234 68 200 68 C 166 68 140 90 132 136 Z"
        fill="#D64545"
      />
    )}
    {items.includes("pita") && (
      <>
        {[104, 296].map((cx) => (
          <g key={cx}>
            <path d={`M ${cx} 92 L ${cx - 24} 76 L ${cx - 22} 108 Z`} fill="#F04B6B" />
            <path d={`M ${cx} 92 L ${cx + 24} 76 L ${cx + 22} 108 Z`} fill="#F04B6B" />
            <circle cx={cx} cy={92} r={8} fill="#D63A5C" />
          </g>
        ))}
      </>
    )}
    {items.includes("kumis") && (
      <path
        d="M 200 184
           C 188 174 168 174 158 184 C 170 192 190 192 200 188
           C 210 192 230 192 242 184 C 232 174 212 174 200 184 Z"
        fill="#B8B8BC"
      />
    )}
    {items.includes("kacamata") && (
      <g fill="none" stroke={HAIR} strokeWidth={6}>
        <circle cx={163} cy={158} r={27} fill="#FFFFFF" fillOpacity={0.14} />
        <circle cx={237} cy={158} r={27} fill="#FFFFFF" fillOpacity={0.14} />
        <path d="M 190 152 Q 200 144 210 152" />
        <path d="M 136 150 L 114 142 M 264 150 L 286 142" />
      </g>
    )}
  </>
);
