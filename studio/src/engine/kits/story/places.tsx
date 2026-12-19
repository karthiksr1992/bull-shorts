// More places for the "25 paisa" story: poor hut, night study, work yard with the new house. Original low-poly art.
import React from 'react';
import * as THREE from 'three';
import {B} from '../garage/scenes';
import {Fire} from './hearth';

type V3 = [number, number, number];
const cyl = new THREE.CylinderGeometry(1, 1, 1, 20), sph = new THREE.SphereGeometry(1, 12, 10), cone = new THREE.ConeGeometry(1, 1, 4);
const toon = new Map<string, THREE.MeshToonMaterial>();
const tm = (c: string) => { let x = toon.get(c); if (!x) { x = new THREE.MeshToonMaterial({color: c}); toon.set(c, x); } return x; };
const glow = new Map<string, THREE.MeshBasicMaterial>();
const gm = (c: string, o = 1) => { const k = c + o; let x = glow.get(k); if (!x) { x = new THREE.MeshBasicMaterial({color: c, transparent: o < 1, opacity: o, depthWrite: o >= 1}); glow.set(k, x); } return x; };
export const PZ2 = {hearth: 0, hut: -40, study: 40, yard: 80, street: 120, forge: 160};
const Cy: React.FC<{p: V3; r: number; h: number; c: string; rot?: V3}> = ({p, r, h, c, rot}) => <mesh geometry={cyl} material={tm(c)} position={p} scale={[r, h, r]} rotation={rot ?? [0, 0, 0]} castShadow receiveShadow />;
const Lamp: React.FC<{p: V3}> = ({p}) => (<group position={p}>
  <mesh geometry={sph} material={gm('#ffd27a')} position={[0, 0.05, 0]} scale={[0.06, 0.09, 0.06]} /><mesh geometry={sph} material={gm('#ffb44a', 0.25)} position={[0, 0.05, 0]} scale={0.26} />
  <pointLight position={[0, 0.3, 0.3]} intensity={4} distance={5} decay={1.6} color="#ffb860" />
</group>);

/** the world outside the rooms: a wide sandy ground so camera whips never show empty sky */
export const Ground: React.FC = () => <B p={[0, -0.16, 12]} s={[500, 0.2, 80]} c="#b99a6a" />;

/** 1. poor hut: low thatch roof, bare mud floor, a lamp, an almost empty pot */
export const Hut: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <B p={[0, -0.08, 9]} s={[11, 0.16, 8]} c="#7d5c3f" />
  <B p={[0, 1.9, 5.5]} s={[8, 3.8, 0.2]} c="#a98a64" /><B p={[0, 0.4, 5.62]} s={[8, 0.8, 0.06]} c="#8a6b48" />
  <B p={[-3.9, 1.9, 7.5]} s={[0.2, 3.8, 4.2]} c="#98795a" /><B p={[3.9, 1.9, 7.5]} s={[0.2, 3.8, 4.2]} c="#98795a" />
  <B p={[0, 3.85, 7.5]} s={[8.4, 0.25, 4.6]} c="#8a7040" /><B p={[0, 3.6, 5.9]} s={[8, 0.16, 0.35]} c="#5a4630" />
  <B p={[-1.8, 2.2, 5.63]} s={[0.9, 0.9, 0.06]} c="#5a6aa0" /><B p={[-1.8, 2.2, 5.68]} s={[0.06, 0.9, 0.04]} c="#4a301e" />
  <Lamp p={[2.0, 0.55, 6.1]} /><B p={[2.0, 0.25, 6.1]} s={[0.5, 0.5, 0.4]} c="#7a4a28" />
  <Cy p={[-3.0, 0.3, 6.3]} r={0.32} h={0.6} c="#9a5a34" /><Cy p={[-2.4, 0.2, 6.7]} r={0.22} h={0.4} c="#b07040" />
  <Cot p={[0.4, 0, 7.0]} w={3.6} />
  <B p={[3.2, 0.2, 6.4]} s={[0.8, 0.4, 0.6]} c="#c9b078" />
</group>);

