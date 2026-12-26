import type { EyeExpression } from "./Eyes";
import type { MouthExpression } from "./Mouth";

/** Preset ekspresi wajah utuh: kombinasi mata + mulut. */
export type FaceExpression =
  | "netral"
  | "senang"
  | "ketawa"
  | "kaget"
  | "sedih"
  | "marah"
  | "ngantuk"
  | "cinta"
  | "pusing";

export const FACE_EXPRESSIONS: Record<
  FaceExpression,
  { eyes: EyeExpression; mouth: MouthExpression }
> = {
  netral: { eyes: "normal", mouth: "senyum" },
  senang: { eyes: "senang", mouth: "senyum" },
  ketawa: { eyes: "senang", mouth: "ketawa" },
  kaget: { eyes: "kaget", mouth: "o" },
  sedih: { eyes: "sedih", mouth: "sedih" },
  marah: { eyes: "marah", mouth: "marah" },
  ngantuk: { eyes: "ngantuk", mouth: "datar" },
  cinta: { eyes: "cinta", mouth: "senyum" },
  pusing: { eyes: "pusing", mouth: "o" },
};
