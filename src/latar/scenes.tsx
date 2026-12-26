import React from "react";
import {
  Awan, Bintang, Bukit, Gedung, Gunung, Jendela, Kursi, LampuJalan,
  Matahari, Bulan, Meja, PapanNama, PapanTulis, Pohon, RakBuku, Rumah,
  Semak, TanamanPot, Gubuk,
} from "./elements";

/**
 * LATAR — 8 adegan siap pakai, kanvas 1280x720 (16:9).
 * Karakter berdiri di sekitar y=620. Semua dari elemen kode terpisah
 * di elements.tsx, style flat sama dengan karakternya.
 */

const Langit: React.FC<{ atas: string; bawah: string }> = ({ atas, bawah }) => {
  const id = (atas + bawah).replace(/[^a-zA-Z0-9]/g, "");
  return (
    <>
      <defs>
        <linearGradient id={`langit-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={atas} />
          <stop offset="100%" stopColor={bawah} />
        </linearGradient>
      </defs>
      <rect width={1280} height={720} fill={`url(#langit-${id})`} />
    </>
  );
};

const Tanah: React.FC<{ warna?: string; y?: number }> = ({ warna = "#7CC46A", y = 590 }) => (
  <>
    <rect x={0} y={y} width={1280} height={720 - y} fill={warna} />
    <rect x={0} y={y} width={1280} height={14} fill="#FFFFFF" opacity={0.22} />
    <ellipse cx={300} cy={y + 52} rx={220} ry={20} fill="#FFFFFF" opacity={0.1} />
    <ellipse cx={980} cy={y + 78} rx={260} ry={22} fill="#FFFFFF" opacity={0.08} />
    <rect x={0} y={692} width={1280} height={28} fill="#000000" opacity={0.07} />
  </>
);

export const LatarTaman: React.FC = () => (
  <>
    <Langit atas="#8FD8F2" bawah="#E6F7FF" />
    <Matahari x={1120} y={118} />
    <Awan x={240} y={110} />
    <Awan x={700} y={76} s={0.75} />
    <Awan x={980} y={190} s={0.6} />
    <Bukit x={240} y={640} warna="#A5D98F" />
    <Bukit x={1080} y={650} warna="#97CE7F" />
    <Tanah y={606} />
    <path d="M 520 720 L 610 606 L 700 606 L 820 720 Z" fill="#EAD9AE" />
    <Pohon x={150} y={630} />
    <Pohon x={1140} y={624} s={0.85} daun="#3E9E5C" />
    <Pohon x={930} y={612} s={0.55} />
    <Semak x={360} y={640} />
    <Semak x={1040} y={656} s={0.8} />
    <PapanNama x={330} y={664} s={0.8} />
  </>
);

export const LatarKota: React.FC = () => (
  <>
    <Langit atas="#A8D8F0" bawah="#F2F9FF" />
    <Matahari x={140} y={104} s={0.85} />
    <Awan x={560} y={92} s={0.8} />
    <Awan x={1040} y={140} s={0.65} />
    <Gedung x={130} y={606} tinggi={400} lebar={190} warna="#A9BCD4" />
    <Gedung x={340} y={606} tinggi={300} lebar={160} warna="#C4CFDE" />
    <Gedung x={950} y={606} tinggi={440} lebar={200} warna="#9FB4CC" />
    <Gedung x={1160} y={606} tinggi={320} lebar={170} warna="#BCC9DA" />
    <Gedung x={640} y={606} tinggi={240} lebar={210} warna="#D3DCE8" />
    <Tanah warna="#9AA3AD" y={606} />
    <rect x={0} y={648} width={1280} height={72} fill="#6E767F" />
    {[60, 300, 540, 780, 1020].map((x) => (
      <rect key={x} x={x} y={678} width={120} height={12} rx={6} fill="#FFFFFF" opacity={0.85} />
    ))}
    <LampuJalan x={250} y={648} />
    <LampuJalan x={1040} y={648} />
    <Pohon x={470} y={640} s={0.62} />
    <Pohon x={820} y={640} s={0.62} daun="#3E9E5C" />
  </>
);

export const LatarPantai: React.FC = () => (
  <>
    <Langit atas="#7FD4F7" bawah="#EAFBFF" />
    <Matahari x={160} y={116} />
    <Awan x={620} y={96} />
    <Awan x={1020} y={160} s={0.7} />
    <rect x={0} y={380} width={1280} height={190} fill="#3FB6D9" />
    <rect x={0} y={380} width={1280} height={16} fill="#FFFFFF" opacity={0.4} />
    <rect x={0} y={452} width={1280} height={54} fill="#FFFFFF" opacity={0.1} />
    {[120, 420, 760, 1060].map((x, i) => (
      <path
        key={x}
        d={`M ${x} ${440 + i * 26} q 40 -18 80 0 q 40 18 80 0`}
        stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.65}
      />
    ))}
    <path d="M 0 540 Q 640 500 1280 548 L 1280 720 L 0 720 Z" fill="#F7E3AC" />
    <path d="M 0 540 Q 640 500 1280 548 L 1280 578 Q 640 532 0 572 Z" fill="#FFFFFF" opacity={0.55} />
    <g transform="translate(1080 640)">
      <rect x={-7} y={-210} width={14} height={210} rx={7} fill="#8A5A3B" transform="rotate(8)" />
      {[-70, -35, 0, 35, 70].map((a) => (
        <ellipse key={a} cx={0} cy={-238} rx={26} ry={96} fill="#3E9E5C" transform={`rotate(${a} 0 -210)`} />
      ))}
      <circle cx={-16} cy={-204} r={15} fill="#8A5A3B" />
      <circle cx={16} cy={-198} r={15} fill="#8A5A3B" />
    </g>
    <Semak x={150} y={664} warna="#E8C97E" />
  </>
);

export const LatarGunung: React.FC = () => (
  <>
    <Langit atas="#9AD6F5" bawah="#EFF9FF" />
    <Matahari x={1130} y={110} s={0.9} />
    <Awan x={300} y={104} s={0.85} />
    <Awan x={820} y={70} s={0.6} />
    <Gunung x={300} y={612} warna="#8FB6D9" />
    <Gunung x={700} y={612} s={1.25} warna="#7FA8C9" />
    <Gunung x={1080} y={612} s={0.85} warna="#9DC0DC" />
    <Bukit x={180} y={668} warna="#8ED081" />
    <Bukit x={1120} y={676} warna="#7CC46A" />
    <Tanah y={626} warna="#6FB95C" />
    <Rumah x={1060} y={648} s={0.78} />
    <Pohon x={140} y={652} s={0.8} daun="#2F8F57" />
    <Pohon x={250} y={640} s={0.58} daun="#2F8F57" />
    <PapanNama x={430} y={676} s={0.85} warna="#F08A24" />
  </>
);

export const LatarKelas: React.FC = () => (
  <>
    <rect width={1280} height={720} fill="#FDF3DC" />
    <rect x={0} y={596} width={1280} height={124} fill="#D9B98A" />
    <rect x={0} y={596} width={1280} height={12} fill="#FFFFFF" opacity={0.25} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={i * 230} y={610} width={8} height={110} fill="#C4A273" opacity={0.7} />
    ))}
    <PapanTulis x={560} y={300} />
    <Jendela x={1106} y={286} s={0.92} />
    <RakBuku x={118} y={596} s={0.95} />
    <Meja x={330} y={700} s={0.92} />
    <Kursi x={330} y={716} s={0.8} />
    <Meja x={950} y={700} s={0.92} />
    <Kursi x={950} y={716} s={0.8} warna="#5B8DBF" />
    <TanamanPot x={1226} y={700} s={0.85} />
  </>
);

