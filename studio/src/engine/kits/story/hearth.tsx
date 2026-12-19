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
export const FIRE: V3 = [1.7, 0.75, 6.3];
/** flickering flame: three tongues + sparks, driven by the frame number f */
const Fire: React.FC<{f: number}> = ({f}) => {
  const fl = (a: number, b: number) => 0.5 + 0.5 * Math.sin(f * a + b);
  const tongues: [number, number, number, number, string][] = [[0, 0, 0.34, 0.8, '#ff6a14'], [-0.14, 0.03, 0.24, 0.62, '#ff9a24'], [0.14, -0.02, 0.22, 0.56, '#ff9a24'], [0.0, 0.02, 0.17, 0.5, '#ffe27a']];
  return (<group position={FIRE}>
    {tongues.map(([x, z, r, h, c], i) => {
      const k = 0.82 + 0.3 * fl(0.55 + i * 0.13, i * 1.7), w = 0.9 + 0.2 * fl(0.8 + i * 0.1, i * 2.3);
      return <mesh key={i} geometry={cone} material={gm(c)} position={[x + 0.02 * Math.sin(f * 0.4 + i), h * k * 0.5, z]} scale={[r * w, h * k, r * w]} rotation={[0, 0, 0.1 * Math.sin(f * 0.3 + i)]} />;
    })}
    {[0, 1, 2, 3, 4, 5].map((i) => { const ph = ((f * 0.02 + i * 0.37) % 1), x = 0.25 * Math.sin(i * 2.1 + f * 0.05);
      return <mesh key={'s' + i} geometry={sph} material={gm('#ffd070', 1 - ph)} position={[x, 0.3 + ph * 1.1, 0.05 * i - 0.1]} scale={0.022 * (1 - ph * 0.6)} />; })}
    <pointLight position={[0, 0.5, 0.5]} intensity={9 + 4 * fl(0.7, 0.3)} distance={7} decay={1.5} color="#ff8a30" />
  </group>);
};
/** the 25 paisa coin: chunky so it reads in close-ups */
export const Coin: React.FC<{p: V3; spin?: number; s?: number; lit?: number}> = ({p, spin = 0, s = 1, lit = 0}) => (
  <group position={p} rotation={[Math.PI / 2 - 0.35, spin, 0.2]} scale={s}>
    <mesh geometry={cyl} material={lit > 0 ? gm('#ffd9a0') : tm('#d4d8de')} scale={[0.075, 0.012, 0.075]} />
    <mesh geometry={cyl} material={tm('#9aa1ab')} scale={[0.057, 0.0135, 0.057]} />
  </group>
);
const Pot: React.FC<{p: V3; r: number; h: number; c: string}> = ({p, r, h, c}) => (<group position={p}>
  <mesh geometry={cyl} material={tm(c)} position={[0, h / 2, 0]} scale={[r, h, r]} castShadow /><mesh geometry={sph} material={tm(c)} position={[0, h, 0]} scale={[r * 0.8, r * 0.35, r * 0.8]} />
</group>);

export const Hearth: React.FC<{x: number; f: number; fire?: boolean}> = ({x, f, fire = true}) => (<group position={[x, 0, 0]}>
  {/* mud floor, clay walls, wooden beam */}
  <B p={[0, -0.1, 9]} s={[16, 0.2, 14]} c="#6b4a32" />
  <B p={[0, 1.9, 5.5]} s={[9, 3.8, 0.2]} c="#b78a62" /><B p={[0, 0.5, 5.62]} s={[9, 1.0, 0.06]} c="#8f6644" />
  <B p={[-4.4, 1.6, 7]} s={[0.2, 3.2, 3]} c="#a67a54" /><B p={[4.4, 1.6, 7]} s={[0.2, 3.2, 3]} c="#a67a54" />
  <B p={[0, 3.55, 5.9]} s={[9, 0.22, 0.4]} c="#4a301e" /><B p={[0, 0.1, 5.64]} s={[9, 0.16, 0.06]} c="#5a3a24" />
  {/* small window with warm night sky */}
  <B p={[-2.5, 2.3, 5.63]} s={[1.0, 1.0, 0.06]} c="#20284a" /><B p={[-2.5, 2.3, 5.68]} s={[0.07, 1.0, 0.04]} c="#4a301e" /><B p={[-2.5, 2.3, 5.68]} s={[1.0, 0.07, 0.04]} c="#4a301e" />
  {/* hearth: stone base, dark mouth, logs */}
  <B p={[1.7, 0.4, 6.1]} s={[1.9, 0.8, 1.0]} c="#85715f" /><B p={[1.7, 0.45, 6.62]} s={[1.5, 0.6, 0.04]} c="#1c120e" />
  <B p={[1.7, 1.2, 5.9]} s={[1.7, 0.8, 0.6]} c="#7a6655" /><B p={[1.7, 1.75, 5.85]} s={[0.7, 0.5, 0.5]} c="#6c5949" />
  <mesh geometry={cyl} material={tm('#4a301e')} position={[1.55, 0.83, 6.3]} scale={[0.07, 0.6, 0.07]} rotation={[0, 0, 1.3]} />
  <mesh geometry={cyl} material={tm('#3a2616')} position={[1.85, 0.83, 6.3]} scale={[0.07, 0.6, 0.07]} rotation={[0, 0, -1.3]} />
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