/** 2. night study: desk, books, lamp, moon window, shelf */
export const Study: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <B p={[0, -0.08, 9]} s={[16, 0.16, 10]} c="#6a4a30" />
  <B p={[0, 3.0, 5.5]} s={[18, 6, 0.2]} c="#4a5578" /><B p={[0, 0.5, 5.62]} s={[18, 1.0, 0.06]} c="#3a4260" />
  <B p={[-8.9, 3.0, 8.5]} s={[0.2, 6, 6]} c="#424c70" /><B p={[8.9, 3.0, 8.5]} s={[0.2, 6, 6]} c="#424c70" /><B p={[0, 6.0, 8.5]} s={[18, 0.3, 6.5]} c="#2a3150" />
  <B p={[-3.0, 2.6, 5.63]} s={[1.3, 1.5, 0.06]} c="#10162e" /><mesh geometry={sph} material={gm('#fff4c8')} position={[-3.0, 2.9, 5.68]} scale={0.22} />
  <B p={[0.2, 0.7, 6.4]} s={[2.4, 0.1, 1.1]} c="#7a4a28" /><B p={[-0.9, 0.35, 6.4]} s={[0.1, 0.7, 0.9]} c="#5c3a20" /><B p={[1.3, 0.35, 6.4]} s={[0.1, 0.7, 0.9]} c="#5c3a20" />
  <B p={[-0.3, 0.82, 6.4]} s={[0.55, 0.12, 0.4]} c="#c8432a" /><B p={[-0.3, 0.94, 6.4]} s={[0.5, 0.12, 0.38]} c="#2f6f73" /><B p={[0.5, 0.78, 6.3]} s={[0.7, 0.05, 0.5]} c="#f4ead6" />
  <Lamp p={[1.0, 0.9, 6.5]} />
  <B p={[4.0, 2.0, 5.66]} s={[3.0, 0.08, 0.5]} c="#4a301e" /><B p={[4.0, 1.2, 5.66]} s={[3.0, 0.08, 0.5]} c="#4a301e" />
  {[3.0, 3.4, 3.8, 4.3, 4.7].map((px, i) => <B key={i} p={[px, 2.3, 5.7]} s={[0.3, 0.5, 0.3]} c={['#c8432a', '#2f6f73', '#f2b234', '#4f9d63', '#8f6aa8'][i]} />)}
  <B p={[-6.0, 0.3, 6.6]} s={[2.2, 0.5, 1.2]} c="#8a6a48" />
</group>);

/** 3. work yard: sacks and a hand cart on the left, the new house on the right */
export const Yard: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <B p={[0, -0.12, 9]} s={[24, 0.08, 14]} c="#c9ac78" />
  <B p={[4.3, 1.8, 5.8]} s={[5.4, 3.6, 2.2]} c="#f1e7cf" /><B p={[4.3, 3.9, 5.8]} s={[6.0, 0.5, 2.6]} c="#b2452e" /><B p={[4.3, 4.3, 5.8]} s={[4.6, 0.4, 2.0]} c="#9a3a26" />
  <B p={[4.3, 0.9, 6.95]} s={[1.0, 1.8, 0.08]} c="#6a4a2e" /><B p={[2.7, 1.9, 6.95]} s={[0.9, 0.9, 0.06]} c="#9fc4e6" /><B p={[5.9, 1.9, 6.95]} s={[0.9, 0.9, 0.06]} c="#9fc4e6" />
  <B p={[4.3, 0.1, 7.5]} s={[2.0, 0.2, 1.0]} c="#b8bcc4" />
  <B p={[-3.2, 0.3, 6.4]} s={[0.9, 0.6, 0.6]} c="#d8c08a" /><B p={[-2.3, 0.3, 6.5]} s={[0.9, 0.6, 0.6]} c="#c9b078" /><B p={[-2.8, 0.85, 6.4]} s={[0.9, 0.55, 0.6]} c="#d8c08a" />
  <B p={[-0.6, 0.55, 6.6]} s={[1.3, 0.1, 0.8]} c="#7a4a28" /><Cy p={[-0.6, 0.3, 7.05]} r={0.3} h={0.08} c="#3a2616" rot={[Math.PI / 2, 0, 0]} /><Cy p={[-0.6, 0.3, 6.15]} r={0.3} h={0.08} c="#3a2616" rot={[Math.PI / 2, 0, 0]} />
  <mesh geometry={cone} material={tm('#8a7040')} position={[-6.5, 1.1, 6.0]} scale={[2.2, 2.2, 2.2]} rotation={[0, Math.PI / 4, 0]} /><B p={[-6.5, 0.5, 6.0]} s={[2.0, 1.0, 2.0]} c="#98795a" />
</group>);

/** a solid rope cot: closed skirt on every side, so a person sitting behind it shows no legs */
export const Cot: React.FC<{p: V3; w?: number}> = ({p, w = 2.6}) => (<group position={p}>
  <B p={[0, 0.22, 0]} s={[w, 0.44, 1.2]} c="#6a4a2e" />
  <B p={[0, 0.47, 0]} s={[w - 0.1, 0.07, 1.1]} c="#c9a96a" />
  <B p={[0, 0.5, 0.05]} s={[w - 0.5, 0.03, 0.7]} c="#b9955a" />
  <B p={[0, 0.3, 0.62]} s={[w, 0.5, 0.05]} c="#5a3a20" />
  {[-1, 1].map((k) => <B key={k} p={[k * (w / 2 - 0.05), 0.3, 0]} s={[0.1, 0.62, 1.25]} c="#4a301e" />)}
</group>);

