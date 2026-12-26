import React from "react";

/**
 * Elemen latar terpisah-pisah, semua digambar pakai kode SVG.
 * Kanvas latar 1280x720 (16:9). Garis tanah tempat karakter berdiri
 * sekitar y=620. Tiap elemen bisa dipakai ulang di latar mana pun,
 * digeser/diskala lewat x, y, s (scale).
 */

type P = { x?: number; y?: number; s?: number };
const at = ({ x = 0, y = 0, s = 1 }: P) => `translate(${x} ${y}) scale(${s})`;

export const Matahari: React.FC<P> = (p) => (
  <g transform={at(p)}>
    <circle cx={0} cy={0} r={86} fill="#FFD93B" opacity={0.35} />
    <circle cx={0} cy={0} r={58} fill="#FFD93B" />
    <circle cx={-18} cy={-18} r={16} fill="#FFFFFF" opacity={0.45} />
  </g>
);

export const Bulan: React.FC<P> = (p) => (
  <g transform={at(p)}>
    <circle cx={0} cy={0} r={52} fill="#F4EFE0" />
    <circle cx={22} cy={-12} r={44} fill="#1B2340" />
    <circle cx={-18} cy={16} r={7} fill="#D9D2BC" />
    <circle cx={-30} cy={-8} r={5} fill="#D9D2BC" />
  </g>
);

export const Awan: React.FC<P & { warna?: string }> = ({ warna = "#FFFFFF", ...p }) => (
  <g transform={at(p)} fill={warna}>
    <ellipse cx={0} cy={0} rx={74} ry={34} />
    <ellipse cx={-48} cy={10} rx={48} ry={26} />
    <ellipse cx={50} cy={10} rx={52} ry={28} />
    <ellipse cx={-14} cy={-18} rx={44} ry={30} />
    <ellipse cx={6} cy={18} rx={58} ry={16} fill="#B9D9EA" opacity={0.45} />
  </g>
);

export const Bintang: React.FC<{ titik: Array<[number, number, number]> }> = ({ titik }) => (
  <g fill="#FFFFFF">
    {titik.map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} opacity={0.55 + (i % 4) * 0.12} />
    ))}
  </g>
);

export const Gunung: React.FC<P & { warna?: string; salju?: boolean }> = ({
  warna = "#7FA8C9",
  salju = true,
  ...p
}) => (
  <g transform={at(p)}>
    <path d="M -260 0 L 0 -330 L 260 0 Z" fill={warna} />
    <path d="M -260 0 L 0 -330 L -60 0 Z" fill="#FFFFFF" opacity={0.14} />
    <path d="M 0 -330 L 260 0 L 60 0 Z" fill="#000000" opacity={0.1} />
    {salju && <path d="M -52 -264 L 0 -330 L 52 -264 L 26 -248 L 0 -266 L -26 -248 Z" fill="#FFFFFF" />}
  </g>
);

export const Bukit: React.FC<P & { warna?: string }> = ({ warna = "#8ED081", ...p }) => (
  <g transform={at(p)}>
    <ellipse cx={0} cy={0} rx={430} ry={150} fill={warna} />
    <ellipse cx={-120} cy={-52} rx={180} ry={52} fill="#FFFFFF" opacity={0.22} />
  </g>
);

export const Pohon: React.FC<P & { daun?: string }> = ({ daun = "#4CAF6D", ...p }) => (
  <g transform={at(p)}>
    <rect x={-13} y={-120} width={26} height={124} rx={9} fill="#8A5A3B" />
    <rect x={-13} y={-120} width={9} height={124} rx={4.5} fill="#FFFFFF" opacity={0.16} />
    <circle cx={0} cy={-196} r={82} fill={daun} />
    <circle cx={-62} cy={-150} r={52} fill={daun} />
    <circle cx={62} cy={-150} r={52} fill={daun} />
    <circle cx={-30} cy={-224} r={26} fill="#FFFFFF" opacity={0.26} />
    <circle cx={-74} cy={-168} r={16} fill="#FFFFFF" opacity={0.2} />
    <ellipse cx={30} cy={-118} rx={58} ry={20} fill="#000000" opacity={0.1} />
    <circle cx={34} cy={-176} r={9} fill="#E05252" />
    <circle cx={-52} cy={-140} r={9} fill="#E05252" />
    <circle cx={8} cy={-132} r={9} fill="#E05252" />
  </g>
);

export const Semak: React.FC<P & { warna?: string }> = ({ warna = "#57B86E", ...p }) => (
  <g transform={at(p)}>
    <g fill={warna}>
      <ellipse cx={0} cy={0} rx={72} ry={34} />
      <ellipse cx={-46} cy={8} rx={44} ry={26} />
      <ellipse cx={46} cy={8} rx={44} ry={26} />
    </g>
    <ellipse cx={-24} cy={-16} rx={34} ry={13} fill="#FFFFFF" opacity={0.22} />
  </g>
);

