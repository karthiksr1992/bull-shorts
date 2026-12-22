// New modern, city-life places for the Anil/Prakash Short (rented flat, office, bank, own home, city street, park). Original low-poly art.
import React from 'react';
import * as THREE from 'three';
import {B} from '../../engine/kits/garage/scenes';

type V3 = [number, number, number];
const cyl = new THREE.CylinderGeometry(1, 1, 1, 20), sph = new THREE.SphereGeometry(1, 12, 10), cone = new THREE.ConeGeometry(1, 1, 8);
const toon = new Map<string, THREE.MeshToonMaterial>();
const tm = (c: string) => { let x = toon.get(c); if (!x) { x = new THREE.MeshToonMaterial({color: c}); toon.set(c, x); } return x; };
const glow = new Map<string, THREE.MeshBasicMaterial>();
const gm = (c: string) => { let x = glow.get(c); if (!x) { x = new THREE.MeshBasicMaterial({color: c}); glow.set(c, x); } return x; };
export const PZ9 = {rent: -40, home: 0, office: 40, bank: 80, city: 120, park: 160};

const Cy: React.FC<{p: V3; r: number; h: number; c: string}> = ({p, r, h, c}) => <mesh geometry={cyl} material={tm(c)} position={[p[0], p[1] + h / 2, p[2]]} scale={[r, h, r]} castShadow />;
const Win: React.FC<{p: V3; w?: number; h?: number; sky?: string}> = ({p, w = 1.6, h = 1.5, sky = '#9fd4f5'}) => (<group position={p}>
  <B p={[0, 0, 0]} s={[w + 0.2, h + 0.2, 0.06]} c="#f4f4f2" /><B p={[0, 0, 0.04]} s={[w, h, 0.04]} c={sky} />
  <B p={[0, 0, 0.08]} s={[0.05, h, 0.03]} c="#f4f4f2" /><B p={[0, 0, 0.08]} s={[w, 0.05, 0.03]} c="#f4f4f2" />
</group>);
const Tree: React.FC<{p: V3; s?: number; c?: string}> = ({p, s = 1, c = '#4f9d63'}) => (<group position={p} scale={s}>
  <Cy p={[0, 0, 0]} r={0.16} h={1.4} c="#6a4a2e" /><mesh geometry={sph} material={tm(c)} position={[0, 2.0, 0]} scale={[1.0, 0.95, 1.0]} />
  <mesh geometry={sph} material={tm('#5bb06f')} position={[0.35, 2.5, 0.1]} scale={[0.6, 0.6, 0.6]} />
</group>);
const Plant: React.FC<{p: V3}> = ({p}) => (<group position={p}><Cy p={[0, 0, 0]} r={0.22} h={0.4} c="#c8663a" />
  <mesh geometry={sph} material={tm('#3f8f4f')} position={[0, 0.75, 0]} scale={[0.34, 0.4, 0.34]} /></group>);
const Sofa: React.FC<{p: V3; c: string; w?: number}> = ({p, c, w = 2.8}) => (<group position={p}>
  <B p={[0, 0.3, 0]} s={[w, 0.6, 1.0]} c={c} /><B p={[0, 0.75, -0.4]} s={[w, 0.7, 0.25]} c={c} />
  <B p={[-w / 2 + 0.12, 0.55, 0]} s={[0.25, 0.5, 1.0]} c={c} /><B p={[w / 2 - 0.12, 0.55, 0]} s={[0.25, 0.5, 1.0]} c={c} />
</group>);
const Bldg: React.FC<{p: V3; w: number; h: number; c: string}> = ({p, w, h, c}) => (<group position={p}>
  <B p={[0, h / 2, 0]} s={[w, h, 1.2]} c={c} />
  {Array.from({length: Math.floor(h / 1.3)}).flatMap((_, r) => Array.from({length: Math.max(1, Math.floor(w / 1.1))}).map((__, k, a) => (
    <B key={r + '-' + k} p={[(k - (a.length - 1) / 2) * 1.0, 0.9 + r * 1.3, 0.62]} s={[0.55, 0.65, 0.04]} c={(r + k) % 3 === 0 ? '#ffe9a8' : '#bfe0f5'} />)))}
</group>);
const Room: React.FC<{wall: string; trim: string; floor: string; w?: number}> = ({wall, trim, floor, w = 22}) => (<group>
  <B p={[0, -0.1, 11]} s={[w + 8, 0.2, 14]} c={floor} />
  <B p={[0, 3.2, 5.5]} s={[w, 6.4, 0.2]} c={wall} /><B p={[0, 0.25, 5.62]} s={[w, 0.5, 0.06]} c={trim} />
  <B p={[-w / 2, 3.0, 10.8]} s={[0.2, 6, 11]} c={wall} /><B p={[w / 2, 3.0, 10.8]} s={[0.2, 6, 11]} c={wall} />
  <B p={[0, 6.4, 11]} s={[w, 0.3, 12]} c="#f2f2ee" />
</group>);

