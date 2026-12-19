// Old-era village house for the "25 paisa" story: clay walls, mud floor, a stone hearth with a live fire, an oil lamp, a held coin. Original low-poly art.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {B} from '../garage/scenes';

type V3 = [number, number, number];
const cone = new THREE.ConeGeometry(1, 1, 10), cyl = new THREE.CylinderGeometry(1, 1, 1, 24), sph = new THREE.SphereGeometry(1, 12, 10);
const glow = new Map<string, THREE.MeshBasicMaterial>();
const gm = (c: string, o = 1) => { const k = c + o; let x = glow.get(k); if (!x) { x = new THREE.MeshBasicMaterial({color: c, transparent: o < 1, opacity: o, depthWrite: o >= 1}); glow.set(k, x); } return x; };
const toon = new Map<string, THREE.MeshToonMaterial>();
const tm = (c: string) => { let x = toon.get(c); if (!x) { x = new THREE.MeshToonMaterial({color: c}); toon.set(c, x); } return x; };

/** where the fire is (world, relative to the hearth zone x) */
export const FIRE: V3 = [1.5, 0.6, 6.3];
/** flickering flame: three tongues + sparks, driven by the frame number f */
const Fire: React.FC<{f: number}> = ({f}) => {
  const fl = (a: number, b: number) => 0.5 + 0.5 * Math.sin(f * a + b);
  // [x, z, radius, height, colour, lean]
  const tongues: [number, number, number, number, string, number][] = [
    [-0.22, 0.02, 0.2, 0.62, '#ff5a10', 0.18], [0.2, -0.02, 0.2, 0.7, '#ff5a10', -0.2], [0, 0.04, 0.27, 0.95, '#ff7a18', 0.04],
    [-0.1, 0.06, 0.16, 0.7, '#ffa42a', 0.1], [0.12, 0.05, 0.15, 0.6, '#ffa42a', -0.12], [0, 0.08, 0.11, 0.55, '#ffe27a', 0.02]];
  return (<group position={FIRE}>
    {tongues.map(([x, z, r, h, c, ln], i) => {
      const k = 0.8 + 0.32 * fl(0.55 + i * 0.13, i * 1.7), w = 0.9 + 0.2 * fl(0.8 + i * 0.1, i * 2.3);
      return <mesh key={i} geometry={cone} material={gm(c)} position={[x + 0.03 * Math.sin(f * 0.4 + i), h * k * 0.5, z]} scale={[r * w, h * k, r * w]} rotation={[0, 0, ln + 0.12 * Math.sin(f * 0.3 + i)]} />;
    })}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const ph = ((f * 0.02 + i * 0.37) % 1), x = 0.28 * Math.sin(i * 2.1 + f * 0.05);
      return <mesh key={'s' + i} geometry={sph} material={gm('#ffd070', 1 - ph)} position={[x, 0.4 + ph * 1.3, 0.05 * i - 0.1]} scale={0.022 * (1 - ph * 0.6)} />; })}
    <pointLight position={[0, 0.7, 0.7]} intensity={11 + 5 * fl(0.7, 0.3)} distance={8} decay={1.5} color="#ff8a30" />
  </group>);
};
/** the 25 paisa coin: chunky so it reads in close-ups */
export const Coin: React.FC<{p: V3; spin?: number; s?: number; lit?: number}> = ({p, spin = 0, s: s0 = 1, lit = 0}) => {
  const s = s0 * 1.6, face = lit > 0 ? '#ffd9a8' : '#dfe3e9', ring = lit > 0 ? '#e0a060' : '#9aa1ab';
  return (<group position={p} rotation={[0, 0.5 + spin, 0.15]} scale={s}>
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh geometry={cyl} material={gm('#241726')} scale={[0.088, 0.016, 0.088]} />
      <mesh geometry={cyl} material={gm(ring)} position={[0, 0.002, 0]} scale={[0.077, 0.0175, 0.077]} />
      <mesh geometry={cyl} material={gm(face)} position={[0, 0.004, 0]} scale={[0.062, 0.019, 0.062]} />
      <mesh geometry={cyl} material={gm(ring)} position={[0, 0.006, 0]} scale={[0.032, 0.02, 0.032]} />
    </group>
  </group>);
};
const Pot: React.FC<{p: V3; r: number; h: number; c: string}> = ({p, r, h, c}) => (<group position={p}>
  <mesh geometry={cyl} material={tm(c)} position={[0, h / 2, 0]} scale={[r, h, r]} castShadow /><mesh geometry={sph} material={tm(c)} position={[0, h, 0]} scale={[r * 0.8, r * 0.35, r * 0.8]} />
</group>);

