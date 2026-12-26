import React from "react";
import { HAIR, PartProps, rot } from "./shared";
import type { HairStyle } from "../characters";

/**
 * RAMBUT — semua gaya, dua layer:
 * HairBack digambar di belakang wajah (rambut panjang, bob, hijab, kuncir),
 * HairFront di atas wajah (poni, topi, bagian atas hijab).
 * Warna dari config karakter, highlight layer terpisah seperti bagian lain.
 */

const shine = (d: string, opacity = 0.18) => (
  <path d={d} fill="#FFFFFF" opacity={opacity} />
);

export const HairBack: React.FC<
  PartProps & { style: HairStyle; color: string; headwearColor?: string }
> = ({ style, color, headwearColor, highlight = true }) => {
  switch (style) {
    case "bob":
    case "bob-pendek": {
      const bottom = style === "bob" ? 240 : 212;
      return (
        <>
          {style === "bob" && (
            <ellipse cx={104} cy={118} rx={30} ry={58} fill={color} transform={rot(18, 104, 118)} />
          )}
          {highlight && style === "bob" && (
            <ellipse cx={94} cy={96} rx={9} ry={34} fill="#FFFFFF" opacity={0.16} transform={rot(18, 94, 96)} />
          )}
          <path
            d={`M 200 48
                C 268 48 306 92 306 156
                C 306 196 300 ${bottom - 14} 284 ${bottom}
                C 272 ${bottom - 14} 258 ${bottom - 18} 246 ${bottom - 24}
                L 154 216
                C 142 ${bottom - 18} 128 ${bottom - 14} 116 ${bottom}
                C 100 ${bottom - 14} 94 196 94 156
                C 94 92 132 48 200 48 Z`}
            fill={color}
          />
          {highlight && shine("M 124 96 C 142 66 184 54 226 58 C 188 64 154 78 136 106 Z")}
        </>
      );
    }
    case "panjang":
      return (
        <>
          <path
            d="M 200 46
               C 272 46 310 94 308 170
               L 314 300 Q 314 322 292 320 L 262 316
               L 138 316 L 108 320 Q 86 322 86 300
               L 92 170 C 90 94 128 46 200 46 Z"
            fill={color}
          />
          {highlight && (
            <>
              <rect x={104} y={150} width={13} height={140} rx={6.5} fill="#FFFFFF" opacity={0.13} />
              <rect x={284} y={150} width={13} height={140} rx={6.5} fill="#FFFFFF" opacity={0.13} />
            </>
          )}
        </>
      );
    case "hijab":
      return (
        <>
          <path
            d="M 200 36
               C 276 36 316 92 314 168
               L 318 268 Q 319 296 290 294 L 110 294
               Q 81 296 82 268 L 86 168
               C 84 92 124 36 200 36 Z"
            fill={headwearColor ?? "#B79CED"}
          />
          {highlight && shine("M 118 96 C 138 60 186 46 232 52 C 192 58 156 74 134 106 Z", 0.22)}
        </>
      );
    case "kuncir-dua":
      return (
        <>
          <ellipse cx={82} cy={150} rx={32} ry={72} fill={color} transform={rot(14, 82, 150)} />
          <ellipse cx={318} cy={150} rx={32} ry={72} fill={color} transform={rot(-14, 318, 150)} />
          {highlight && (
            <>
              <ellipse cx={72} cy={122} rx={9} ry={40} fill="#FFFFFF" opacity={0.15} transform={rot(14, 72, 122)} />
              <ellipse cx={328} cy={122} rx={9} ry={40} fill="#FFFFFF" opacity={0.15} transform={rot(-14, 328, 122)} />
            </>
          )}
          <path
            d="M 200 48 C 268 48 306 92 306 150 L 94 150 C 94 92 132 48 200 48 Z"
            fill={color}
          />
        </>
      );
    case "kepang":
      return (
        <>
          {[0, 1, 2, 3].map((i) => (
            <React.Fragment key={`l${i}`}>
              <ellipse cx={96 - i * 3} cy={168 + i * 34} rx={24 - i * 2} ry={22} fill={color} transform={rot(20, 96, 168 + i * 34)} />
              <ellipse cx={304 + i * 3} cy={168 + i * 34} rx={24 - i * 2} ry={22} fill={color} transform={rot(-20, 304, 168 + i * 34)} />
            </React.Fragment>
          ))}
          <circle cx={84} cy={306} r={9} fill="#F04B6B" />
          <circle cx={316} cy={306} r={9} fill="#F04B6B" />
          <path
            d="M 200 48 C 268 48 306 92 306 150 L 94 150 C 94 92 132 48 200 48 Z"
            fill={color}
          />
        </>
      );
    default:
      return null;
  }
};

export const HairFront: React.FC<
  PartProps & { style: HairStyle; color: string; headwearColor?: string }