/** Anil's rented flat: cool grey-blue, bare walls, a plain sofa, boxes, a wall calendar, city window */
export const RentFlat: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <Room wall="#aebbd0" trim="#8896ae" floor="#9a8a70" />
  <Win p={[-3.2, 2.7, 5.66]} w={1.8} /><Win p={[3.4, 2.7, 5.66]} w={1.4} sky="#a9c9e8" />
  <Sofa p={[-5.2, 0, 6.5]} c="#7d8aa6" />
  <B p={[0.0, 0.45, 5.9]} s={[2.0, 0.9, 0.5]} c="#6a5a48" /><B p={[0.0, 1.35, 5.95]} s={[1.5, 0.85, 0.08]} c="#1b1e26" /><B p={[0.0, 1.35, 5.99]} s={[1.4, 0.75, 0.02]} c="#3a4a6a" />
  <B p={[5.6, 0.3, 6.2]} s={[0.9, 0.6, 0.7]} c="#c9a878" /><B p={[5.6, 0.9, 6.2]} s={[0.8, 0.5, 0.65]} c="#d6b88a" /><B p={[6.5, 0.25, 6.4]} s={[0.8, 0.5, 0.6]} c="#c0a070" />
  <B p={[7.9, 3.0, 5.64]} s={[1.0, 1.3, 0.05]} c="#f7f7f2" /><B p={[7.9, 3.5, 5.67]} s={[1.0, 0.3, 0.03]} c="#c0392b" />
  <B p={[7.9, 2.75, 5.67]} s={[0.75, 0.6, 0.02]} c="#dde3ea" /><mesh geometry={sph} material={gm('#d03030')} position={[7.95, 2.8, 5.7]} scale={[0.2, 0.2, 0.02]} />
  <B p={[-8.5, 0.5, 6.0]} s={[0.1, 1.0, 0.1]} c="#555" /><B p={[-8.5, 1.1, 6.0]} s={[0.5, 0.3, 0.5]} c="#e8d9a0" />
</group>);

/** Prakash's own home: warm, bright, family photos, plants, sofa, nameplate door, keys hook */
export const OwnHome: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <Room wall="#f6ead4" trim="#d9b98a" floor="#b98652" />
  <B p={[-4.3, 3.0, 5.62]} s={[7.5, 5.2, 0.05]} c="#8fcf9a" />
  <Win p={[-6.5, 2.7, 5.7]} w={1.8} h={1.7} sky="#8fd0ff" /><mesh geometry={sph} material={gm('#ffe27a')} position={[-6.2, 3.1, 5.78]} scale={[0.25, 0.25, 0.02]} />
  <Sofa p={[-3.2, 0, 6.6]} c="#d98a4a" w={3.2} /><Plant p={[-8.2, 0, 6.2]} /><Plant p={[2.4, 0, 6.0]} />
  {[[-3.9, 3.6], [-3.1, 3.3], [-2.3, 3.6]].map(([px, py], i) => <group key={i}><B p={[px, py, 5.68]} s={[0.6, 0.75, 0.05]} c="#6a4a2e" /><B p={[px, py, 5.71]} s={[0.5, 0.65, 0.03]} c={['#f2c27a', '#9ad0f2', '#f2a6b8'][i]} /></group>)}
  <B p={[5.4, 1.6, 5.66]} s={[2.0, 3.2, 0.1]} c="#7a4a28" /><B p={[5.4, 2.6, 5.73]} s={[0.9, 0.3, 0.04]} c="#e8c050" />
  <B p={[4.1, 1.8, 5.68]} s={[0.5, 0.35, 0.06]} c="#e8c050" /><mesh geometry={sph} material={gm('#e0b020')} position={[4.1, 1.55, 5.74]} scale={[0.06, 0.06, 0.03]} />
  <B p={[8.2, 0.9, 6.0]} s={[1.6, 0.12, 0.7]} c="#7a4a28" /><B p={[8.2, 0.45, 6.0]} s={[0.1, 0.9, 0.6]} c="#5c3a20" />
