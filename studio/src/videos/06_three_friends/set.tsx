import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Office, RahulRoom, BankRoom, SipRoom, ValueTower, Card} from '../../engine/kits/finance/scenes';
import {shotAt, type Stage} from './stage';
import {SHOTS, TOWERS, TOWER_X, cardPos} from './cards';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'voice06.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const cl = (x: number) => Math.min(1, Math.max(0, x));
export const SetBefore: React.FC<P> = ({f}) => {
  const s = shotAt(f), cp = cardPos(s.name), row = SHOTS[s.name], tw = TOWERS[s.name];
  const k = s.name === 'grows' ? cl((s.lf - 20) / (s.len * 0.7)) : s.name === 'sip' ? cl((s.lf - 90) / 20) : s.name === 'same' ? cl((s.lf - 10) / 50) : 1;
  const grow = cl((s.lf - 8) / Math.max(30, s.len * 0.55));
  return (<group>
    <Office /><RahulRoom /><BankRoom /><SipRoom />
    {cp && row?.card && <Card kind={row.card} p={cp.p} w={cp.w} k={k} />}
    {tw && <ValueTower x={TOWER_X(tw[0])} inv={tw[1]} val={tw[2]} grow={grow} />}
  </group>);
};
export const SetAfter: React.FC<P> = () => null;