> = ({ style, color, headwearColor, highlight = true }) => {
  switch (style) {
    case "samping":
      return (
        <>
          <path
            d="M 106 186
               C 96 112 132 60 198 54
               C 236 50 266 42 292 28
               C 292 44 300 54 314 58
               C 300 70 294 88 293 114
               L 290 186
               C 284 146 270 124 246 117
               L 154 117
               C 130 121 114 146 106 186 Z"
            fill={color}
          />
          {highlight && (
            <>
              {shine("M 128 104 C 148 74 196 60 244 64 C 204 70 166 84 144 112 Z", 0.2)}
              {shine("M 118 150 C 116 128 124 108 138 94 C 128 112 124 132 126 152 Z", 0.12)}
            </>
          )}
        </>
      );
    case "bob":
    case "panjang":
    case "kuncir-dua":
    case "kepang":
      return (
        <>
          <path
            d="M 112 150
               C 112 92 150 58 200 58
               C 250 58 288 92 288 150
               C 288 122 262 106 200 106
               C 138 106 112 122 112 150 Z"
            fill={color}
          />
          {highlight && shine("M 132 104 C 148 76 188 64 226 68 C 190 73 158 86 144 110 Z")}
          {style === "bob" && (
            <>
              <circle cx={238} cy={56} r={12} fill="#F04B4B" />
              {highlight && <circle cx={233} cy={51} r={4} fill="#FFFFFF" opacity={0.65} />}
            </>
          )}
        </>
      );
    case "bob-pendek":
      return (
        <>
          <path
            d="M 110 142
               C 110 88 148 54 200 54
               C 252 54 290 88 290 142
               C 262 112 236 128 200 116
               C 164 104 132 118 110 142 Z"
            fill={color}
          />
          {highlight && shine("M 132 100 C 150 72 190 60 228 64 C 192 70 160 82 144 106 Z", 0.22)}
        </>
      );
    case "hijab":
      return (
        <>
          {/* bingkai wajah hijab */}
          <path
            d="M 200 62
               C 258 62 292 100 292 156
               C 292 206 258 238 200 238
               C 142 238 108 206 108 156
               C 108 100 142 62 200 62 Z
               M 200 82
               C 248 82 274 112 274 156
               C 274 196 244 220 200 220
               C 156 220 126 196 126 156
               C 126 112 152 82 200 82 Z"
            fill={headwearColor ?? "#B79CED"}
            fillRule="evenodd"
          />
          {highlight && shine("M 128 104 C 146 76 188 64 228 70 C 192 74 158 88 142 114 Z", 0.25)}
        </>
      );
    case "keriting": {
      const curls: Array<[number, number, number]> = [
        [122, 108, 30], [138, 78, 34], [172, 60, 36], [210, 56, 36],
        [246, 62, 34], [274, 84, 32], [286, 116, 28], [112, 140, 24],
        [290, 146, 24], [156, 92, 30], [200, 84, 32], [242, 94, 30],
      ];
      return (
        <>
          {curls.map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={color} />
          ))}
          {highlight &&
            curls.slice(1, 6).map(([cx, cy], i) => (
              <circle key={`h${i}`} cx={cx - 9} cy={cy - 10} r={9} fill="#FFFFFF" opacity={0.18} />
            ))}
        </>
      );
    }
    case "afro": {
      const puffs: Array<[number, number, number]> = [
        [200, 62, 62], [140, 84, 48], [260, 84, 48], [112, 126, 38],
        [288, 126, 38], [164, 52, 44], [238, 52, 44],
      ];
      return (
        <>
          {puffs.map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill={color} />
          ))}
          {highlight && (
            <>
              <circle cx={168} cy={44} r={16} fill="#FFFFFF" opacity={0.16} />
              <circle cx={128} cy={70} r={11} fill="#FFFFFF" opacity={0.14} />
            </>
          )}
        </>
      );
    }
    case "spiky":
      return (
        <>
          <path
            d="M 108 168
               L 104 96 L 136 122 L 142 62 L 176 104 L 198 44
               L 222 100 L 256 54 L 262 112 L 294 84 L 292 168
               C 284 132 268 116 244 112 L 156 112
               C 130 116 114 136 108 168 Z"
            fill={color}
          />
          {highlight && shine("M 150 104 L 172 66 L 186 102 C 172 96 160 98 150 104 Z", 0.25)}
        </>
      );
    case "topi":
      return (
        <>
          {/* rambut pendek nongol di bawah topi */}
          <path d="M 112 150 L 112 118 L 288 118 L 288 150 C 262 128 138 128 112 150 Z" fill={color} />
          {/* topi baseball */}
          <path
            d="M 104 118 C 104 66 146 38 200 38 C 254 38 296 66 296 118 Z"
            fill={headwearColor ?? "#D64545"}
          />
          <ellipse cx={200} cy={120} rx={118} ry={17} fill={headwearColor ?? "#D64545"} />
          <ellipse cx={200} cy={124} rx={118} ry={13} fill="#000000" opacity={0.12} />
          <circle cx={200} cy={40} r={10} fill={headwearColor ?? "#D64545"} />
          {highlight && shine("M 130 92 C 146 62 184 48 222 52 C 188 58 158 72 142 98 Z", 0.25)}
        </>
      );
    case "abu-rapi":
      return (
        <>
          <path
            d="M 108 176
               C 100 104 140 58 200 56
               C 260 58 300 104 292 176
               C 288 138 276 118 254 110
               L 150 110
               C 126 116 112 140 108 176 Z"
            fill={color}
          />
          {highlight && shine("M 130 98 C 152 70 196 60 238 64 C 200 70 166 82 146 106 Z", 0.3)}
        </>
      );
    default:
      return null;
  }
};

/** Kompatibilitas nama lama. */
export const BoyHair: React.FC<PartProps> = (p) => (
  <HairFront style="samping" color={HAIR} {...p} />
);
export const GirlHairBack: React.FC<PartProps> = (p) => (
  <HairBack style="bob" color={HAIR} {...p} />
);
export const GirlFringe: React.FC<PartProps> = (p) => (
  <HairFront style="bob" color={HAIR} {...p} />
);