</group>);

/** the office: desks, monitors, chairs, window skyline, water cooler, wall clock */
export const Office: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <Room wall="#e4e8ee" trim="#b8c0cc" floor="#767f90" />
  <Win p={[-1.0, 3.0, 5.66]} w={5.5} h={2.4} sky="#a9dcf7" />
  <Bldg p={[-2.6, 0.9, 5.72]} w={1.4} h={1.6} c="#7e8fa8" />
  {[-6.5, 5.0].map((dx, i) => (<group key={i} position={[dx, 0, 6.3]}>
    <B p={[0, 0.75, 0]} s={[2.6, 0.1, 1.2]} c="#9a7048" /><B p={[-1.1, 0.37, 0]} s={[0.1, 0.75, 1.1]} c="#6e4e30" /><B p={[1.1, 0.37, 0]} s={[0.1, 0.75, 1.1]} c="#6e4e30" />
    <B p={[0, 1.2, -0.2]} s={[1.0, 0.65, 0.06]} c="#1c2028" /><B p={[0, 1.2, -0.16]} s={[0.9, 0.55, 0.02]} c="#4a8fe0" /><B p={[0, 0.9, -0.2]} s={[0.15, 0.2, 0.1]} c="#333" />
    <B p={[0, 0.45, 1.0]} s={[0.7, 0.1, 0.7]} c="#2a3550" /><B p={[0, 0.85, 1.3]} s={[0.7, 0.8, 0.1]} c="#2a3550" />
  </group>))}
  <Cy p={[8.2, 0, 6.0]} r={0.3} h={1.1} c="#dfe7ee" /><Cy p={[8.2, 1.1, 6.0]} r={0.26} h={0.45} c="#7fc4ee" />
  <mesh geometry={cyl} material={tm('#ffffff')} position={[-8.6, 4.2, 5.66]} rotation={[Math.PI / 2, 0, 0]} scale={[0.45, 0.06, 0.45]} />
  <B p={[-8.6, 4.2, 5.7]} s={[0.04, 0.3, 0.02]} c="#222" /><B p={[-8.5, 4.15, 5.7]} s={[0.22, 0.04, 0.02]} c="#222" />
  <B p={[0, 0.015, 7.5]} s={[3.0, 0.03, 2.0]} c="#6f7a8c" />
</group>);

/** the bank: marble floor, teal wall, counter with glass, big house sign, file stacks, plant */
export const Bank: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <Room wall="#cfe8e4" trim="#4b9a95" floor="#b9b3a4" />
  <B p={[0, 0.55, 6.0]} s={[8.0, 1.1, 0.8]} c="#7a5a3a" /><B p={[0, 1.15, 6.0]} s={[8.2, 0.1, 0.9]} c="#a98558" /><B p={[0, 2.2, 5.95]} s={[7.6, 1.8, 0.05]} c="#9fd0e6" />
  <B p={[0, 3.7, 5.68]} s={[3.6, 0.9, 0.06]} c="#2d6f9e" />
  <mesh geometry={cone} material={tm('#e6c04a')} position={[0, 4.9, 5.7]} scale={[1.2, 0.8, 0.3]} rotation={[0, Math.PI / 4, 0]} /><B p={[0, 4.4, 5.7]} s={[1.3, 0.6, 0.1]} c="#f4f0e4" />
  <B p={[-6.3, 0.9, 6.3]} s={[1.0, 0.1, 0.8]} c="#9a7048" /><B p={[-6.3, 0.4, 6.3]} s={[0.1, 0.8, 0.7]} c="#6e4e30" />
  <B p={[-6.3, 1.1, 6.3]} s={[0.7, 0.2, 0.5]} c="#f4f0e4" /><B p={[-6.3, 1.3, 6.3]} s={[0.6, 0.2, 0.45]} c="#e8d9a0" />
  <Plant p={[7.4, 0, 6.2]} /><Plant p={[-8.2, 0, 6.2]} />
  <B p={[3.0, 1.0, 5.9]} s={[0.3, 0.3, 0.2]} c="#2d6f9e" />