export const Hearth: React.FC<{x: number; f: number; fire?: boolean}> = ({x, f, fire = true}) => (<group position={[x, 0, 0]}>
  {/* mud floor, wide clay room with a dark roof (horizontal frame) */}
  <B p={[0, -0.1, 14]} s={[70, 0.2, 40]} c="#5a3e2a" />
  <B p={[0, 3.2, 5.5]} s={[22, 6.4, 0.2]} c="#8a6446" /><B p={[0, 0.5, 5.62]} s={[22, 1.0, 0.06]} c="#6e4c34" />
  <B p={[-10.9, 3.0, 10.8]} s={[0.2, 6, 11]} c="#7d593d" /><B p={[10.9, 3.0, 10.8]} s={[0.2, 6, 11]} c="#7d593d" />
  <B p={[0, 6.4, 11]} s={[22, 0.3, 12]} c="#2e1d12" /><B p={[0, 3.55, 5.9]} s={[22, 0.22, 0.4]} c="#3a2616" />
  {[-8, -4, 0, 4, 8].map((x) => <B key={x} p={[x, 4.0, 5.9]} s={[0.22, 0.9, 0.4]} c="#3a2616" />)}
  {[-8, -4, 0, 4, 8].map((x) => <B key={'r' + x} p={[x, 6.1, 11]} s={[0.25, 0.3, 11.5]} c="#3a2616" />)}
  <B p={[0, 0.1, 5.64]} s={[22, 0.16, 0.06]} c="#4a301e" />
  {/* second window and a hanging lamp on the right */}
  <B p={[6.0, 2.3, 5.63]} s={[1.0, 1.0, 0.06]} c="#1c2442" /><B p={[6.0, 2.3, 5.68]} s={[0.07, 1.0, 0.04]} c="#3a2616" /><B p={[6.0, 2.3, 5.68]} s={[1.0, 0.07, 0.04]} c="#3a2616" />
  <B p={[4.0, 2.6, 5.66]} s={[0.12, 0.3, 0.08]} c="#5a3a24" /><mesh geometry={sph} material={gm('#ffd27a')} position={[4.0, 2.82, 5.7]} scale={[0.07, 0.1, 0.07]} />
  {/* rope cot on the left, shelf with pots on the right, grain sacks */}
  <B p={[-6.2, 0.42, 6.6]} s={[2.2, 0.08, 1.2]} c="#6a4a2e" /><B p={[-6.2, 0.46, 6.6]} s={[2.0, 0.04, 1.0]} c="#c9a96a" />
  {[[-7.2, 6.1], [-5.2, 6.1], [-7.2, 7.1], [-5.2, 7.1]].map(([x, z], i) => <B key={'l' + i} p={[x, 0.2, z]} s={[0.1, 0.4, 0.1]} c="#4a301e" />)}
  <B p={[7.0, 1.7, 5.68]} s={[2.6, 0.08, 0.5]} c="#4a301e" /><B p={[7.0, 1.0, 5.68]} s={[2.6, 0.08, 0.5]} c="#4a301e" />
  <Pot p={[6.2, 1.74, 5.7]} r={0.2} h={0.35} c="#a8552e" /><Pot p={[6.9, 1.74, 5.7]} r={0.16} h={0.3} c="#c47a3a" /><Pot p={[7.7, 1.74, 5.7]} r={0.2} h={0.35} c="#8f4a2a" />
  <Pot p={[6.4, 1.04, 5.7]} r={0.22} h={0.3} c="#8f4a2a" /><Pot p={[7.4, 1.04, 5.7]} r={0.18} h={0.3} c="#a8552e" />
  <B p={[4.6, 0.3, 6.2]} s={[0.8, 0.6, 0.6]} c="#c9b078" /><B p={[5.5, 0.28, 6.4]} s={[0.7, 0.56, 0.55]} c="#b89a60" />
  {/* small window, night sky */}
  <B p={[-2.5, 2.3, 5.63]} s={[1.0, 1.0, 0.06]} c="#1c2442" /><B p={[-2.5, 2.3, 5.68]} s={[0.07, 1.0, 0.04]} c="#3a2616" /><B p={[-2.5, 2.3, 5.68]} s={[1.0, 0.07, 0.04]} c="#3a2616" />
  {/* clay stove (chulha): stone ring, ash bed, two logs */}
  <mesh geometry={cyl} material={tm('#6b5a4c')} position={[1.5, 0.2, 6.3]} scale={[0.85, 0.4, 0.85]} castShadow />
  <mesh geometry={cyl} material={tm('#3a2a20')} position={[1.5, 0.41, 6.3]} scale={[0.62, 0.02, 0.62]} />
  <mesh geometry={cyl} material={tm('#4a301e')} position={[1.35, 0.5, 6.3]} scale={[0.07, 0.55, 0.07]} rotation={[0, 0, 1.2]} />
  <mesh geometry={cyl} material={tm('#3a2616')} position={[1.65, 0.5, 6.3]} scale={[0.07, 0.55, 0.07]} rotation={[0, 0, -1.2]} />
  <B p={[1.5, 0.9, 5.7]} s={[1.9, 1.8, 0.3]} c="#4e3f33" />
  {fire && <Fire f={f} />}
  {/* oil lamp on the wall, pots, a mat */}
  <B p={[-0.6, 2.6, 5.66]} s={[0.12, 0.3, 0.08]} c="#5a3a24" /><mesh geometry={sph} material={gm('#ffd27a')} position={[-0.6, 2.82, 5.7]} scale={[0.07, 0.1, 0.07]} />
  <mesh geometry={sph} material={gm('#ffb44a', 0.25)} position={[-0.6, 2.82, 5.7]} scale={0.28} />
  <Pot p={[-3.6, 0, 6.2]} r={0.32} h={0.55} c="#a8552e" /><Pot p={[-3.1, 0, 6.6]} r={0.24} h={0.4} c="#c47a3a" /><Pot p={[3.6, 0, 6.3]} r={0.28} h={0.5} c="#8f4a2a" />
  <mesh geometry={cyl} material={tm('#c9a96a')} position={[-0.9, 0.01, 7.4]} scale={[1.8, 0.02, 1.0]} />
</group>);

