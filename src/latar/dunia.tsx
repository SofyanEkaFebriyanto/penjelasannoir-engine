import React from "react";

/**
 * DUNIA — lapisan gaya "lukisan" buat latar: kedalaman ruang,
 * bentuk organik, tekstur butiran. Dipakai di atas elemen biasa:
 *
 *   <svg viewBox="0 0 1280 720">
 *     <DuniaDefs />
 *     <Kabur tingkat="jauh"> ...gunung, langit... </Kabur>
 *     ...tanah, karakter, item (tajam)...
 *     <Kabur tingkat="dekat"> ...rumput/semak foreground... </Kabur>
 *     <Butiran />
 *     <Vignette />
 *   </svg>
 *
 * Di Remotion, Kabur bisa diganti filter CSS blur + scale per layer
 * buat efek parallax pas kamera bergerak.
 */

export const DuniaDefs: React.FC = () => (
  <defs>
    <filter id="dunia-kabur-jauh" x="-5%" y="-5%" width="110%" height="110%">
      <feGaussianBlur stdDeviation="7" />
    </filter>
    <filter id="dunia-kabur-sedang" x="-5%" y="-5%" width="110%" height="110%">
      <feGaussianBlur stdDeviation="3" />
    </filter>
    <filter id="dunia-kabur-dekat" x="-5%" y="-5%" width="110%" height="110%">
      <feGaussianBlur stdDeviation="10" />
    </filter>
    <filter id="dunia-butiran">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" />
      <feColorMatrix
        type="matrix"
        values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0.7 0.7 0.7 0 -0.9"
      />
    </filter>
    <radialGradient id="dunia-vignette" cx="50%" cy="46%" r="75%">
      <stop offset="62%" stopColor="#000000" stopOpacity="0" />
      <stop offset="100%" stopColor="#1A2418" stopOpacity="0.32" />
    </radialGradient>
    <linearGradient id="dunia-langit" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#7FC4E8" />
      <stop offset="70%" stopColor="#CDEBF5" />
      <stop offset="100%" stopColor="#EAF6EF" />
    </linearGradient>
  </defs>
);

/** Bungkus layer biar blur sesuai jaraknya dari kamera. */
export const Kabur: React.FC<{
  tingkat: "jauh" | "sedang" | "dekat";
  children: React.ReactNode;
}> = ({ tingkat, children }) => (
  <g filter={`url(#dunia-kabur-${tingkat})`}>{children}</g>
);

/** Tekstur butiran halus di atas seluruh frame. */
export const Butiran: React.FC<{ opacity?: number }> = ({ opacity = 0.05 }) => (
  <rect width={1280} height={720} filter="url(#dunia-butiran)" opacity={opacity} />
);

/** Gelap halus di tepi frame, fokus ke tengah. */
export const Vignette: React.FC = () => (
  <rect width={1280} height={720} fill="url(#dunia-vignette)" />
);