export const LatarKamar: React.FC = () => (
  <>
    <rect width={1280} height={720} fill="#EAF0FA" />
    <rect x={0} y={596} width={1280} height={124} fill="#C9A87C" />
    <rect x={0} y={596} width={1280} height={12} fill="#FFFFFF" opacity={0.25} />
    <ellipse cx={640} cy={676} rx={330} ry={36} fill="#F7C8D4" />
    <ellipse cx={640} cy={676} rx={240} ry={25} fill="#FADCE4" />
    <Jendela x={240} y={276} />
    <g transform="translate(1050 596)">
      <rect x={-210} y={-150} width={420} height={150} rx={18} fill="#7FB3D9" />
      <rect x={-210} y={-196} width={64} height={196} rx={16} fill="#8A5A3B" />
      <rect x={-196} y={-176} width={150} height={62} rx={18} fill="#FFFFFF" />
      <path d="M -60 -150 L 210 -150 L 210 0 L -60 0 Z" fill="#5B8DBF" />
      <path d="M -60 -150 L 210 -150 L 210 -118 L -60 -118 Z" fill="#FFFFFF" opacity={0.2} />
    </g>
    <RakBuku x={620} y={596} s={0.9} />
    <Meja x={380} y={700} s={0.85} />
    <Kursi x={380} y={716} s={0.75} warna="#4CAF6D" />
    <TanamanPot x={66} y={702} />
    <g transform="translate(880 150)">
      <rect x={-90} y={-70} width={180} height={140} rx={12} fill="#FFFFFF" />
      <rect x={-74} y={-54} width={148} height={108} rx={8} fill="#BFE6F5" />
      <path d="M -74 54 L -20 -20 L 24 22 L 52 -8 L 74 54 Z" fill="#8ED081" />
      <circle cx={42} cy={-30} r={16} fill="#FFD93B" />
    </g>
  </>
);

