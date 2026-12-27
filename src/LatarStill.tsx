import React from 'react';
import {AbsoluteFill} from 'remotion';
import {LatarAngkasa, LatarLaut} from './ep2/aset';
export const LatarStill: React.FC<{jenis: string}> = ({jenis}) => (
  <AbsoluteFill>
    {jenis === 'angkasa' ? <LatarAngkasa f={40} /> :
     <LatarLaut gelap={(jenis === 'laut-senja' ? 1 : jenis === 'laut-hadal' ? 2 : 0) as 0} f={40} />}
  </AbsoluteFill>
);