export const Gedung: React.FC<P & { warna?: string; tinggi?: number; lebar?: number }> = ({
  warna = "#B8C6D9",
  tinggi = 340,
  lebar = 170,
  ...p
}) => {
  const cols = Math.max(2, Math.floor(lebar / 52));
  const rows = Math.max(3, Math.floor(tinggi / 64));
  const wins: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      wins.push(
        <rect
          key={`${r}-${c}`}
          x={-lebar / 2 + 22 + c * ((lebar - 44) / Math.max(1, cols - 1)) - 13}
          y={-tinggi + 30 + r * ((tinggi - 60) / Math.max(1, rows - 1)) - 15}
          width={26}
          height={30}
          rx={4}
          fill={(r + c) % 3 === 0 ? "#FFE9A3" : "#EAF4FF"}
          opacity={0.95}
        />,
      );
  return (
    <g transform={at(p)}>
      <rect x={-lebar / 2} y={-tinggi} width={lebar} height={tinggi} rx={8} fill={warna} />
      <rect x={lebar / 2 - 26} y={-tinggi} width={26} height={tinggi} fill="#000000" opacity={0.1} />
      <rect x={-lebar / 2} y={-tinggi} width={lebar} height={16} rx={8} fill="#FFFFFF" opacity={0.28} />
      <rect x={-lebar / 2} y={-tinggi} width={20} height={tinggi} fill="#FFFFFF" opacity={0.16} />
      {wins}
    </g>
  );
};

export const Rumah: React.FC<P & { dinding?: string; atap?: string }> = ({
  dinding = "#FFF3D6",
  atap = "#D64545",
  ...p
}) => (
  <g transform={at(p)}>
    <rect x={-130} y={-170} width={260} height={170} rx={8} fill={dinding} />
    <rect x={96} y={-170} width={34} height={170} fill="#000000" opacity={0.07} />
    <rect x={-130} y={-170} width={26} height={170} fill="#FFFFFF" opacity={0.35} />
    <path d="M -156 -164 L 0 -272 L 156 -164 Z" fill={atap} />
    <path d="M 0 -272 L 156 -164 L 60 -164 Z" fill="#000000" opacity={0.12} />
    <path d="M -156 -164 L 0 -272 L -44 -164 Z" fill="#FFFFFF" opacity={0.16} />
    <rect x={-30} y={-104} width={60} height={104} rx={8} fill="#8A5A3B" />
    <circle cx={18} cy={-52} r={5} fill="#FFD93B" />
    <rect x={-104} y={-132} width={52} height={52} rx={6} fill="#BFE6F5" />
    <rect x={52} y={-132} width={52} height={52} rx={6} fill="#BFE6F5" />
    <path d="M -104 -106 L -52 -106 M -78 -132 L -78 -80 M 52 -106 L 104 -106 M 78 -132 L 78 -80" stroke="#FFFFFF" strokeWidth={5} />
  </g>
);

export const LampuJalan: React.FC<P> = (p) => (
  <g transform={at(p)}>
    <rect x={-6} y={-250} width={12} height={250} rx={6} fill="#4A4A52" />
    <path d="M 0 -250 Q 44 -262 58 -238" stroke="#4A4A52" strokeWidth={11} fill="none" strokeLinecap="round" />
    <circle cx={60} cy={-232} r={17} fill="#FFE9A3" />
    <circle cx={60} cy={-232} r={30} fill="#FFE9A3" opacity={0.3} />
  </g>
);

export const Jendela: React.FC<P & { langit?: string }> = ({ langit = "#BFE6F5", ...p }) => (
  <g transform={at(p)}>
    <rect x={-130} y={-150} width={260} height={300} rx={14} fill="#FFFFFF" />
    <rect x={-112} y={-132} width={224} height={264} rx={8} fill={langit} />
    <circle cx={58} cy={-78} r={30} fill="#FFD93B" />
    <ellipse cx={-40} cy={-60} rx={52} ry={22} fill="#FFFFFF" />
    <ellipse cx={10} cy={104} rx={104} ry={40} fill="#8ED081" />
    <path d="M -84 -132 L -18 -132 L -78 60 L -112 60 Z" fill="#FFFFFF" opacity={0.28} />
    <path d="M 0 -132 L 0 132 M -112 0 L 112 0" stroke="#FFFFFF" strokeWidth={12} />
  </g>
);

export const PapanTulis: React.FC<P> = (p) => (
  <g transform={at(p)}>
    <rect x={-280} y={-170} width={560} height={320} rx={14} fill="#8A5A3B" />
    <rect x={-262} y={-152} width={524} height={284} rx={8} fill="#2E6B5E" />
    <path d="M -262 -152 L -90 -152 L -220 132 L -262 132 Z" fill="#FFFFFF" opacity={0.07} />
    <path d="M -220 -96 L -60 -96 M -220 -56 L -110 -56 M -220 -16 L -80 -16" stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.75} />
    <circle cx={130} cy={-40} r={62} fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.75} />
    <path d="M 84 76 L 196 76 M 104 108 L 176 108" stroke="#FFD93B" strokeWidth={9} strokeLinecap="round" opacity={0.9} />
    <rect x={-240} y={152} width={480} height={14} rx={7} fill="#A96A44" />
  </g>
);

