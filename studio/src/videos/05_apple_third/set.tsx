import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Garage} from '../../engine/kits/garage/garage';
import {Home, Auction, MoneyTower, Card, ZONE, type CardKind} from '../../engine/kits/garage/scenes';
import {shotAt, type Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'voice05.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const cl = (x: number) => Math.min(1, Math.max(0, x));
/** shot -> [card, x] */
const CARDS: Record<string, [CardKind, number]> = {
  contract: ['contract', 0.45], logo: ['logo', 0.45], share: ['pie', 0.45], catch: ['debt', 1.35], off: ['names', 0.45], cheque: ['cheque', 0.45],
  house: ['empty', 99], today: ['lakh', ZONE.money + 0.45], kept: ['frame', ZONE.home + 0.45], mistake: ['contract', ZONE.home],
  auction: ['sold', ZONE.auction - 0.4], only: ['empty', 0.45], moral: ['moral', 0.45], end: ['brand', 0.45],
};
export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f), c = CARDS[s.name];
  const grow = s.name === 'grow' ? 0.1 + 0.9 * cl(s.lf / (s.len * 0.9)) : 1;
  const k = s.name === 'share' ? cl(s.lf / 24) : s.name === 'off' ? cl((s.lf - 40) / 24) : 1;
  // the auction card appears when the price is spoken; the card passes from Wayne to the buyer in 'mistake'
  const show = c && c[1] < 90 && !(s.name === 'auction' && s.lf < 100);
  const x = c ? (s.name === 'mistake' ? c[1] - 0.15 + 0.35 * cl((s.lf - 50) / 30) : c[1]) : 0;
  return (<group>
    <Garage /><Home /><Auction /><MoneyTower grow={grow} />
    {show && <Card kind={c[0]} p={[x, s.name === 'auction' ? 2.0 : 1.05, s.name === 'auction' ? 6.2 : 7.4]} w={s.name === 'mistake' ? 0.4 : s.name === 'auction' ? 1.15 : 0.85} k={k} />}
    {/* house and savings */}
    {s.name === 'house' && <group position={[ZONE.home + 0.5, 0, 7.45]}>
      <mesh position={[0, 0.62, 0]} castShadow><boxGeometry args={[0.7, 0.55, 0.35]} /><meshToonMaterial color="#e8d8b0" /></mesh>
      <mesh position={[0, 1.08, 0]} rotation={[0, Math.PI / 4, 0]} castShadow><coneGeometry args={[0.58, 0.38, 4]} /><meshToonMaterial color="#a8443a" /></mesh>
      <mesh position={[0, 0.5, 0.18]}><boxGeometry args={[0.18, 0.3, 0.02]} /><meshToonMaterial color="#5a3a2c" /></mesh>
      {[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, 0.04 + i * 0.07, 0]}><cylinderGeometry args={[0.2, 0.2, 0.055, 20]} /><meshToonMaterial color="#f2b234" /></mesh>)}
    </group>}
  </group>);
};
export const SetAfter: React.FC<P> = () => null;
