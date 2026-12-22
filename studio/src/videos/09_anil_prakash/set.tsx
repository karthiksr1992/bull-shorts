import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useCard} from '../../engine/kits/story/hearth';
import {Ground} from '../../engine/kits/story/places';
import {RentFlat, OwnHome, Office, Bank, City, Park, Road, LuxFlat, Bike, PZ9} from './modern';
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
const Papers: React.FC<{p: V3; c?: string}> = ({p, c = '#f6f3ea'}) => (<group position={p}>
  <mesh scale={[0.15, 0.2, 0.012]}><boxGeometry args={[1, 1, 1]} /><meshToonMaterial color={c} /></mesh>
  {[0.05, 0.0, -0.05].map((y) => <mesh key={y} position={[0, y, 0.008]} scale={[0.1, 0.012, 0.002]}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color="#5a6a8a" /></mesh>)}</group>);
const Env: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh scale={[0.2, 0.12, 0.02]}><boxGeometry args={[1, 1, 1]} /><meshToonMaterial color="#f4d46a" /></mesh>
  <mesh position={[0, 0.02, 0.012]} scale={[0.14, 0.05, 0.002]}><boxGeometry args={[1, 1, 1]} /><meshBasicMaterial color="#d8a030" /></mesh></group>);
type Kind = 'phone' | 'keys' | 'papers' | 'bill' | 'env';
const PROPS: Record<string, [string, Kind][]> = {
  anil: [['friend', 'keys']], loan: [['arjun', 'papers']], raise: [['friend', 'env'], ['arjun', 'env']], phone: [['friend', 'phone']],
  rising: [['friend', 'bill']], pay1: [['arjun', 'env']], pay2: [['arjun', 'papers']], his: [['arjun', 'keys']], stillpay: [['friend', 'bill']],
};
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const s = shotAt(f), nm = s.name, row = SHOTS[nm];
  const cMoral = useCard([['A HOME IS', 230, '#4a301e'], ['A PROMISE', 350, '#4a301e'], ['TO YOUR CHILD', 480, '#a8552e']], 'moral', false);
  const cEnd = useCard([['BULL STOCKS', 300, '#4a301e'], ['Learn.', 470, '#a8552e'], ['Invest.', 590, '#a8552e'], ['Grow.', 710, '#a8552e']], 'end', false);
  const card = row?.card === 'moral' ? cMoral : row?.card === 'end' ? cEnd : null;
  const props: React.ReactNode[] = [];
  for (const [who, kind] of PROPS[nm] ?? []) {
    const p = hand(st, who, f, cam); if (!p) continue;
    props.push(kind === 'phone' ? <Phone key={who + kind} p={p} /> : kind === 'keys' ? <Keys key={who + kind} p={p} /> : kind === 'env' ? <Env key={who + kind} p={p} /> : <Papers key={who + kind} p={p} c={kind === 'bill' ? '#f3d0c8' : undefined} />);
  }
  if (nm === 'bike') { const p = hand(st, 'friend', f, cam); if (p) props.push(<Bike key="bike" p={[p[0] - 0.3, p[1] - 0.8, p[2] - 0.05]} />); }
  return (<group>
    <Ground />
    <RentFlat x={PZ9.rent} /><OwnHome x={PZ9.home} /><Office x={PZ9.office} /><Bank x={PZ9.bank} /><City x={PZ9.city} /><Park x={PZ9.park} /><Road x={PZ9.road} /><LuxFlat x={PZ9.lux} />
    {props}
    {card && <mesh position={CARD_P} scale={[CARD_W, CARD_W * 1.25, 1]} material={card}><planeGeometry args={[1, 1]} /></mesh>}
  </group>);
};
export const SetAfter: React.FC<P> = () => null;
