import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Hearth, Coin, FIRE, useCard} from '../../engine/kits/story/hearth';
import {Hut, Study, Yard, Ground, PZ2} from '../../engine/kits/story/places';
import {charPts} from '../../engine/camera/camera';
import {shotAt, stage, type Stage} from './stage';
import {SHOT_START} from './timeline';
import {CARD_P, CARD_W} from './cards';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'voice08.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const cl = (x: number) => Math.min(1, Math.max(0, x));
const hand = (f: number, cam: THREE.Vector3) => { const fa = stage(f).people[0]; const h = charPts(fa, f, cam).handR; return [h.x, h.y, h.z + 0.07] as [number, number, number]; };
export const SetBefore: React.FC<P> = ({f, cam}) => {
  const s = shotAt(f), nm = s.name;
  const card = useCard([['A STORY FROM', 190, '#4a301e'], ['LONG AGO', 300, '#4a301e'], ['when 25 paisa', 440, '#a8552e'], ['was real money', 520, '#a8552e']], 'old');
  const fRel = SHOT_START.coin + 9, fLand = fRel + 16, fOn = SHOT_START.hook + 8;
  let coin: React.ReactNode = null;
  if (f >= fOn && f < fRel) coin = <Coin p={hand(f, cam)} spin={0.2} />;
  else if (f >= fRel && f < fLand) {
    const t = (f - fRel) / (fLand - fRel), h0 = hand(fRel, cam), e = t * t * 0.7 + t * 0.3;
    coin = <Coin p={[h0[0] + (FIRE[0] - h0[0]) * e, h0[1] + (FIRE[1] + 0.25 - h0[1]) * e + 0.14 * Math.sin(Math.PI * Math.min(1, t * 1.6)) * (1 - t), h0[2] + (FIRE[2] - h0[2]) * e]} spin={t * 9} lit={t > 0.7 ? 1 : 0} s={1 - 0.3 * cl((t - 0.8) * 5)} />;
  }
  return (<group>
    <Ground />
    <Hearth x={PZ2.hearth} f={f} /><Hut x={PZ2.hut} /><Study x={PZ2.study} /><Yard x={PZ2.yard} />
    {coin}
    {nm === 'old' && <mesh position={CARD_P} scale={[CARD_W, CARD_W * 1.25, 1]} material={card}><planeGeometry args={[1, 1]} /></mesh>}
  </group>);
};
export const SetAfter: React.FC<P> = () => null;
