import { SHIRT } from "./parts/shared";

/** Gaya rambut yang tersedia di parts/Hair.tsx. */
export type HairStyle =
  | "samping"
  | "bob"
  | "hijab"
  | "keriting"
  | "panjang"
  | "topi"
  | "kuncir-dua"
  | "spiky"
  | "bob-pendek"
  | "afro"
  | "kepang"
  | "abu-rapi";

/** Aksesori wajah/kepala di parts/Accessories.tsx. */
export type Accessory =
  | "kacamata"
  | "pita"
  | "bando"
  | "kumis"
  | "anting"
  | "bintik";

/** Definisi satu karakter. Tambah karakter baru cukup tambah satu entri
 *  di CHARACTERS, semua bagian (tangan, badan, kaki, kepala) ikut config ini. */
export interface CharacterDef {
  id: string;
  nama: string;
  skin: string;
  shirt: string;
  pants: string;
  hairStyle: HairStyle;
  hairColor: string;
  /** Warna hijab/topi kalau gaya rambutnya memakai itu. */
  headwearColor?: string;
  torsoStyle?: "kaos" | "hoodie" | "dress" | "kuno";
  accessories?: Accessory[];
}

const SKIN_LIGHT = "#FBE0BE";
const SKIN_MEDIUM = "#F2C894";
const SKIN_TAN = "#C68863";
const SKIN_DARK = "#8D5A3B";
const BLACK = "#2B2B2E";

export const CHARACTERS = {
  cowok: {
    id: "cowok", nama: "Cowok Hijau", skin: SKIN_LIGHT, shirt: SHIRT.cowok,
    pants: "#55565A", hairStyle: "samping", hairColor: BLACK,
  },
  cewek: {
    id: "cewek", nama: "Cewek Pink", skin: SKIN_LIGHT, shirt: SHIRT.cewek,
    pants: "#55565A", hairStyle: "bob", hairColor: BLACK,
  },
  hijab: {
    id: "hijab", nama: "Hijab Lilac", skin: SKIN_MEDIUM, shirt: "#9B3B4F",
    pants: "#3E4A5A", hairStyle: "hijab", hairColor: BLACK,
    headwearColor: "#B79CED",
  },
  keriting: {
    id: "keriting", nama: "Keriting Kacamata", skin: SKIN_MEDIUM, shirt: "#F08A24",
    pants: "#33526B", hairStyle: "keriting", hairColor: "#6B4226",
    accessories: ["kacamata"],
  },
  panjang: {
    id: "panjang", nama: "Rambut Panjang", skin: SKIN_LIGHT, shirt: "#4CAF6D",
    pants: "#3E4A5A", hairStyle: "panjang", hairColor: "#6B4226",
    accessories: ["bando"],
  },
  topi: {
    id: "topi", nama: "Topi Merah", skin: SKIN_TAN, shirt: "#2E4A7A",
    pants: "#2B2B2E", hairStyle: "topi", hairColor: BLACK,
    headwearColor: "#D64545", torsoStyle: "hoodie",
  },
  "kuncir-dua": {
    id: "kuncir-dua", nama: "Kuncir Dua", skin: SKIN_LIGHT, shirt: "#F2C531",
    pants: "#D96C8A", hairStyle: "kuncir-dua", hairColor: BLACK,
    accessories: ["pita"], torsoStyle: "dress",
  },
  spiky: {
    id: "spiky", nama: "Spiky Biru", skin: SKIN_LIGHT, shirt: "#3A3A40",
    pants: "#6B7280", hairStyle: "spiky", hairColor: "#3B6FD4",
    torsoStyle: "hoodie",
  },
  "bob-ungu": {
    id: "bob-ungu", nama: "Bob Ungu", skin: SKIN_MEDIUM, shirt: "#EDE7F6",
    pants: "#4A3A5A", hairStyle: "bob-pendek", hairColor: "#8B5CF6",
    accessories: ["anting"],
  },
  afro: {
    id: "afro", nama: "Afro", skin: SKIN_DARK, shirt: "#D64545",
    pants: "#2E4A7A", hairStyle: "afro", hairColor: BLACK,
  },
  kepang: {
    id: "kepang", nama: "Kepang Dua", skin: SKIN_TAN, shirt: "#5B8DBF",
    pants: "#F2E3C9", hairStyle: "kepang", hairColor: "#3A2415",
    accessories: ["bintik"],
  },
  kakek: {
    id: "kakek", nama: "Kakek", skin: SKIN_MEDIUM, shirt: "#5A6B4F",
    pants: "#6B5A44", hairStyle: "abu-rapi", hairColor: "#B8B8BC",
    accessories: ["kacamata", "kumis"],
  },
} as const satisfies Record<string, CharacterDef>;

export type CharacterId = keyof typeof CHARACTERS;

export const CHARACTER_LIST: CharacterDef[] = Object.values(CHARACTERS);
