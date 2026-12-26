/** Warna + helper bersama semua bagian karakter. Koordinat semua bagian
 *  memakai viewBox yang sama: 0 0 400 560, jadi tinggal ditumpuk. */

export const SKIN = "#FBE0BE";
export const HAIR = "#2B2B2E";
export const PANTS = "#55565A";
export const SHOE = "#26262A";

export const SHIRT = {
  cowok: "#7AC74F",
  cewek: "#F79CA8",
} as const;

export type ChibiVariant = "cowok" | "cewek";

/** rotate SVG dengan pivot eksplisit, satuan derajat. */
export const rot = (deg: number, x: number, y: number) => `rotate(${deg} ${x} ${y})`;

/** Setiap bagian menerima flag ini: highlight/shading digambar sebagai
 *  layer terpisah di dalam bagiannya, bisa dimatikan tanpa menyentuh bentuk dasar. */
export interface PartProps {
  highlight?: boolean;
}
