import React from 'react';
import {Composition, Still} from 'remotion';
import {Bushby, DURATION, FPS, W, H} from './Bushby';
import {Thumb} from './Thumb';
import {Cover} from './Cover';
export const Root: React.FC = () => (
  <>
    <Composition id="Bushby" component={Bushby} durationInFrames={DURATION} fps={FPS} width={W} height={H} />
    <Still id="Thumb" component={Thumb} width={W} height={H} />
    <Still id="CoverFB" component={Cover} width={W} height={H} defaultProps={{cta: 'IKUTI'}} />
    <Still id="CoverYT" component={Cover} width={W} height={H} defaultProps={{cta: 'SUBSCRIBE'}} />
  </>
);
