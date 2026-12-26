import React from "react";
import { ChibiVariant, PartProps, rot } from "./shared";
import { Face } from "./Face";
import { Eyes, EyeExpression } from "./Eyes";
import { Mouth, MouthExpression } from "./Mouth";
import { HairBack, HairFront } from "./Hair";
import { Accessories } from "./Accessories";
import { FACE_EXPRESSIONS, FaceExpression } from "./expressions";
import { CHARACTERS, CharacterDef } from "../characters";

/**
 * KEPALA — rakitan Wajah + Mata + Mulut + Rambut + Aksesori,
 * pivot putar di leher (200, 222).
 * Urutan layer: rambut belakang → wajah → rambut depan → mata → mulut → aksesori.
 * Tampilan (kulit, gaya/warna rambut, aksesori) dari config karakter.
 */
export const Head: React.FC<
  PartProps & {
    character?: CharacterDef;
    /** Cara lama, setara character={CHARACTERS[variant]}. */
    variant?: ChibiVariant;
    deg?: number;
    eyeOpen?: number;
    mouth?: MouthExpression;
    mouthOpen?: number;
    /** Preset ekspresi wajah utuh. Kalau diisi, mata+mulut ikut preset
     *  (kecuali mouth diisi eksplisit, itu yang menang). */
    expression?: FaceExpression;
    eyes?: EyeExpression;
  }
> = ({
  character,
  variant = "cowok",
  deg = 0,
  eyeOpen = 1,
  mouth,
  mouthOpen = 0,
  expression,
  eyes,
  highlight = true,
}) => {
  const def: CharacterDef = character ?? CHARACTERS[variant];
  const preset = expression ? FACE_EXPRESSIONS[expression] : undefined;
  const eyeShape = eyes ?? preset?.eyes ?? "normal";
  const mouthShape = mouth ?? preset?.mouth ?? "senyum";
  return (
    <g transform={rot(deg, 200, 222)}>
      <HairBack
        style={def.hairStyle}
        color={def.hairColor}
        headwearColor={def.headwearColor}
        highlight={highlight}
      />
      <Face skin={def.skin} highlight={highlight} />
      <HairFront
        style={def.hairStyle}
        color={def.hairColor}
        headwearColor={def.headwearColor}
        highlight={highlight}
      />
      <Eyes expression={eyeShape} eyeOpen={eyeOpen} />
      <Mouth expression={mouthShape} open={mouthOpen} />
      <Accessories items={def.accessories} />
    </g>
  );
};
