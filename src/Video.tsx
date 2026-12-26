// Komposisi episode: adegan dari src/episode.json hasil scripts/build.mjs.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import episode from './episode.json';
import {ItemEp2, KarakterEp2, LatarAngkasa, LatarLaut} from './ep2/aset';
import {Latar} from './latar';

type Adegan = (typeof episode.adegan)[number];

const LatarAdegan: React.FC<{a: Adegan; f: number}> = ({a, f}) => {
  switch (a.latar) {
    case 'laut-terang': return <LatarLaut gelap={0} f={f} />;
    case 'laut-senja': return <LatarLaut gelap={1} f={f} />;
    case 'laut-hadal': return <LatarLaut gelap={2} f={f} />;
    case 'angkasa': return <LatarAngkasa f={f} />;
    case 'lab': return <Latar id="lab" width={1920} />;
    default: return <Latar id="pantai" width={1920} />;
  }
};

const KartuBab: React.FC<{judul: string}> = ({judul}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const masuk = spring({frame: f, fps, config: {damping: 16}});
  const keluar = interpolate(f, [64, 78], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bersih = judul.replace(/^BAB\s*\d+\s*:\s*/i, '');
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: keluar}}>
      <div style={{
        transform: `translateY(${interpolate(masuk, [0, 1], [46, 0])}px) scale(${interpolate(masuk, [0, 1], [0.92, 1])})`,
        color: '#FFFFFF', fontFamily: 'Arial, sans-serif', fontSize: 92, fontWeight: 900,
        maxWidth: 1400, textAlign: 'center', lineHeight: 1.12, textTransform: 'uppercase',
        textShadow: '0 6px 34px rgba(0,0,0,0.55)',
      }}>{bersih}</div>
    </AbsoluteFill>
  );
};

const AdeganView: React.FC<{a: Adegan}> = ({a}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const masuk = spring({frame: f, fps, config: {damping: 15}});
  const zoom = interpolate(f, [0, a.frames], [1, 1.045]);
  const ukuran = a.shot === 'close' ? 760 : a.shot === 'medium' ? 560 : 450;
  const kiri = a.shot === 'close' ? 240 : a.i % 4 === 3 ? 980 : 520;
  const itemMasuk = spring({frame: f - 18, fps, config: {damping: 11}});
  const ekspresi = a.mood === 'kaget' ? 'kaget' : a.mood === 'sedih' ? 'sedih' : 'senang';
  return (
    <AbsoluteFill style={{backgroundColor: '#0A1830'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`}}>
        <LatarAdegan a={a} f={a.mulai + f} />
      </div>
      <div style={{
        position: 'absolute', left: kiri + interpolate(masuk, [0, 1], [-140, 0]),
        bottom: a.shot === 'close' ? -150 : 92,
      }}>
        <KarakterEp2
          id={a.karakter as 'penyelam'}
          width={ukuran}
          rig={{
            bodyY: Math.sin(f / 13) * 6,
            armL: -72, armR: a.item ? -104 : -84,
            forearmR: a.item ? -18 : 0,
            expression: ekspresi as 'senang',
            eyeOpen: (a.mulai + f) % 90 < 4 ? 0.1 : 1,
            mouthOpen: 0.35 + Math.abs(Math.sin(f / 3.4)) * 0.4,
          }}
        />
      </div>
      {a.item && (
        <div style={{
          position: 'absolute', right: 300,
          bottom: 210 + interpolate(itemMasuk, [0, 1], [150, 0]) + Math.sin(f / 12) * 10,
          opacity: itemMasuk,
        }}>
          <ItemEp2 id={a.item as 'ikan'} width={a.shot === 'close' ? 330 : 420} />
        </div>
      )}
      {a.angka && (
        <div style={{
          position: 'absolute', top: 110, width: '100%', textAlign: 'center',
          color: '#FFFFFF', fontFamily: 'Arial, sans-serif', fontSize: 190, fontWeight: 900,
          textTransform: 'uppercase', textShadow: '0 6px 34px rgba(0,0,0,0.55)',
          transform: `scale(${spring({frame: f, fps, config: {damping: 12}})})`,
        }}>{a.angka}</div>
      )}
      {a.label && (
        <div style={{
          position: 'absolute', left: 90, bottom: 90, backgroundColor: '#E5323E',
          borderRadius: 14, padding: '18px 26px', color: '#FFFFFF',
          fontFamily: 'Arial, sans-serif', maxWidth: 560,
          opacity: interpolate(f, [8, 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
        }}>
          <div style={{fontSize: 40, fontWeight: 900, textTransform: 'uppercase'}}>{a.label[0]}</div>
          <div style={{fontSize: 27, marginTop: 4}}>{a.label[1]}</div>
        </div>
      )}
      {a.kartuBab && f < 80 && <KartuBab judul={a.bab} />}
    </AbsoluteFill>
  );
};

export const Video: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#0A1830'}}>
    {episode.audio && <Audio src={staticFile(episode.audio)} />}
    {episode.adegan.map((a) => (
      <Sequence key={a.i} from={a.mulai} durationInFrames={a.frames}>
        <AdeganView a={a} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
