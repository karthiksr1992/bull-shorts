import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Hearth, Coin, FIRE, useCard} from '../../engine/kits/story/hearth';
import {Hut, Study, Yard, Street, Forge, Ground, PZ2} from '../../engine/kits/story/places';
import {charPts} from '../../engine/camera/camera';
import type {PersonP} from '../../engine/chars/rig';
import {shotAt, stage, type Stage} from './stage';
import {SHOT_START} from './timeline';
import {SHOTS, CARD_P, CARD_W} from './cards';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'voice08.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type V3 = [number, number, number];
const cl = (x: number) => Math.min(1, Math.max(0, x));
const S = (t: number) => Math.round(t * 30);
const hand = (st: Stage, who: string, f: number, cam: THREE.Vector3, side?: 'handR' | 'handL'): V3 | null => {
  const pe = st.people.find((p: PersonP) => p.who === who); if (!pe) return null;
  const sd = side ?? (String(pe.act).endsWith('L') ? 'handL' : 'handR');
  const h = charPts(pe, f, cam)[sd]; return [h.x, h.y, h.z + 0.07];
};
/** who holds the coin when: hold / fly (holder to holder) / fall (holder's hand into the fire). seconds on the voice clock */
type Seg = {k: 'hold' | 'fly' | 'fall'; a: number; b: number; who: string; to?: string};
const fRel = SHOT_START.coin + 9;
const SEGS: Seg[] = [
  {k: 'hold', who: 'father', a: SHOT_START.hook + 8, b: fRel}, {k: 'fall', who: 'father', a: fRel, b: fRel + 16},
  {k: 'hold', who: 'son', a: S(81.5), b: S(82.7)}, {k: 'fly', who: 'son', to: 'father', a: S(82.7), b: S(83.2)}, {k: 'hold', who: 'father', a: S(83.2), b: S(87.78)}, {k: 'fall', who: 'father', a: S(87.78), b: S(88.3)},
  {k: 'hold', who: 'father', a: S(89.2), b: S(89.9)}, {k: 'fall', who: 'father', a: S(89.9), b: S(90.4)},
  {k: 'hold', who: 'mother', a: S(95.0), b: S(96.0)}, {k: 'fly', who: 'mother', to: 'son', a: S(96.0), b: S(96.4)}, {k: 'hold', who: 'son', a: S(96.4), b: S(98.5)},
  {k: 'fly', who: 'son', to: 'father', a: S(98.5), b: S(98.9)}, {k: 'hold', who: 'father', a: S(98.9), b: S(99.9)}, {k: 'fall', who: 'father', a: S(99.9), b: S(100.4)},
  {k: 'hold', who: 'friend', a: S(122.1), b: S(122.6)}, {k: 'fly', who: 'friend', to: 'son', a: S(122.6), b: S(123.0)}, {k: 'hold', who: 'son', a: S(123.0), b: S(124.46)},
  {k: 'hold', who: 'arjun', a: S(123.3), b: S(123.8)}, {k: 'fly', who: 'arjun', to: 'son', a: S(123.8), b: S(124.2)},
  {k: 'hold', who: 'rancher', a: S(173.7), b: S(174.6)}, {k: 'fly', who: 'rancher', to: 'son', a: S(174.6), b: S(175.1)}, {k: 'hold', who: 'son', a: S(175.1), b: S(184.3)},
  {k: 'fly', who: 'son', to: 'father', a: S(184.3), b: S(184.8)}, {k: 'hold', who: 'father', a: S(184.8), b: S(223.0)},
  {k: 'fly', who: 'father', to: 'son', a: S(223.0), b: S(223.5)}, {k: 'hold', who: 'son', a: S(223.5), b: S(259.0)},
];
const hammering = (st: Stage, who: string) => { const a = st.people.find((p: PersonP) => p.who === who)?.act; return a === 'hammer' || a === 'hammerB'; };
const phaseOf = (st: Stage, who: string) => (st.people.find((p: PersonP) => p.who === who)?.act === 'hammerB' ? Math.PI : 0);
/** the hammer is the arm's extension: its axis runs shoulder -> hand, so it rises on the up-swing and comes down on the anvil */
const Hammer: React.FC<{p: V3; sh: V3}> = ({p, sh}) => {
  const ang = Math.atan2(p[1] - sh[1], p[0] - sh[0]);
  return (<group position={p} rotation={[0, 0, ang - Math.PI / 2]}>
    <mesh position={[0, 0.2, 0]} scale={[0.035, 0.5, 0.035]}><cylinderGeometry args={[1, 1, 1, 8]} /><meshToonMaterial color="#6a4a2e" /></mesh>
    <mesh position={[0, 0.48, 0]} scale={[0.07, 0.11, 0.11]}><boxGeometry args={[1, 1, 1]} /><meshToonMaterial color="#4a4e58" /></mesh>
    <mesh position={[0, 0.48, 0]} scale={[0.21, 0.1, 0.1]}><boxGeometry args={[1, 1, 1]} /><meshToonMaterial color="#5a5f6b" /></mesh>
  </group>);
};
const Blister: React.FC<{p: V3; burst: boolean; r: number}> = ({p, burst, r}) => (
  <mesh position={p} scale={burst ? [r * 1.5, r * 1.5, r * 0.3] : [r, r, r]}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color={burst ? '#c0392b' : '#f6b7a8'} /></mesh>);
