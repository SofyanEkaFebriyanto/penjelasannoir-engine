import React from 'react';
import {Composition} from 'remotion';
import {Demo} from './Demo';
import {ShowcaseEp2} from './ep2/Showcase';
import {Video} from './Video';
import {LatarStill} from './LatarStill';
import episode from './episode.json';

export const Root: React.FC = () => (
  <>
  <Composition
    id="Demo"
    component={Demo}
    durationInFrames={180}
    fps={30}
    width={1920}
    height={1080}
  />
  <Composition
    id="ShowcaseEp2"
    component={ShowcaseEp2}
    durationInFrames={300}
    fps={30}
    width={1920}
    height={1080}
  />
  <Composition id="LatarStill" component={LatarStill} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{jenis: 'laut-terang'}} />
  <Composition
    id="Video"
    component={Video}
    durationInFrames={episode.totalFrames}
    fps={30}
    width={1920}
    height={1080}
  />
  </>
);
