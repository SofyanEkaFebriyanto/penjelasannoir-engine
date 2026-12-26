// Aset episode 2 dasar laut: tambahan di atas tiga modul, yang lama tidak diubah.
// Karakter berkostum, item relevan naskah, latar dunia lukisan laut dan angkasa.
import React from 'react';
import {ChibiCharacter, type ChibiRig} from '../karakter/ChibiCharacter';
import type {CharacterDef} from '../karakter/characters';
import {Butiran, DuniaDefs, Kabur, Vignette} from '../latar/dunia';

// ---------- Karakter ep2 ----------
export const KARAKTER_EP2: Record<string, CharacterDef> = {
  penyelam: {id: 'penyelam', nama: 'Penyelam', skin: '#FBE0BE', shirt: '#2A9D8F', pants: '#1F6F66', hairStyle: 'samping', hairColor: '#2B2B2E'},
  astronot: {id: 'astronot', nama: 'Astronot', skin: '#FBE0BE', shirt: '#EEF1F5', pants: '#D7DDE6', hairStyle: 'samping', hairColor: '#2B2B2E'},
  ilmuwan: {id: 'ilmuwan', nama: 'Ilmuwan', skin: '#F2C894', shirt: '#F08A24', pants: '#3A3A40', hairStyle: 'keriting', hairColor: '#3A2A1E', accessories: ['kacamata'] as never},
  nelayan: {id: 'nelayan', nama: 'Nelayan', skin: '#C68863', shirt: '#E4572E', pants: '#2E4A7A', hairStyle: 'topi', hairColor: '#2B2B2E', headwearColor: '#F2C531'},
};

export const KarakterEp2: React.FC<{id: keyof typeof KARAKTER_EP2; width?: number; rig?: ChibiRig}> = ({id, width = 460, rig}) => {
  const helm = id === 'penyelam' || id === 'astronot';
  const ring = id === 'penyelam' ? '#C98A3D' : '#9AA7B8';
  const skala = width / 400;
  return (
    <div style={{position: 'relative', width, height: width * 1.4}}>
      <ChibiCharacter character={KARAKTER_EP2[id]} width={width} rig={rig} />
      {helm && (
        <svg viewBox="0 0 400 560" width={width} height={width * 1.4} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={200} cy={168} r={132} fill="#BFE6F2" opacity={0.16} />
          <circle cx={200} cy={168} r={132} fill="none" stroke={ring} strokeWidth={17} />
          <path d="M112 92Q84 160 104 226Q122 140 168 104Z" fill="#FFFFFF" opacity={0.32} />
          {id === 'penyelam' && <path d="M322 120Q372 180 350 262Q338 310 296 338" fill="none" stroke="#5A4636" strokeWidth={15} strokeLinecap="round" />}
          {id === 'astronot' && <g>
            <rect x={168} y={300} width={64} height={48} rx={9} fill="#D7DDE6" />
            <circle cx={186} cy={318} r={8} fill="#E4572E" /><circle cx={208} cy={318} r={8} fill="#2A9D8F" />
            <rect x={180} y={332} width={40} height={8} rx={4} fill="#8A97A8" />
          </g>}
          {id === 'penyelam' && <g>
            <rect x={150} y={392} width={100} height={20} rx={9} fill="#7A4A2B" />
            <rect x={188} y={394} width={24} height={16} rx={4} fill="#F2C531" />
            <circle cx={200} cy={330} r={13} fill="#FFE59A" stroke="#C98A3D" strokeWidth={5} />
          </g>}
        </svg>
      )}
      <span style={{display: 'none'}}>{skala}</span>
    </div>
  );
};

// ---------- Item ep2 (kanvas 400x400, gaya sama dengan modul item) ----------
const bungkus = (isi: React.ReactNode) => (
  <svg viewBox="0 0 400 400" width={400} height={400}>{isi}</svg>
);