</group>);

/** the city street: tower blocks behind, a mall front with big window, a car, trees, pavement */
export const City: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <B p={[0, -0.1, 11]} s={[60, 0.2, 14]} c="#555a63" /><B p={[0, 0.0, 6.4]} s={[60, 0.3, 2.0]} c="#a39d90" />
  <B p={[0, 9, 4.0]} s={[70, 24, 0.2]} c="#7fbfe6" />
  <Bldg p={[-9, 0, 4.9]} w={4} h={9} c="#d4a27a" /><Bldg p={[-4, 0, 4.9]} w={3.2} h={7} c="#8fa8c8" /><Bldg p={[8.5, 0, 4.9]} w={4.4} h={10} c="#c88a8a" />
  <B p={[0.0, 2.6, 5.55]} s={[16, 5.2, 0.2]} c="#c9b48c" /><B p={[0.0, 1.5, 5.7]} s={[13, 2.4, 0.06]} c="#5da3d1" /><B p={[0.0, 4.2, 5.75]} s={[13.4, 0.8, 0.1]} c="#d8472e" />
  <B p={[0.0, 4.2, 5.82]} s={[5.0, 0.35, 0.04]} c="#ffe08a" />
  <Tree p={[-7.0, 0, 6.5]} s={0.9} /><Tree p={[6.8, 0, 6.6]} s={0.8} c="#3f8f4f" />
  <group position={[-3.0, 0, 7.8]}><B p={[0, 0.45, 0]} s={[2.4, 0.5, 1.0]} c="#c0392b" /><B p={[0.2, 0.95, 0]} s={[1.3, 0.5, 0.9]} c="#e8eef5" />
    {[-0.8, 0.8].map((wx) => <mesh key={wx} geometry={cyl} material={tm('#222')} position={[wx, 0.22, 0.52]} rotation={[Math.PI / 2, 0, 0]} scale={[0.25, 0.1, 0.25]} />)}</group>
</group>);

/** the park at evening: grass, trees, a bench, a lamp, a warm sky wall */
export const Park: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <B p={[0, -0.1, 11]} s={[60, 0.2, 14]} c="#7fbf6a" /><B p={[0, 0.0, 8.8]} s={[60, 0.04, 2.2]} c="#d8c9a0" />
  <B p={[0, 9, 4.0]} s={[70, 24, 0.2]} c="#f7c28a" /><B p={[0, 3.2, 4.2]} s={[70, 6.4, 0.2]} c="#e89a7a" />
  <Bldg p={[-8, 0, 4.8]} w={3} h={5} c="#b9a8c8" /><Bldg p={[9, 0, 4.8]} w={3.4} h={6} c="#b8b0a0" />
  <mesh geometry={sph} material={gm('#fff0b0')} position={[3.0, 5.5, 4.3]} scale={[0.9, 0.9, 0.05]} />
  <Tree p={[-4.5, 0, 6.2]} s={1.2} /><Tree p={[7.0, 0, 6.0]} s={1.1} c="#3f8f4f" /><Tree p={[-9.0, 0, 6.4]} s={1.0} />
  <group position={[0.4, 0, 6.6]}><B p={[0, 0.5, 0]} s={[2.6, 0.1, 0.7]} c="#7a4a28" /><B p={[0, 0.85, -0.3]} s={[2.6, 0.5, 0.08]} c="#7a4a28" />
    <B p={[-1.1, 0.25, 0]} s={[0.1, 0.5, 0.6]} c="#2a2a2a" /><B p={[1.1, 0.25, 0]} s={[0.1, 0.5, 0.6]} c="#2a2a2a" /></group>
  <Cy p={[-2.2, 0, 6.2]} r={0.06} h={2.8} c="#2a2a2a" /><mesh geometry={sph} material={gm('#ffe9a0')} position={[-2.2, 2.9, 6.2]} scale={0.2} />
</group>);