const MAT_FIRE_SPARK = new THREE.MeshBasicMaterial({color: '#ffcf6a'});
export const SetBefore: React.FC<P> = ({f, st, cam}) => {
  const s = shotAt(f), nm = s.name, row = SHOTS[nm];
  const cOld = useCard([['A STORY FROM', 190, '#4a301e'], ['LONG AGO', 300, '#4a301e'], ['when 25 paisa', 440, '#a8552e'], ['was real money', 520, '#a8552e']], 'old');
  const cM1 = useCard([['MONEY IS NOT', 230, '#4a301e'], ['THE NUMBER', 350, '#4a301e'], ['ON THE COIN', 480, '#a8552e']], 'm1');
  const cM2 = useCard([['HARD WORK', 250, '#4a301e'], ['SACRIFICE', 410, '#a8552e'], ['TIME', 570, '#4a301e']], 'm2', false);
  const cEnd = useCard([['BULL STOCKS', 300, '#4a301e'], ['Learn.', 470, '#a8552e'], ['Invest.', 590, '#a8552e'], ['Grow.', 710, '#a8552e']], 'end', false);
  const card = row?.card === 'old' ? cOld : row?.card === 'moral1' ? cM1 : row?.card === 'moral2' ? cM2 : row?.card === 'end' ? cEnd : null;
  // coin
  let coin: React.ReactNode = null;
  for (const g of SEGS) {
    if (f < g.a || f >= g.b) continue;
    if (g.k === 'hold') { if (hammering(st, g.who)) continue; const p = hand(st, g.who, f, cam); if (p) coin = <Coin p={p} spin={0.2} />; }
    else if (g.k === 'fly') { const p0 = hand(st, g.who, f, cam), p1 = hand(st, g.to!, f, cam); if (p0 && p1) { const t = (f - g.a) / (g.b - g.a), e = t; coin = <Coin p={[p0[0] + (p1[0] - p0[0]) * e, p0[1] + (p1[1] - p0[1]) * e + 0.03 * Math.sin(Math.PI * t), p0[2] + (p1[2] - p0[2]) * e]} spin={0.2} />; } }
    else { const h0 = hand(stage(g.a), g.who, g.a, cam); if (h0) { const t = (f - g.a) / (g.b - g.a), e = t * t * 0.7 + t * 0.3, fx = FIRE[0] + PZ2.hearth;
      coin = <Coin p={[h0[0] + (fx - h0[0]) * e, h0[1] + (FIRE[1] + 0.25 - h0[1]) * e + 0.14 * Math.sin(Math.PI * Math.min(1, t * 1.6)) * (1 - t), h0[2] + (FIRE[2] - h0[2]) * e]} spin={t * 9} lit={t > 0.7 ? 1 : 0} s={1 - 0.3 * cl((t - 0.8) * 5)} />; } }
  }
  // hammers + sparks (workshop)
  const hammers: React.ReactNode[] = [], sparks: React.ReactNode[] = [];
  if (row && row.zone === PZ2.forge) for (const who of ['son', 'rancher']) if (hammering(st, who)) {
    const p = hand(st, who, f, cam), pe = st.people.find((q: PersonP) => q.who === who);
    if (p && pe) { const sh = charPts(pe, f, cam).shoulders; hammers.push(<Hammer key={who} p={p} sh={[sh.x, sh.y, sh.z]} />); }
    const since = ((((f * 0.42 + phaseOf(st, who)) % (2 * Math.PI)) - 4.71 + 4 * Math.PI) % (2 * Math.PI)) / 0.42;
    if (since < 7) for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.4, u = since / 7; sparks.push(<mesh key={who + i} material={MAT_FIRE_SPARK} position={[PZ2.forge + 0.0 + Math.cos(a) * 0.5 * u, 1.2 + 0.5 * u * (1 - u) * 3 + Math.sin(a) * 0.1, 6.95 + Math.sin(a) * 0.3 * u]} scale={0.03 * (1 - u * 0.5)}><sphereGeometry args={[1, 6, 5]} /></mesh>); }
  }
  // blisters on the son's hands
  const bl: React.ReactNode[] = [];
  if (f >= S(170.02) && f < S(202.0)) for (const side of ['handR', 'handL'] as const) { const p = hand(st, 'son', f, cam, side); if (p) [[-0.03, 0.03], [0.03, 0.0], [0.0, -0.04]].forEach(([dx, dy], i) => bl.push(<Blister key={side + i} p={[p[0] + dx, p[1] + dy, p[2] + 0.03]} burst={f >= S(171.04)} r={0.026} />)); }
  return (<group>
    <Ground />
    <Hearth x={PZ2.hearth} f={f} /><Hut x={PZ2.hut} /><Study x={PZ2.study} /><Yard x={PZ2.yard} /><Street x={PZ2.street} /><Forge x={PZ2.forge} f={f} />
    {coin}{hammers}{sparks}{bl}
    {card && <mesh position={CARD_P} scale={[CARD_W, CARD_W * 1.25, 1]} material={card}><planeGeometry args={[1, 1]} /></mesh>}
  </group>);
};
export const SetAfter: React.FC<P> = () => null;