/** the lane where the friends hang out: shop fronts, a stall with an awning, a tree */
export const Street: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <B p={[0, -0.12, 10]} s={[30, 0.08, 16]} c="#cdb184" />
  <B p={[0, 2.6, 5.5]} s={[26, 5.2, 0.2]} c="#e6d2a8" /><B p={[0, 0.5, 5.62]} s={[26, 1.0, 0.06]} c="#c9a96a" />
  {[-9, -3.5, 3, 9].map((px, i) => (<group key={i}><B p={[px, 1.5, 5.64]} s={[2.4, 2.2, 0.06]} c={['#c8432a', '#2f6f73', '#d8a02a', '#8f6aa8'][i]} /><B p={[px, 2.8, 5.7]} s={[2.9, 0.25, 0.5]} c="#7a4a28" /></group>))}
  <B p={[-6.0, 0.55, 6.6]} s={[3.2, 1.1, 1.0]} c="#8a5a32" /><B p={[-6.0, 2.5, 6.2]} s={[3.6, 0.15, 1.8]} c="#c8432a" />
  <B p={[-7.5, 1.5, 6.1]} s={[0.1, 3.0, 0.1]} c="#4a301e" /><B p={[-4.5, 1.5, 6.1]} s={[0.1, 3.0, 0.1]} c="#4a301e" />
  <Cy p={[-6.5, 1.2, 6.6]} r={0.22} h={0.3} c="#a8552e" /><Cy p={[-5.6, 1.2, 6.6]} r={0.18} h={0.26} c="#c47a3a" />
  <Cy p={[7.5, 1.0, 6.2]} r={0.22} h={2.0} c="#6a4a2e" /><mesh geometry={sph} material={tm('#4f9d63')} position={[7.5, 2.6, 6.2]} scale={[1.5, 1.2, 1.5]} />
  <B p={[0.5, 0.3, 6.2]} s={[1.4, 0.6, 0.5]} c="#9a7a4a" />
</group>);

/** the workshop: stone forge with a live fire, anvil, bellows, tools on the wall, a chimney */
export const Forge: React.FC<{x: number; f: number}> = ({x, f}) => (<group position={[x, 0, 0]}>
  <B p={[0, -0.08, 9]} s={[20, 0.16, 10]} c="#6a5648" />
  <B p={[0, 3.0, 5.5]} s={[20, 6, 0.2]} c="#8a7260" /><B p={[0, 0.5, 5.62]} s={[20, 1.0, 0.06]} c="#6a5648" />
  <B p={[-9.9, 3.0, 8.5]} s={[0.2, 6, 6]} c="#7a6454" /><B p={[9.9, 3.0, 8.5]} s={[0.2, 6, 6]} c="#7a6454" /><B p={[0, 6.0, 8.5]} s={[20, 0.3, 6.5]} c="#4a3a30" />
  <B p={[-3.4, 1.0, 6.5]} s={[3.0, 2.0, 1.6]} c="#8d8a86" /><B p={[-3.4, 2.05, 6.5]} s={[2.6, 0.12, 1.3]} c="#3a3430" />
  <B p={[-3.4, 3.8, 5.9]} s={[1.6, 3.2, 0.6]} c="#7a7672" />
  <Fire f={f} p={[-3.4, 2.1, 6.5]} light={1.6} />
  <B p={[0, 0.45, 6.9]} s={[0.9, 0.9, 0.6]} c="#3a3a44" /><B p={[0, 1.0, 6.9]} s={[1.5, 0.22, 0.55]} c="#4a4a56" /><B p={[0.85, 1.0, 6.9]} s={[0.5, 0.12, 0.22]} c="#4a4a56" />
  <B p={[-6.2, 0.6, 6.4]} s={[1.0, 0.9, 0.7]} c="#9a6a3a" /><B p={[-6.2, 1.2, 6.4]} s={[0.7, 0.4, 0.5]} c="#5a3a20" />
  <B p={[3.2, 2.6, 5.66]} s={[3.2, 0.1, 0.3]} c="#4a301e" />
  {[2.4, 2.9, 3.4, 3.9].map((px, i) => <B key={i} p={[px, 2.1, 5.7]} s={[0.1, 0.9, 0.08]} c={['#8a8f9a', '#9aa0aa', '#7a808c', '#8a8f9a'][i]} />)}
  <B p={[6.3, 0.5, 6.4]} s={[1.2, 1.0, 1.0]} c="#7a5a3a" /><Cy p={[7.8, 0.5, 6.2]} r={0.42} h={1.0} c="#6a4a2e" />
  <B p={[0, 2.2, 5.64]} s={[1.2, 1.4, 0.06]} c="#2a2230" /><mesh geometry={sph} material={gm('#ff9a3a', 0.35)} position={[0, 2.2, 5.7]} scale={[0.5, 0.6, 0.1]} />
</group>);
