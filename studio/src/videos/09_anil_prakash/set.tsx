import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useCard} from '../../engine/kits/story/hearth';
import {Ground} from '../../engine/kits/story/places';
import {RentFlat, OwnHome, Office, Bank, City, Park, PZ9} from './modern';
import {charPts} from '../../engine/camera/camera';
import type {PersonP} from '../../engine/chars/rig';
import {shotAt, type Stage} from './stage';
import {SHOTS, CARD_P, CARD_W} from './cards';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'voice09.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
const hand = (st: Stage, who: string, f: number, cam: THREE.Vector3, side?: 'handR' | 'handL'): V3 | null => {
  const pe = st.people.find((p: PersonP) => p.who === who); if (!pe) return null;
  const sd = side ?? (String(pe.act).endsWith('L') ? 'handL' : 'handR');
  const h = charPts(pe, f, cam)[sd]; return [h.x, h.y, h.z + 0.07];
};
const Phone: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh scale={[0.075, 0.15, 0.016]}><boxGeometry args={[1, 1, 1]} /><meshToonMaterial color="#20232b" /></mesh>
  <mesh position={[0, 0, 0.009]} scale={[0.062, 0.128, 0.002]}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color="#7fd0ff" /></mesh></group>);
const Keys: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.04, 0.008, 8, 16]} /><meshToonMaterial color="#e0b020" /></mesh>
  {[0, 1, 2].map((i) => (<mesh key={i} position={[0.02 * (i - 1), -0.1, 0]} scale={[0.012, 0.11, 0.012]}><boxGeometry args={[1, 1, 1]} /><meshToonMaterial color="#e0b020" /></mesh>))}</group>);
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const s = shotAt(f), nm = s.name, row = SHOTS[nm];
  const cMoral = useCard([['A HOME IS', 230, '#4a301e'], ['A PROMISE', 350, '#4a301e'], ['TO YOUR CHILD', 480, '#a8552e']], 'moral', false);
  const cEnd = useCard([['BULL STOCKS', 300, '#4a301e'], ['Learn.', 470, '#a8552e'], ['Invest.', 590, '#a8552e'], ['Grow.', 710, '#a8552e']], 'end', false);
  const card = row?.card === 'moral' ? cMoral : row?.card === 'end' ? cEnd : null;
  let prop: React.ReactNode = null;
  if (nm === 'phone') { const p = hand(st, 'friend', f, cam); if (p) prop = <Phone p={p} />; }
  if (nm === 'his') { const p = hand(st, 'arjun', f, cam); if (p) prop = <Keys p={p} />; }
  return (<group>
    <Ground />
    <RentFlat x={PZ9.rent} /><OwnHome x={PZ9.home} /><Office x={PZ9.office} /><Bank x={PZ9.bank} /><City x={PZ9.city} /><Park x={PZ9.park} />
    {prop}
    {card && <mesh position={CARD_P} scale={[CARD_W, CARD_W * 1.25, 1]} material={card}><planeGeometry args={[1, 1]} /></mesh>}
  </group>);
};
export const SetAfter: React.FC<P> = () => null;