/** Gunung lukisan: siluet organik, salju di puncak, sisi gelap. */
export const GunungLukis: React.FC<{
  x: number; y: number; s?: number; warna?: string;
}> = ({ x, y, s = 1, warna = "#5A6B7A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M -340 0 Q -210 -150 -120 -238 Q -58 -300 6 -352 Q 52 -318 118 -252
         Q 226 -146 340 0 Z"
      fill={warna}
    />
    <path
      d="M -120 -238 Q -58 -300 6 -352 Q 52 -318 118 -252 Q 84 -232 52 -248
         Q 18 -224 -22 -244 Q -72 -220 -120 -238 Z"
      fill="#F4F8FA"
    />
    <path
      d="M 6 -352 Q 52 -318 118 -252 Q 226 -146 340 0 L 120 0
         Q 96 -120 60 -210 Q 34 -282 6 -352 Z"
      fill="#000000"
      opacity={0.16}
    />
    <path d="M -60 -196 q 26 60 14 128 M 66 -188 q 30 74 22 150" stroke="#000000" strokeWidth={9} fill="none" opacity={0.12} strokeLinecap="round" />
  </g>
);

/** Sungai berkelok dengan tepi tanah dan kilau air. */
export const Sungai: React.FC = () => (
  <>
    <path
      d="M 430 286 Q 560 330 540 386 Q 522 438 660 462 Q 838 492 872 560
         Q 900 626 780 720 L 420 720 Q 560 622 540 552 Q 522 492 396 462
         Q 282 434 330 378 Q 368 332 430 286 Z"
      fill="#6B4A2E"
      opacity={0.55}
    />
    <path
      d="M 438 292 Q 552 334 534 386 Q 516 434 652 458 Q 824 486 858 556
         Q 884 618 764 720 L 448 720 Q 572 624 552 554 Q 534 496 410 466
         Q 300 440 344 384 Q 380 338 438 292 Z"
      fill="#5FB6D9"
    />
    <path d="M 470 340 Q 520 366 512 400 M 600 500 Q 700 522 760 566 M 520 620 Q 580 660 560 706" stroke="#DFF4FB" strokeWidth={17} fill="none" opacity={0.55} strokeLinecap="round" />
  </>
);

/** Rumpun rumput organik. */
export const Rumput: React.FC<{
  x: number; y: number; s?: number; warna?: string;
}> = ({ x, y, s = 1, warna = "#4CAF6D" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={warna}>
    <path d="M -44 0 Q -40 -34 -58 -52 Q -30 -44 -22 -18 Q -18 -52 -34 -74 Q -6 -58 -2 -26 Q 4 -60 -6 -84 Q 20 -62 16 -28 Q 28 -56 18 -78 Q 44 -52 34 -20 Q 48 -42 62 -50 Q 50 -22 46 0 Z" />
  </g>
);

/** Batu organik dengan sisi terang. */
export const Batu: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -52 12 L -38 -22 L 8 -36 L 48 -14 L 56 14 Q 0 28 -52 12 Z" fill="#5A4A42" />
    <path d="M -38 -22 L 8 -36 L 20 -12 L -24 -2 Z" fill="#FFFFFF" opacity={0.18} />
  </g>
);

/** Pohon lukisan: tajuk gumpalan organik, bukan lingkaran rapi. */
export const PohonLukis: React.FC<{
  x: number; y: number; s?: number; warna?: string;
}> = ({ x, y, s = 1, warna = "#5E9E4E" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -13 0 Q -8 -92 -22 -150 L 16 -150 Q 8 -88 15 0 Z" fill="#6B4A2E" />
    <path
      d="M -118 -168 Q -142 -232 -84 -262 Q -78 -322 -8 -330 Q 44 -356 88 -314
         Q 146 -300 132 -238 Q 162 -188 104 -162 Q 84 -116 18 -128
         Q -52 -104 -84 -140 Q -124 -136 -118 -168 Z"
      fill={warna}
    />
    <path
      d="M -84 -262 Q -78 -322 -8 -330 Q 20 -342 52 -330 Q 8 -306 -16 -268
         Q -52 -240 -84 -262 Z"
      fill="#FFFFFF"
      opacity={0.16}
    />
    <path d="M 60 -150 Q 110 -170 104 -162 Q 84 -116 18 -128 Q 44 -140 60 -150 Z" fill="#000000" opacity={0.12} />
  </g>
);

/** Semak foreground gumpalan besar, buat layer dekat yang blur. */
export const SemakLukis: React.FC<{
  x: number; y: number; s?: number; warna?: string;
}> = ({ x, y, s = 1, warna = "#7FBF3F" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={warna}>
    <path d="M -190 60 Q -210 -30 -140 -62 Q -128 -128 -52 -124 Q -18 -172 52 -148 Q 122 -166 148 -104 Q 208 -84 188 -6 Q 214 44 160 60 Z" />
  </g>
);
