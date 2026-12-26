// Demo gabungan tiga modul: latar dunia lukisan + karakter rig + item.
// Bukti ketiganya satu gaya dan bisa tampil dalam satu frame.
import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ChibiCharacter} from './karakter/ChibiCharacter';
import {Item} from './item';
import {LATAR} from './latar';
import {Butiran, DuniaDefs, Kabur, GunungLukis, PohonLukis, SemakLukis, Vignette} from './latar/dunia';

const DuniaTaman: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1920} height={1080}>
    <DuniaDefs />
    <rect width={1280} height={720} fill="url(#dunia-langit)" />
    <Kabur tingkat="jauh">
      <GunungLukis x={120} y={470} s={1.15} />
      <GunungLukis x={760} y={490} s={0.9} />
      <PohonLukis x={1080} y={520} s={1.1} />
    </Kabur>
    <path d="M-40 720V560Q320 500 700 552T1340 548V720Z" fill="#8ed081" />
    <path d="M-40 720V628Q420 580 880 620T1340 624V720Z" fill="#6fbf63" />
    <PohonLukis x={190} y={640} s={1.35} />
    <SemakLukis x={1020} y={668} s={1.2} />
    <Kabur tingkat="dekat">
      <SemakLukis x={60} y={760} s={2.1} />
      <SemakLukis x={1210} y={765} s={1.9} />
    </Kabur>
    <Butiran opacity={0.5} />
    <Vignette />
  </svg>
);

export const Demo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const masuk = spring({frame, fps, config: {damping: 14}});
  const x = interpolate(masuk, [0, 1], [-260, 0]);
  const lambaian = Math.sin(frame / 5) * 24;
  const bob = Math.sin(frame / 11) * 4;
  const itemNaik = spring({frame: frame - 30, fps, config: {damping: 11}});
  const itemY = interpolate(itemNaik, [0, 1], [180, 0]);
  const Taman = LATAR.taman.Scene;
  return (
    <AbsoluteFill style={{backgroundColor: '#cdebf5'}}>
      <DuniaTaman />
      <div style={{position: 'absolute', right: 90, bottom: 60, opacity: 0.0}}>
        <svg viewBox="0 0 1280 720" width={10} height={6}><Taman /></svg>
      </div>
      <div style={{position: 'absolute', left: 620 + x, bottom: 96}}>
        <ChibiCharacter
          character="cowok"
          width={460}
          rig={{bodyY: bob, armL: -78, armR: -138 + lambaian, forearmR: lambaian * 0.7, expression: 'senang', eyeOpen: frame % 90 < 4 ? 0.1 : 1}}
        />
      </div>
      <div style={{position: 'absolute', left: 1120, bottom: 150 + itemY}}>
        <Item id="uang" width={340} />
      </div>
    </AbsoluteFill>
  );
};
