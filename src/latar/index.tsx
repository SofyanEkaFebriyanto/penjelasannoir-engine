import React from "react";
import {
  LatarGunung, LatarKamar, LatarKelas, LatarKota, LatarLab,
  LatarLuarAngkasa, LatarPantai, LatarTaman,
} from "./scenes";

export * from "./elements";
export * from "./scenes";

/** Registry latar. Tambah latar baru: bikin komponennya di scenes.tsx,
 *  daftarkan di sini. */
export const LATAR = {
  taman: { nama: "Taman", Scene: LatarTaman },
  kota: { nama: "Kota", Scene: LatarKota },
  pantai: { nama: "Pantai", Scene: LatarPantai },
  gunung: { nama: "Gunung dan Desa", Scene: LatarGunung },
  kelas: { nama: "Ruang Kelas", Scene: LatarKelas },
  kamar: { nama: "Kamar", Scene: LatarKamar },
  lab: { nama: "Laboratorium", Scene: LatarLab },
  "luar-angkasa": { nama: "Luar Angkasa", Scene: LatarLuarAngkasa },
} as const;

export type LatarId = keyof typeof LATAR;

export const LATAR_LIST = Object.entries(LATAR).map(([id, v]) => ({
  id: id as LatarId,
  nama: v.nama,
}));

/**
 * Latar 1280x720 (16:9), digambar pakai kode, style sama dengan karakter.
 * Karakter berdiri di sekitar y=620, jadi di Remotion taruh karakter
 * dengan kaki di kisaran itu.
 *
 *   <Latar id="taman" width={1920} />
 */
export const Latar: React.FC<{ id: LatarId; width?: number }> = ({ id, width = 1280 }) => {
  const { Scene } = LATAR[id];
  return (
    <svg viewBox="0 0 1280 720" width={width} height={(width * 720) / 1280}>
      <Scene />
    </svg>
  );
};

export default Latar;