export const ITEM_EP2: Record<string, {nama: string; gambar: React.ReactNode}> = {
  'kapal-selam': {nama: 'Kapal Selam Trieste', gambar: bungkus(<g>
    <ellipse cx={200} cy={215} rx={150} ry={72} fill="#F2C531" />
    <ellipse cx={200} cy={245} rx={150} ry={44} fill="#D9A91F" />
    <rect x={168} y={108} width={64} height={52} rx={14} fill="#F2C531" />
    <rect x={192} y={70} width={14} height={44} rx={6} fill="#8A97A8" />
    <rect x={192} y={62} width={46} height={14} rx={7} fill="#8A97A8" />
    {[130, 200, 270].map((x) => <g key={x}><circle cx={x} cy={212} r={27} fill="#BFE6F2" stroke="#8A6D1F" strokeWidth={8} /><circle cx={x - 8} cy={202} r={8} fill="#FFFFFF" opacity={0.8} /></g>)}
    <path d="M52 215L8 168L14 262Z" fill="#E4572E" />
    <circle cx={330} cy={130} r={10} fill="#FFFFFF" opacity={0.75} /><circle cx={352} cy={96} r={7} fill="#FFFFFF" opacity={0.6} />
  </g>)},
  plastik: {nama: 'Kantong Plastik', gambar: bungkus(<g>
    <path d="M140 92Q120 200 138 316Q200 344 262 316Q282 198 258 92Q228 122 200 96Q170 124 140 92Z" fill="#EAF2F8" opacity={0.92} />
    <path d="M140 92Q112 44 152 30Q176 62 186 88M258 92Q288 42 246 30Q222 62 214 88" fill="none" stroke="#C9D8E4" strokeWidth={17} strokeLinecap="round" />
    <path d="M168 150Q160 230 172 300M232 150Q242 230 230 300" stroke="#C9D8E4" strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={308} cy={150} r={9} fill="#FFFFFF" opacity={0.8} /><circle cx={326} cy={112} r={6} fill="#FFFFFF" opacity={0.6} />
  </g>)},
  roket: {nama: 'Roket', gambar: bungkus(<g>
    <path d="M200 26Q262 110 258 238L142 238Q138 110 200 26Z" fill="#EEF1F5" />
    <path d="M200 26Q228 64 244 116L156 116Q172 64 200 26Z" fill="#E4572E" />
    <circle cx={200} cy={168} r={30} fill="#7FC4E8" stroke="#9AA7B8" strokeWidth={9} />
    <path d="M142 210L88 306L146 282Z" fill="#E4572E" /><path d="M258 210L312 306L254 282Z" fill="#E4572E" />
    <path d="M168 282Q200 372 232 282Q214 310 200 296Q186 310 168 282Z" fill="#F2C531" />
    <path d="M184 292Q200 340 216 292Q206 308 200 300Q194 308 184 292Z" fill="#E4572E" />
  </g>)},
  bumi: {nama: 'Planet Bumi', gambar: bungkus(<g>
    <circle cx={200} cy={200} r={138} fill="#3D7AC2" />
    <path d="M108 150Q150 96 222 112Q252 150 210 176Q150 196 108 150Z" fill="#57A773" />
    <path d="M238 238Q300 214 326 262Q300 316 244 306Q214 276 238 238Z" fill="#57A773" />
    <path d="M96 252Q130 232 152 258Q138 296 104 288Q84 272 96 252Z" fill="#57A773" />
    <ellipse cx={150} cy={118} rx={52} ry={17} fill="#FFFFFF" opacity={0.75} />
    <ellipse cx={268} cy={196} rx={44} ry={14} fill="#FFFFFF" opacity={0.65} />
  </g>)},
  bulan: {nama: 'Bulan', gambar: bungkus(<g>
    <circle cx={200} cy={200} r={138} fill="#E8E4D8" />
    {[[150, 150, 34], [248, 128, 24], [268, 238, 42], [158, 268, 27], [212, 196, 18]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#C9C4B4" />)}
    <path d="M96 116Q140 76 200 68Q130 96 104 150Z" fill="#FFFFFF" opacity={0.55} />
  </g>)},
  ikan: {nama: 'Ikan', gambar: bungkus(<g>
    <ellipse cx={185} cy={200} rx={118} ry={66} fill="#F08A24" />
    <path d="M292 200L368 138L368 262Z" fill="#E4572E" />
    <path d="M150 142Q196 104 244 140Q196 128 150 142Z" fill="#E4572E" />
    <circle cx={128} cy={186} r={13} fill="#2B2B2E" /><circle cx={123} cy={181} r={4.5} fill="#FFFFFF" />
    <path d="M84 222Q104 236 126 224" stroke="#B85A14" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M196 150Q176 200 196 250" stroke="#E4572E" strokeWidth={11} fill="none" strokeLinecap="round" />
    <circle cx={66} cy={128} r={10} fill="#FFFFFF" opacity={0.8} /><circle cx={44} cy={94} r={7} fill="#FFFFFF" opacity={0.6} />
  </g>)},
  ubur: {nama: 'Ubur-Ubur', gambar: bungkus(<g>
    <path d="M96 196Q96 84 200 84Q304 84 304 196Q252 168 200 196Q148 168 96 196Z" fill="#C39BD3" opacity={0.92} />
    <ellipse cx={158} cy={128} rx={34} ry={20} fill="#E8DAEF" opacity={0.8} />
    {[122, 164, 200, 238, 280].map((x, i) => <path key={x} d={`M${x} 196q${i % 2 ? 22 : -22} 62 0 124`} stroke="#A569BD" strokeWidth={13} fill="none" strokeLinecap="round" />)}
    <circle cx={172} cy={158} r={8} fill="#2B2B2E" /><circle cx={228} cy={158} r={8} fill="#2B2B2E" />
    <path d="M186 178Q200 190 214 178" stroke="#2B2B2E" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>)},
  ventilasi: {nama: 'Ventilasi Hidrotermal', gambar: bungkus(<g>
    <path d="M128 356L168 150L214 150L238 356Z" fill="#3A3A40" />
    <path d="M238 356L262 210L298 214L306 356Z" fill="#2B2B2E" />
    <path d="M168 150Q200 128 214 150Q196 162 168 150Z" fill="#E4572E" />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={186 + (i % 2) * 26} cy={104 - i * 26} r={15 - i * 2} fill="#5D6D7E" opacity={0.75 - i * 0.14} />)}
    {[96, 140, 286, 322].map((x) => <g key={x}><rect x={x} y={300} width={11} height={56} rx={5} fill="#E8E4D8" /><circle cx={x + 5} cy={292} r={13} fill="#E4572E" /></g>)}
    <ellipse cx={200} cy={362} rx={150} ry={20} fill="#232B36" />
  </g>)},
  everest: {nama: 'Gunung Everest', gambar: bungkus(<g>
    <path d="M36 340L200 72L364 340Z" fill="#5A6B7A" />
    <path d="M200 72L364 340L226 340Z" fill="#46525C" />
    <path d="M200 72L252 156L222 140L200 168L176 138L148 158Z" fill="#FFFFFF" />
    <rect x={196} y={36} width={7} height={42} fill="#8A6B4A" />
    <path d="M203 36h52l-14 13 14 13h-52Z" fill="#E4572E" />
  </g>)},
  nodul: {nama: 'Nodul Logam', gambar: bungkus(<g>
    {[[140, 268, 62], [236, 248, 74], [188, 322, 56], [292, 316, 48]].map(([x, y, r]) => <g key={x}>
      <circle cx={x} cy={y} r={r} fill="#4A4D55" />
      <circle cx={x - r * 0.32} cy={y - r * 0.36} r={r * 0.2} fill="#8A97A8" />
    </g>)}
    <ellipse cx={200} cy={368} rx={158} ry={18} fill="#232B36" />
    <path d="M120 150l10 24 24 4-24 8-8 24-10-24-24-8 24-4Z" fill="#FFE59A" />
    <path d="M292 108l7 17 17 3-17 6-6 17-7-17-17-6 17-3Z" fill="#FFE59A" />
  </g>)},
  peta: {nama: 'Peta Dasar Laut', gambar: bungkus(<g>
    <rect x={58} y={84} width={284} height={232} rx={16} fill="#F6F1E7" />
    <rect x={58} y={84} width={284} height={232} rx={16} fill="none" stroke="#D9C9A8" strokeWidth={8} />
    <path d="M58 220Q140 170 210 214T342 196V316H58Z" fill="#7FC4E8" />
    <path d="M58 262Q150 224 230 256T342 248V316H58Z" fill="#2E8FB5" />
    <path d="M92 140Q150 112 196 140" stroke="#C9B896" strokeWidth={7} fill="none" strokeDasharray="12 10" strokeLinecap="round" />
    <path d="M286 122l22 22M308 122l-22 22" stroke="#E4572E" strokeWidth={11} strokeLinecap="round" />
    <circle cx={118} cy={128} r={17} fill="none" stroke="#C98A3D" strokeWidth={6} />
    <path d="M118 114v28M104 128h28" stroke="#C98A3D" strokeWidth={5} />
  </g>)},
  tali: {nama: 'Tali dan Ember Challenger', gambar: bungkus(<g>
    <path d="M200 22V196" stroke="#C9A24B" strokeWidth={13} strokeDasharray="20 12" strokeLinecap="round" />
    <path d="M138 212h124l-16 118H154Z" fill="#8A6B4A" />
    <rect x={130} y={196} width={140} height={24} rx={10} fill="#6E5439" />
    <path d="M146 262h108M152 300h96" stroke="#6E5439" strokeWidth={9} />
    <circle cx={104} cy={300} r={9} fill="#FFFFFF" opacity={0.75} /><circle cx={306} cy={262} r={7} fill="#FFFFFF" opacity={0.6} />
  </g>)},
};

