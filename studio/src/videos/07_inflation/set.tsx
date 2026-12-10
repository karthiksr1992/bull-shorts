import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {ValueTower} from '../../engine/kits/finance/scenes';
import {World, Home, Street, Bank, Exchange, TimeRoom, Market, Night, Confetti, Pic, PZ} from '../../engine/kits/finance/places';
import {shotAt, type Stage, HOLD, prevOf} from './stage';
import {SHOTS, TOWER_X, cardPos} from './cards';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'voice07.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const cl = (x: number) => Math.min(1, Math.max(0, x));
export const SetBefore: React.FC<P> = ({f}) => {
  let s = shotAt(f);
  const pv = prevOf(s.name), nm = s.name;
  void HOLD; void pv;
  const cp = cardPos(nm), row = SHOTS[nm], tw = row.tower, t = s.lf / s.len;
  const shrink = 0.9 * cl(f / 130);
  const k = nm === 'prices' ? t : nm === 'pass' ? cl(t * 1.15) : nm === 'inflation' || nm === 'ask' ? 1 : nm === 'power' ? cl(t * 1.3) : 1;
  const exchK = nm === 'arjun' ? cl(s.lf / (s.len * 0.85)) : nm === 'arjres' || nm === 'tomorrow' || nm === 'end' ? 1 : 1;
  const timeT = nm === 'pass' ? t : nm === 'ask' ? 0.3 + t * 0.05 : 0.3;
  const tag = nm === 'prices' ? t : nm === 'cost' || nm === 'bigger' ? 1 : 0;
  const grow = cl((s.lf - 8) / Math.max(30, s.len * 0.55));
  const board = nm === 'slower' ? {kind: 'chart' as const, k: cl(s.lf / (s.len * 0.8))} : {kind: 'brand' as const, k: 1};
  const thiefOn = nm === 'inflation' || nm === 'thief';
  return (<group>
    <World /><Home shrink={shrink} /><Street board={board} /><Bank /><Exchange k={exchK} /><TimeRoom t={timeT} /><Market tag={tag} carts={nm === 'bigger'} /><Night f={thiefOn ? s.lf + 30 : 0} on={thiefOn} />
    {cp && row.card && <Pic kind={row.card} p={cp.p} w={cp.w} k={k} />}
    {tw && <ValueTower x={TOWER_X(row.zone)} inv={tw[0]} val={tw[1]} grow={grow} sc={nm === 'arjres' ? 1.5 : 2.6} />}
    {nm === 'arjres' && <Confetti f={s.lf} x={PZ.exch} />}
  </group>);
};
export const SetAfter: React.FC<P> = () => null;