export const LatarLab: React.FC = () => (
  <>
    <rect width={1280} height={720} fill="#E6F4F1" />
    <rect x={0} y={596} width={1280} height={124} fill="#B9CFC9" />
    <rect x={0} y={596} width={1280} height={12} fill="#FFFFFF" opacity={0.3} />
    <PapanTulis x={340} y={292} s={0.92} />
    <g transform="translate(1030 596)">
      <rect x={-190} y={-330} width={380} height={330} rx={14} fill="#DCEDE8" />
      <rect x={-170} y={-310} width={340} height={210} rx={10} fill="#BFE6F5" opacity={0.75} />
      {[-120, -40, 44, 120].map((x, i) => (
        <g key={x}>
          <path
            d={`M ${x - 16} -238 L ${x - 16} -196 L ${x - 34} -140 Q ${x - 38} -118 ${x - 14} -118 L ${x + 14} -118 Q ${x + 38} -118 ${x + 34} -140 L ${x + 16} -196 L ${x + 16} -238 Z`}
            fill={["#7ED6A5", "#F7A8C4", "#8FD0F2", "#FFD93B"][i]}
            opacity={0.9}
          />
          <circle cx={x - 8} cy={-146} r={7} fill="#FFFFFF" opacity={0.7} />
          <circle cx={x + 10} cy={-162} r={5} fill="#FFFFFF" opacity={0.7} />
        </g>
      ))}
      <rect x={-190} y={-96} width={380} height={96} rx={12} fill="#9FC6BC" />
      <rect x={-160} y={-72} width={140} height={16} rx={8} fill="#FFFFFF" opacity={0.5} />
      <rect x={20} y={-72} width={140} height={16} rx={8} fill="#FFFFFF" opacity={0.5} />
    </g>
    <Meja x={360} y={702} warna="#9FC6BC" />
    <g transform="translate(300 612)">
      <path d="M -12 -70 L -12 -34 L -30 6 Q -34 24 -14 24 L 14 24 Q 34 24 30 6 L 12 -34 L 12 -70 Z" fill="#7ED6A5" />
      <circle cx={-6} cy={-2} r={6} fill="#FFFFFF" opacity={0.75} />
      <circle cx={8} cy={10} r={4} fill="#FFFFFF" opacity={0.75} />
    </g>
    <g transform="translate(430 612)">
      <rect x={-34} y={-6} width={68} height={16} rx={7} fill="#4A4A52" />
      <path d="M -6 -6 L 34 -78 L 58 -64 L 16 -6 Z" fill="#6E767F" />
      <rect x={30} y={-96} width={22} height={44} rx={9} fill="#4A4A52" transform="rotate(24 41 -74)" />
    </g>
    <TanamanPot x={90} y={702} s={0.9} />
  </>
);

export const LatarLuarAngkasa: React.FC = () => (
  <>
    <Langit atas="#141B36" bawah="#2A3560" />
    <Bintang
      titik={[
        [90, 80, 4], [220, 160, 3], [360, 70, 5], [520, 130, 3], [660, 60, 4],
        [800, 150, 3], [940, 80, 5], [1100, 180, 3], [1200, 70, 4], [150, 300, 3],
        [1180, 320, 4], [60, 430, 3], [1240, 470, 3], [460, 240, 3], [720, 230, 4],
      ]}
    />
    <Bulan x={1130} y={128} />
    <g transform="translate(230 300)">
      <circle cx={0} cy={0} r={96} fill="#F2A65A" />
      <path d="M -96 0 A 96 96 0 0 0 96 0 Z" fill="#000000" opacity={0.12} />
      <ellipse cx={0} cy={18} rx={168} ry={34} fill="none" stroke="#F7C8D4" strokeWidth={20} opacity={0.9} />
      <circle cx={-34} cy={-36} r={18} fill="#FFFFFF" opacity={0.25} />
    </g>
    <g transform="translate(1020 360) rotate(24)">
      <path d="M 0 -86 Q 40 -30 40 44 L -40 44 Q -40 -30 0 -86 Z" fill="#F2F2F5" />
      <circle cx={0} cy={-16} r={19} fill="#8FD0F2" />
      <path d="M -40 20 L -78 76 L -38 62 Z" fill="#D64545" />
      <path d="M 40 20 L 78 76 L 38 62 Z" fill="#D64545" />
      <path d="M -20 44 Q 0 118 20 44 Z" fill="#FFB03A" />
      <path d="M -11 44 Q 0 88 11 44 Z" fill="#FFD93B" />
    </g>
    <path d="M 0 596 Q 320 548 640 590 Q 960 630 1280 584 L 1280 720 L 0 720 Z" fill="#C9CDD6" />
    <ellipse cx={240} cy={656} rx={86} ry={18} fill="#AEB4C2" />
    <ellipse cx={900} cy={682} rx={120} ry={20} fill="#AEB4C2" />
    <ellipse cx={560} cy={640} rx={48} ry={11} fill="#AEB4C2" />
    <g transform="translate(1120 648)">
      <rect x={-5} y={-150} width={10} height={150} rx={5} fill="#E8E8EC" />
      <path d="M 5 -150 L 96 -132 L 5 -104 Z" fill="#7AC74F" />
    </g>
  </>
);
