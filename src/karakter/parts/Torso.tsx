import React from "react";
import { PartProps, SKIN } from "./shared";

/** BADAN — torso + kerah. Style: kaos, hoodie, dress, kuno (tunika + selempang + ikat tali). */
export const Torso: React.FC<
  PartProps & { shirt: string; skin?: string; style?: "kaos" | "hoodie" | "dress" | "kuno" }
> = ({ shirt, skin = SKIN, style = "kaos", highlight = true }) => (
  <>
    {style === "kuno" ? (
      <path
        d="M 140 244
           Q 140 228 158 226
           L 242 226
           Q 260 228 260 244
           L 272 396
           L 248 380 L 224 398 L 200 382 L 176 398 L 152 380 L 128 396 Z"
        fill={shirt}
      />
    ) : style === "dress" ? (
      <path
        d="M 142 244
           Q 142 228 160 226
           L 240 226
           Q 258 228 258 244
           L 282 392
           Q 284 410 264 410
           L 136 410
           Q 116 410 118 392 Z"
        fill={shirt}
      />
    ) : (
      <path
        d="M 140 244
           Q 140 228 158 226
           L 242 226
           Q 260 228 260 244
           L 266 356
           Q 267 384 242 384
           L 158 384
           Q 133 384 134 356 Z"
        fill={shirt}
      />
    )}
    {highlight && (
      <>
        {/* highlight dada kiri, bayangan sisi kanan + bawah baju */}
        <rect x={152} y={242} width={18} height={118} rx={9} fill="#FFFFFF" opacity={0.13} />
        <path d="M 244 232 L 260 244 L 266 356 Q 267 384 242 384 L 238 384 Z" fill="#000000" opacity={0.1} />
        <rect x={140} y={362} width={122} height={16} rx={8} fill="#000000" opacity={0.08} />
      </>
    )}
    {style === "hoodie" && (
      <>
        {/* kantong kanguru + tali hoodie */}
        <path
          d="M 162 330 L 238 330 L 248 378 L 152 378 Z"
          fill="#000000"
          opacity={0.14}
        />
        <path
          d="M 186 240 L 182 272 M 214 240 L 218 272"
          stroke="#FFFFFF"
          strokeWidth={6}
          strokeLinecap="round"
          opacity={0.85}
        />
        <circle cx={182} cy={276} r={5} fill="#FFFFFF" opacity={0.85} />
        <circle cx={218} cy={276} r={5} fill="#FFFFFF" opacity={0.85} />
      </>
    )}
    {style === "kuno" && (
      <>
        {/* selempang diagonal + ikat pinggang tali */}
        <path d="M 146 238 L 188 226 L 262 348 L 262 384 L 238 384 L 146 268 Z" fill="#000000" opacity={0.18} />
        <rect x={136} y={330} width={128} height={17} rx={8.5} fill="#8A5A3B" />
        <circle cx={200} cy={338} r={11} fill="#6B4226" />
        <path d="M 194 346 q -6 22 -14 30 M 206 346 q 6 22 14 30" stroke="#8A5A3B" strokeWidth={7} fill="none" strokeLinecap="round" />
      </>
    )}
    {/* kerah */}
    <path d="M 172 226 Q 200 246 228 226 L 228 214 L 172 214 Z" fill={skin} />
    {highlight && (
      <path d="M 178 224 Q 200 240 222 224 Q 200 232 178 224 Z" fill="#000000" opacity={0.12} />
    )}
  </>
);