export const ItemEp2: React.FC<{id: keyof typeof ITEM_EP2; width?: number}> = ({id, width = 340}) => (
  <div style={{width, height: width}}>{ITEM_EP2[id].gambar}</div>
);

// ---------- Latar ep2: dunia lukisan laut tiga zona + angkasa ----------
const Kelp = ({x, h, c, sway}: {x: number; h: number; c: string; sway: number}) => (
  <path d={`M${x} 720q${sway} ${-h / 2} ${sway * 1.6} ${-h}`} stroke={c} strokeWidth={17} strokeLinecap="round" fill="none" />
);
const Koral = ({x, y, s, c}: {x: number; y: number; s: number; c: string}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} strokeWidth={13} strokeLinecap="round" fill="none">
    <path d="M0 0V-70M0 -34L-34 -78M0 -48L36 -92M-34 -78L-52 -104M36 -92L58 -116" />
  </g>
);
const IkanSiluet = ({x, y, s, c}: {x: number; y: number; s: number; c: string}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c}>
    <ellipse rx={46} ry={20} /><path d="M40 0L74 -24L74 24Z" />
  </g>
);

export const LatarLaut: React.FC<{gelap: 0 | 1 | 2; f: number}> = ({gelap, f}) => {
  const pal = [
    {atas: '#7FD4E8', bawah: '#1D7FA8', jauh: '#2E8FB5', pasir: '#E8D59A', pasir2: '#D9BD7C', kelp: '#2E8B6E', koral: '#E0705A', ikan: '#16607F'},
    {atas: '#2B6A96', bawah: '#0D2F4D', jauh: '#17456E', pasir: '#5D6B74', pasir2: '#46525C', kelp: '#1D5C4A', koral: '#A85A4A', ikan: '#0A2438'},
    {atas: '#0A1830', bawah: '#030912', jauh: '#0D2038', pasir: '#232B36', pasir2: '#171E28', kelp: '#123A30', koral: '#5C3A3A', ikan: '#050F1C'},
  ][gelap];
  return (
    <svg viewBox="0 0 1280 720" width={1920} height={1080}>
      <DuniaDefs />
      <defs>
        <linearGradient id={`ep2-laut-${gelap}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.atas} /><stop offset="100%" stopColor={pal.bawah} />
        </linearGradient>
      </defs>
      <rect width={1280} height={720} fill={`url(#ep2-laut-${gelap})`} />
      {gelap === 0 && [0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${140 + i * 300} 0h90L${40 + i * 300 + Math.sin(f / 40 + i) * 24} 720H-60Z`} fill="#FFFFFF" opacity={0.13} />
      ))}
      <Kabur tingkat="jauh">
        <path d="M-40 720V470Q220 360 470 470T980 440T1340 500V720Z" fill={pal.jauh} />
        {[0, 1, 2, 3, 4].map((i) => (
          <IkanSiluet key={i} x={150 + i * 260 + Math.sin(f / 30 + i * 2) * 30} y={170 + (i % 3) * 90} s={0.9} c={pal.ikan} />
        ))}
        {[90, 420, 760, 1120].map((x, i) => (
          <Kelp key={x} x={x} h={300 + i * 40} c={pal.jauh} sway={Math.sin(f / 22 + i) * 18} />
        ))}
      </Kabur>
      <path d="M-40 720V584Q260 512 560 578T1100 564T1340 594V720Z" fill={pal.pasir} />
      <path d="M-40 720V640Q340 588 720 632T1340 638V720Z" fill={pal.pasir2} />
      {[70, 210, 1010, 1160].map((x, i) => (
        <Kelp key={x} x={x} h={210 + i * 36} c={pal.kelp} sway={Math.sin(f / 18 + i * 1.7) * 22} />
      ))}
      <Koral x={300} y={668} s={1} c={pal.koral} />
      <Koral x={920} y={682} s={0.8} c={pal.koral} />
      {[0, 1, 2].map((i) => (
        <IkanSiluet key={i} x={300 + i * 340 + Math.sin(f / 24 + i * 3) * 44} y={250 + i * 70} s={1.15} c={pal.ikan} />
      ))}
      {Array.from({length: 22}, (_, i) => (
        <circle key={i} cx={(i * 173) % 1280} cy={720 - ((f * 2 + i * 97) % 760)} r={2.5 + (i % 4)} fill="#FFFFFF" opacity={gelap === 2 ? 0.25 : 0.5} />
      ))}
      <Kabur tingkat="dekat">
        <path d="M-60 760Q-30 560 90 520Q170 620 150 760Z" fill={pal.kelp} />
        <path d="M1340 760Q1310 540 1180 510Q1100 630 1130 760Z" fill={pal.kelp} />
        <Koral x={90} y={740} s={1.7} c={pal.koral} />
        <Koral x={1200} y={745} s={1.5} c={pal.koral} />
      </Kabur>
      <Butiran opacity={0.5} />
      <Vignette />
    </svg>
  );
};

export const LatarAngkasa: React.FC<{f: number}> = ({f}) => (
  <svg viewBox="0 0 1280 720" width={1920} height={1080}>
    <DuniaDefs />
    <defs>
      <linearGradient id="ep2-angkasa" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#141B3D" /><stop offset="100%" stopColor="#05081A" />
      </linearGradient>
    </defs>
    <rect width={1280} height={720} fill="url(#ep2-angkasa)" />
    <Kabur tingkat="jauh">
      {Array.from({length: 70}, (_, i) => (
        <circle key={i} cx={(i * 197) % 1280} cy={(i * 113) % 560} r={1.6 + (i % 3)} fill="#FFFFFF" opacity={0.35 + 0.5 * Math.abs(Math.sin(f / 26 + i))} />
      ))}
      <circle cx={1080} cy={150} r={86} fill="#3D7AC2" />
      <path d="M1020 108q52 -30 96 4q-14 40 -64 36q-42 -6 -32 -40Z" fill="#57A773" />
      <path d="M-40 720V520Q300 420 640 510T1340 500V720Z" fill="#4A4D55" />
    </Kabur>
    <path d="M-40 720V588Q320 528 700 584T1340 584V720Z" fill="#8D8A84" />
    <path d="M-40 720V640Q420 596 860 632T1340 636V720Z" fill="#74716C" />
    {[180, 480, 820, 1120].map((x, i) => (
      <ellipse key={x} cx={x} cy={624 + (i % 2) * 30} rx={64} ry={15} fill="#5F5C57" />
    ))}
    <g transform="translate(1010 596)">
      <rect x={-3} y={-96} width={6} height={96} fill="#C9C4B4" />
      <path d="M3 -96h74l-18 20 18 20H3Z" fill="#E4572E" />
    </g>
    <Kabur tingkat="dekat">
      <path d="M-60 760Q-20 620 110 600Q180 680 160 760Z" fill="#3A3D44" />
      <path d="M1340 760Q1300 610 1170 596Q1100 684 1124 760Z" fill="#3A3D44" />
    </Kabur>
    <Butiran opacity={0.5} />
    <Vignette />
  </svg>
);
