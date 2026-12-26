// Showcase aset ep2: 4 segmen, latar + karakter + item relevan naskah.
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {ItemEp2, KarakterEp2, LatarAngkasa, LatarLaut} from './aset';

const Label: React.FC<{teks: string}> = ({teks}) => (
  <div style={{
    position: 'absolute', left: 64, top: 52, padding: '14px 26px', borderRadius: 18,
    backgroundColor: 'rgba(10,16,28,0.72)', color: '#FFFFFF', fontFamily: 'Arial, sans-serif',
    fontSize: 40, fontWeight: 800,
  }}>{teks}</div>
);

const SegmenLaut: React.FC<{gelap: 0 | 1 | 2; label: string; item: 'kapal-selam' | 'plastik' | 'ventilasi'}> = ({gelap, label, item}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <LatarLaut gelap={gelap} f={f} />
      <div style={{position: 'absolute', left: 560, bottom: 92}}>
        <KarakterEp2 id="penyelam" width={470} rig={{bodyY: Math.sin(f / 13) * 7, armL: -70, armR: -96, expression: gelap === 2 ? 'kaget' : 'senang', eyeOpen: f % 90 < 4 ? 0.1 : 1}} />
      </div>
      <div style={{position: 'absolute', right: 300, bottom: 190 + Math.sin(f / 12) * 12}}>
        <ItemEp2 id={item} width={420} />
      </div>
      <Label teks={label} />
    </AbsoluteFill>
  );
};

const SegmenAngkasa: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <LatarAngkasa f={f} />
      <div style={{position: 'absolute', left: 520, bottom: 96}}>
        <KarakterEp2 id="astronot" width={450} rig={{bodyY: Math.sin(f / 14) * 5, armL: -78, armR: -132 + Math.sin(f / 5) * 20, expression: 'senang', eyeOpen: f % 90 < 4 ? 0.1 : 1}} />
      </div>
      <div style={{position: 'absolute', right: 330, bottom: 230 + Math.sin(f / 11) * 10}}>
        <ItemEp2 id="roket" width={360} />
      </div>
      <Label teks="Bab 2: pergi ke Bulan" />
    </AbsoluteFill>
  );
};

export const ShowcaseEp2: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#0A1830'}}>
    <Sequence from={0} durationInFrames={75}><SegmenAngkasa /></Sequence>
    <Sequence from={75} durationInFrames={75}><SegmenLaut gelap={0} label="Zona matahari" item="kapal-selam" /></Sequence>
    <Sequence from={150} durationInFrames={75}><SegmenLaut gelap={1} label="Zona senja" item="ventilasi" /></Sequence>
    <Sequence from={225} durationInFrames={75}><SegmenLaut gelap={2} label="Zona hadal: kantong plastik" item="plastik" /></Sequence>
  </AbsoluteFill>
);