export const Meja: React.FC<P & { warna?: string }> = ({ warna = "#C98B5A", ...p }) => (
  <g transform={at(p)}>
    <rect x={-170} y={-96} width={340} height={26} rx={10} fill={warna} />
    <rect x={-170} y={-96} width={340} height={9} rx={4.5} fill="#FFFFFF" opacity={0.22} />
    <rect x={-148} y={-70} width={22} height={72} rx={7} fill="#8A5A3B" />
    <rect x={126} y={-70} width={22} height={72} rx={7} fill="#8A5A3B" />
  </g>
);

export const Kursi: React.FC<P & { warna?: string }> = ({ warna = "#D64545", ...p }) => (
  <g transform={at(p)}>
    <rect x={-52} y={-168} width={104} height={104} rx={16} fill={warna} />
    <rect x={-52} y={-168} width={104} height={22} rx={11} fill="#FFFFFF" opacity={0.18} />
    <rect x={-60} y={-74} width={120} height={24} rx={10} fill={warna} />
    <rect x={-50} y={-50} width={16} height={52} rx={6} fill="#6B4A2E" />
    <rect x={34} y={-50} width={16} height={52} rx={6} fill="#6B4A2E" />
  </g>
);

export const RakBuku: React.FC<P> = (p) => {
  const warnaBuku = ["#D64545", "#F2C531", "#4CAF6D", "#5B8DBF", "#F08A24", "#8B5CF6"];
  const rows = [0, 1, 2].map((r) => (
    <g key={r}>
      {warnaBuku.map((w, i) => (
        <rect
          key={i}
          x={-96 + i * 33}
          y={-262 + r * 92 + (i % 3) * 5}
          width={26}
          height={66 - (i % 3) * 5}
          rx={4}
          fill={warnaBuku[(i + r * 2) % warnaBuku.length]}
        />
      ))}
      <rect x={-112} y={-192 + r * 92} width={224} height={14} rx={6} fill="#8A5A3B" />
    </g>
  ));
  return (
    <g transform={at(p)}>
      <rect x={-124} y={-292} width={248} height={292} rx={10} fill="#A96A44" />
      <rect x={-110} y={-278} width={220} height={264} rx={6} fill="#8A5A3B" />
      <rect x={-124} y={-292} width={248} height={18} rx={9} fill="#FFFFFF" opacity={0.18} />
      {rows}
    </g>
  );
};

export const TanamanPot: React.FC<P> = (p) => (
  <g transform={at(p)}>
    <path d="M -44 -64 L 44 -64 L 34 0 L -34 0 Z" fill="#C96F4A" />
    <rect x={-50} y={-78} width={100} height={20} rx={8} fill="#B55F3C" />
    <ellipse cx={0} cy={-128} rx={26} ry={52} fill="#4CAF6D" />
    <ellipse cx={-40} cy={-108} rx={22} ry={42} fill="#57B86E" transform="rotate(-24 -40 -108)" />
    <ellipse cx={40} cy={-108} rx={22} ry={42} fill="#57B86E" transform="rotate(24 40 -108)" />
  </g>
);

export const PapanNama: React.FC<P & { warna?: string }> = ({ warna = "#F2C531", ...p }) => (
  <g transform={at(p)}>
    <rect x={-8} y={-130} width={16} height={130} rx={7} fill="#8A5A3B" />
    <rect x={-110} y={-220} width={220} height={96} rx={16} fill={warna} />
    <rect x={-110} y={-220} width={220} height={24} rx={12} fill="#FFFFFF" opacity={0.25} />
    <path d="M -76 -166 L 76 -166" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" opacity={0.85} />
  </g>
);

/** Gubuk jerami zaman dahulu. */
export const Gubuk: React.FC<P & { s?: number }> = ({ s = 1, ...p }) => (
  <g transform={`${at(p)} scale(${s})`}>
    <rect x={-92} y={-150} width={184} height={150} rx={8} fill="#D9B98A" />
    <rect x={-92} y={-150} width={30} height={150} fill="#FFFFFF" opacity={0.3} />
    <path d="M -128 -138 L 0 -252 L 128 -138 Q 64 -164 0 -158 Q -64 -164 -128 -138 Z" fill="#C9A24B" />
    <path d="M -128 -138 L 0 -252 L -52 -156 Q -92 -160 -128 -138 Z" fill="#FFFFFF" opacity={0.18} />
    {[-72, -36, 0, 36, 72].map((dx) => (
      <path key={dx} d={`M ${dx} -196 L ${dx * 1.35} -146`} stroke="#A9832F" strokeWidth={7} strokeLinecap="round" />
    ))}
    <rect x={-30} y={-104} width={60} height={104} rx={8} fill="#8A5A3B" />
    <rect x={52} y={-116} width={34} height={34} rx={6} fill="#FFF3D6" />
  </g>
);
