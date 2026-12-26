import React from "react";
import { Arm, GroundShadow, Head, Leg, Shoe, Torso } from "./parts";
import { CHARACTERS, CharacterDef, CharacterId } from "./characters";
import type { EyeExpression, FaceExpression, MouthExpression } from "./parts";
import type { ChibiVariant } from "./parts";

export type { ChibiVariant, EyeExpression, FaceExpression, MouthExpression };
export { CHARACTERS, CHARACTER_LIST } from "./characters";
export type { CharacterDef, CharacterId };

/**
 * Karakter chibi flat-vector, digambar murni pakai kode SVG (bukan hasil generate).
 * Pose dasar: T-pose — tangan terlentang horizontal, kaki lurus ke bawah.
 *
 * Badannya dirakit dari bagian-bagian terpisah di src/parts/:
 *   Arm (tangan) · Torso (badan) · Leg (kaki) · Shoe (sepatu)
 *   Head = Face (wajah) + Eyes (mata) + Hair (rambut) · GroundShadow
 * Semua bagian memakai viewBox yang sama (0 0 400 560) dan bisa dipakai
 * sendiri-sendiri. Highlight adalah layer terpisah di tiap bagian,
 * matikan lewat prop `highlight={false}`.
 *
 * Semua sendi bisa diputar dari luar lewat props `rig` (satuan derajat),
 * jadi di Remotion tinggal diumpan dari useCurrentFrame() / spring() / interpolate().
 *
 * Contoh di Remotion:
 *   const frame = useCurrentFrame();
 *   const wave = Math.sin(frame / 6) * 25;
 *   <ChibiCharacter variant="cowok" rig={{ armR: -115 + wave, head: wave / 4 }} />
 *
 * Konvensi rotasi: positif = searah jarum jam (di layar).
 * armL/armR 0 = terlentang horizontal. armL: -80 = tangan kiri turun ke samping badan.
 * armR: 80 = tangan kanan turun ke samping badan.
 */

export interface ChibiRig {
  /** Putar kepala, pivot di leher. */
  head?: number;
  /** Geser seluruh badan vertikal (px di viewBox), buat bobbing/lompat. */
  bodyY?: number;
  /** Bahu kiri. 0 = terlentang, negatif = turun, positif = naik. */
  armL?: number;
  /** Bahu kanan. 0 = terlentang, positif = turun, negatif = naik. */
  armR?: number;
  /** Siku kiri, relatif terhadap lengan atas. */
  forearmL?: number;
  /** Siku kanan, relatif terhadap lengan atas. */
  forearmR?: number;
  /** Pinggul kiri. 0 = lurus ke bawah. */
  legL?: number;
  /** Pinggul kanan. 0 = lurus ke bawah. */
  legR?: number;
  /** 1 = mata terbuka, 0.1 = merem (buat kedip). */
  eyeOpen?: number;
  /** Ekspresi mulut: senyum | datar | o | sedih | buka. */
  mouth?: MouthExpression;
  /** 0..1 membuka mulut, buat ngomong/lip-sync. */
  mouthOpen?: number;
  /** Preset ekspresi wajah utuh: netral, senang, ketawa, kaget, sedih,
   *  marah, ngantuk, cinta, pusing. */
  expression?: FaceExpression;
  /** Bentuk mata saja, menimpa preset. */
  eyes?: EyeExpression;
}

export const ChibiCharacter: React.FC<{
  /** Karakter dari registry (12 karakter, lihat characters.ts) atau config sendiri. */
  character?: CharacterId | CharacterDef;
  /** Cara lama: "cowok" | "cewek". Kalah dari `character` kalau dua-duanya diisi. */
  variant?: ChibiVariant;
  rig?: ChibiRig;
  width?: number;
  /** Layer highlight/shading di semua bagian. Default nyala. */
  highlight?: boolean;
}> = ({ character, variant = "cowok", rig = {}, width = 400, highlight = true }) => {
  const {
    head = 0,
    bodyY = 0,
    armL = 0,
    armR = 0,
    forearmL = 0,
    forearmR = 0,
    legL = 0,
    legR = 0,
    eyeOpen = 1,
    mouth,
    mouthOpen = 0,
    expression,
    eyes,
  }: ChibiRig = rig;
  const def: CharacterDef =
    typeof character === "string" ? CHARACTERS[character] : character ?? CHARACTERS[variant];

  return (
    <svg viewBox="0 0 400 560" width={width} height={(width * 560) / 400}>
      <GroundShadow bodyY={bodyY} />
      <g transform={`translate(0 ${bodyY})`}>
        {/* kaki + sepatu, di belakang badan */}
        <Leg side={-1} deg={legL} pants={def.pants} highlight={highlight} />
        <Shoe side={-1} deg={legL} highlight={highlight} />
        <Leg side={1} deg={legR} pants={def.pants} highlight={highlight} />
        <Shoe side={1} deg={legR} highlight={highlight} />

        {/* tangan terlentang, di belakang torso supaya bahu tertutup baju */}
        <Arm side={-1} shirt={def.shirt} skin={def.skin} shoulderDeg={armL} elbowDeg={forearmL} highlight={highlight} />
        <Arm side={1} shirt={def.shirt} skin={def.skin} shoulderDeg={armR} elbowDeg={forearmR} highlight={highlight} />

        {/* badan */}
        <Torso shirt={def.shirt} skin={def.skin} style={def.torsoStyle} highlight={highlight} />

        {/* kepala: wajah + mata + rambut */}
        <Head character={def} deg={head} eyeOpen={eyeOpen} mouth={mouth} mouthOpen={mouthOpen} expression={expression} eyes={eyes} highlight={highlight} />
      </g>
    </svg>
  );
};

export default ChibiCharacter;