/** warm title card (canvas) used for the "old story" line */
export const useCard = (lines: [string, number, string][], key: string) => useMemo(() => {
  const c = document.createElement('canvas'); c.width = 768; c.height = 960; const g = c.getContext('2d')!;
  g.fillStyle = '#f0dcb0'; g.fillRect(0, 0, 768, 960); g.strokeStyle = '#4a301e'; g.lineWidth = 22; g.strokeRect(0, 0, 768, 960);
  g.strokeStyle = '#a8773a'; g.lineWidth = 6; g.strokeRect(46, 46, 676, 868);
  g.textAlign = 'center'; for (const [s, y, col] of lines) { g.fillStyle = col; g.font = `${col === '#4a301e' ? 92 : 64}px "Archivo Black", Impact, sans-serif`; g.fillText(s, 384, y, 640); }
  g.fillStyle = '#c9ccd2'; g.beginPath(); g.arc(384, 760, 88, 0, Math.PI * 2); g.fill(); g.lineWidth = 10; g.strokeStyle = '#6f7580'; g.stroke();
  g.beginPath(); g.arc(384, 760, 66, 0, Math.PI * 2); g.lineWidth = 5; g.stroke(); g.fillStyle = '#4a4f59'; g.font = '56px "Archivo Black", Impact, sans-serif'; g.fillText('25', 384, 780);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.MeshBasicMaterial({map: t, color: '#efe6d4'});
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [key]);
