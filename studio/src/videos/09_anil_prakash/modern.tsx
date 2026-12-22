// Modern city-life places for the Anil/Prakash Short. Original low-poly art. Characters are about 1.3 m tall, so furniture is built to that scale.
import React, {useMemo} from 'react';
import * as THREE from 'three';


type V3 = [number, number, number];
const cyl = new THREE.CylinderGeometry(1, 1, 1, 20), sph = new THREE.SphereGeometry(1, 14, 10), cone = new THREE.ConeGeometry(1, 1, 8), tor = new THREE.TorusGeometry(1, 0.1, 8, 24);
const toon = new Map<string, THREE.MeshToonMaterial>();
const tm = (c: string) => { let x = toon.get(c); if (!x) { x = new THREE.MeshToonMaterial({color: c}); toon.set(c, x); } return x; };
const glow = new Map<string, THREE.MeshBasicMaterial>();
const gm = (c: string) => { let x = glow.get(c); if (!x) { x = new THREE.MeshBasicMaterial({color: c}); glow.set(c, x); } return x; };
export const PZ9 = {rent: -40, home: 0, office: 40, bank: 80, city: 120, park: 160, road: 200, lux: 240};

const bx = new THREE.BoxGeometry(1, 1, 1);
/** box without castShadow: the big walls and ceilings cast sweeping shadows that blinked on other places */
const B: React.FC<{p: V3; s: V3; c: string}> = ({p, s, c}) => <mesh geometry={bx} material={tm(c)} position={p} scale={s} receiveShadow />;
const Cy: React.FC<{p: V3; r: number; h: number; c: string}> = ({p, r, h, c}) => <mesh geometry={cyl} material={tm(c)} position={[p[0], p[1] + h / 2, p[2]]} scale={[r, h, r]} />;
const Ball: React.FC<{p: V3; s: V3; c: string}> = ({p, s, c}) => <mesh geometry={sph} material={tm(c)} position={p} scale={s} />;
/** a wall sign with text, drawn once on a canvas */
const signCache = new Map<string, THREE.MeshBasicMaterial>();
const signMat = (txt: string, bg: string, fg: string) => {
  const k = txt + bg + fg; let m = signCache.get(k); if (m) return m;
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 512, 128); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(6, 6, 500, 116);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '84px "Archivo Black", Impact, sans-serif'; g.fillText(txt, 256, 70, 470);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; m = new THREE.MeshBasicMaterial({map: t}); signCache.set(k, m); return m;
};
const Sign: React.FC<{p: V3; w: number; txt: string; bg?: string; fg?: string}> = ({p, w, txt, bg = '#1f5f8f', fg = '#ffffff'}) => {
  const m = useMemo(() => signMat(txt, bg, fg), [txt, bg, fg]);
  return <mesh position={p} material={m}><planeGeometry args={[w, w / 4]} /></mesh>;
};
const Win: React.FC<{p: V3; w?: number; h?: number; sky?: string; curtain?: string}> = ({p, w = 1.6, h = 1.3, sky = '#8fd0f5', curtain}) => (<group position={p}>
  <B p={[0, 0, 0]} s={[w + 0.16, h + 0.16, 0.06]} c="#f4f4f2" /><B p={[0, 0, 0.04]} s={[w, h, 0.04]} c={sky} />
  <B p={[0, 0, 0.08]} s={[0.04, h, 0.03]} c="#f4f4f2" /><B p={[0, 0, 0.08]} s={[w, 0.04, 0.03]} c="#f4f4f2" />
  <Ball p={[-w * 0.25, h * 0.22, 0.07]} s={[0.22, 0.09, 0.02]} c="#ffffff" />
  {curtain && <><B p={[-w / 2 - 0.1, 0, 0.11]} s={[0.28, h + 0.3, 0.06]} c={curtain} /><B p={[w / 2 + 0.1, 0, 0.11]} s={[0.28, h + 0.3, 0.06]} c={curtain} /></>}
</group>);
const Tree: React.FC<{p: V3; s?: number; c?: string}> = ({p, s = 1, c = '#4f9d63'}) => (<group position={p} scale={s}>
  <Cy p={[0, 0, 0]} r={0.12} h={1.0} c="#6a4a2e" /><Ball p={[0, 1.5, 0]} s={[0.8, 0.75, 0.8]} c={c} /><Ball p={[0.3, 1.9, 0.1]} s={[0.5, 0.5, 0.5]} c="#5bb06f" />
</group>);
const Plant: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (<group position={p} scale={s}><Cy p={[0, 0, 0]} r={0.16} h={0.3} c="#c8663a" />
  <Ball p={[0, 0.58, 0]} s={[0.26, 0.3, 0.26]} c="#3f8f4f" /><Ball p={[0.1, 0.78, 0]} s={[0.15, 0.18, 0.15]} c="#58b36a" /></group>);
const Sofa: React.FC<{p: V3; c: string; w?: number}> = ({p, c, w = 2.2}) => (<group position={p}>
  <B p={[0, 0.2, 0]} s={[w, 0.4, 0.8]} c={c} /><B p={[0, 0.55, -0.3]} s={[w, 0.5, 0.2]} c={c} />
  <B p={[-w / 2 + 0.1, 0.38, 0]} s={[0.2, 0.36, 0.8]} c={c} /><B p={[w / 2 - 0.1, 0.38, 0]} s={[0.2, 0.36, 0.8]} c={c} />
  <B p={[-w * 0.2, 0.45, 0.05]} s={[0.45, 0.14, 0.45]} c="#f2d27a" />
</group>);
const Lamp: React.FC<{p: V3; h?: number}> = ({p, h = 1.5}) => (<group position={p}><Cy p={[0, 0, 0]} r={0.025} h={h} c="#444" /><Cy p={[0, 0, 0]} r={0.14} h={0.03} c="#444" />
  <mesh geometry={cone} material={tm('#f6e3a8')} position={[0, h + 0.12, 0]} scale={[0.2, 0.26, 0.2]} /></group>);
const Bldg: React.FC<{p: V3; w: number; h: number; c: string}> = ({p, w, h, c}) => (<group position={p}>
  <B p={[0, h / 2, 0]} s={[w, h, 1.2]} c={c} />
  {Array.from({length: Math.floor(h / 1.2)}).flatMap((_, r) => Array.from({length: Math.max(1, Math.floor(w / 1.0))}).map((__, k, a) => (
    <B key={r + '-' + k} p={[(k - (a.length - 1) / 2) * 0.9, 0.8 + r * 1.2, 0.62]} s={[0.5, 0.6, 0.04]} c={(r * 3 + k) % 4 === 0 ? '#ffe9a8' : '#bfe0f5'} />)))}
</group>);
const Room: React.FC<{wall: string; trim: string; floor: string; w?: number}> = ({wall, trim, floor, w = 34}) => (<group>
  <B p={[0, -0.1, 11]} s={[w + 4, 0.2, 14]} c={floor} />
  <B p={[0, 2.2, 5.5]} s={[w, 4.4, 0.2]} c={wall} /><B p={[0, 0.12, 5.62]} s={[w, 0.24, 0.06]} c={trim} />
  <B p={[-w / 2, 2.2, 10.8]} s={[0.2, 4.4, 11]} c={wall} /><B p={[w / 2, 2.2, 10.8]} s={[0.2, 4.4, 11]} c={wall} />
  <B p={[0, 4.5, 11]} s={[w, 0.3, 12]} c="#f2f2ee" />
</group>);
const Door: React.FC<{p: V3; c?: string; plate?: string; open?: boolean}> = ({p, c = '#7a4a28', plate, open}) => (<group position={p}>
  <B p={[0, 0.95, 0]} s={[1.0, 1.9, 0.08]} c={open ? '#2a2420' : c} /><B p={[0, 1.0, 0.0]} s={[1.14, 2.04, 0.05]} c="#e9e2d2" />
  {!open && <B p={[0, 0.95, 0.06]} s={[0.92, 1.82, 0.04]} c={c} />}{!open && <Ball p={[0.36, 0.95, 0.1]} s={[0.05, 0.05, 0.03]} c="#e0b020" />}
  {plate && <Sign p={[0, 1.78, 0.1]} w={0.5} txt={plate} bg="#f4f0e4" fg="#3a2a1a" />}
</group>);
const Desk: React.FC<{p: V3; c?: string}> = ({p, c = '#9a7048'}) => (<group position={p}>
  <B p={[0, 0.55, 0]} s={[1.6, 0.07, 0.8]} c={c} /><B p={[-0.72, 0.27, 0]} s={[0.07, 0.54, 0.76]} c="#6e4e30" /><B p={[0.72, 0.27, 0]} s={[0.07, 0.54, 0.76]} c="#6e4e30" />
  <B p={[0, 0.9, -0.2]} s={[0.7, 0.45, 0.04]} c="#1c2028" /><B p={[0, 0.9, -0.17]} s={[0.62, 0.38, 0.02]} c="#4a8fe0" /><B p={[0, 0.68, -0.2]} s={[0.1, 0.14, 0.06]} c="#333" />
  <B p={[0.4, 0.6, 0.1]} s={[0.3, 0.02, 0.22]} c="#f4f0e4" />
</group>);

/** Anil's rented flat: three areas side by side - kitchen, living room, front door */
export const RentFlat: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <Room wall="#b9c4d8" trim="#8896ae" floor="#a8957a" />
  {/* kitchen (left) */}
  <B p={[-10.5, 1.7, 5.62]} s={[6.2, 2.6, 0.04]} c="#f0e2a8" /><B p={[-10.5, 0.9, 5.66]} s={[6.2, 0.8, 0.04]} c="#e8d58a" />
  <B p={[-10.5, 0.3, 6.1]} s={[4.0, 0.6, 0.8]} c="#8a6a48" /><B p={[-10.5, 0.62, 6.1]} s={[4.1, 0.06, 0.86]} c="#d9d4c8" />
  <B p={[-11.4, 0.66, 6.1]} s={[0.7, 0.03, 0.5]} c="#9aa6b2" /><B p={[-8.4, 0.8, 5.9]} s={[1.2, 1.6, 0.8]} c="#e6ebf0" /><B p={[-8.4, 1.0, 6.32]} s={[0.04, 0.5, 0.04]} c="#888" />
  <B p={[-10.5, 2.5, 5.9]} s={[3.6, 0.5, 0.5]} c="#7a5a3a" /><Sign p={[-10.5, 3.5, 5.66]} w={1.6} txt="KITCHEN" bg="#f4f0e4" fg="#8a5a2a" />
  {/* living room (centre) */}
  <Win p={[-2.2, 2.3, 5.66]} w={1.9} h={1.5} curtain="#d98a7a" /><Win p={[2.2, 2.3, 5.66]} w={1.5} h={1.5} sky="#a9c9e8" curtain="#d98a7a" />
  <Sofa p={[-5.2, 0, 6.5]} c="#7d8aa6" w={2.4} />
  <B p={[0, 0.25, 5.95]} s={[1.8, 0.5, 0.45]} c="#6a5a48" /><B p={[0, 1.05, 5.97]} s={[1.5, 0.85, 0.06]} c="#1b1e26" /><B p={[0, 1.05, 6.0]} s={[1.4, 0.75, 0.02]} c="#3a5a8a" />
  <B p={[0, 0.02, 7.6]} s={[2.4, 0.03, 1.6]} c="#c0705a" /><Plant p={[3.0, 0, 6.0]} /><Lamp p={[-6.6, 0, 6.2]} />
  <B p={[-5.2, 1.7, 5.66]} s={[0.9, 0.6, 0.04]} c="#f4e2a0" /><B p={[-5.2, 1.7, 5.69]} s={[0.78, 0.48, 0.02]} c="#7ab0d8" />
  {/* front door + shoes (right) */}
  <Door p={[8.0, 0, 5.66]} plate="4B" c="#6a4a30" /><B p={[10.0, 0.2, 6.0]} s={[1.0, 0.4, 0.4]} c="#7a5a3a" /><B p={[10.0, 0.45, 6.0]} s={[0.3, 0.1, 0.2]} c="#2a2a2a" />
  <B p={[11.4, 1.6, 5.66]} s={[0.8, 1.0, 0.04]} c="#f7f7f2" /><B p={[11.4, 1.95, 5.69]} s={[0.8, 0.25, 0.03]} c="#c0392b" /><Ball p={[11.5, 1.4, 5.7]} s={[0.12, 0.12, 0.02]} c="#d03030" />
  <B p={[6.0, 1.7, 5.66]} s={[0.6, 0.45, 0.04]} c="#e8e0d0" /><Sign p={[6.0, 3.2, 5.66]} w={1.2} txt="RENT DUE" bg="#f7f1e0" fg="#c0392b" />
  <Plant p={[6.3, 0, 6.0]} s={1.3} />
</group>);

/** the premium flat Anil upgrades to: big windows, grey sofa, carpet, balcony light */
export const LuxFlat: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <Room wall="#e9e4da" trim="#c7bba4" floor="#d7c6a2" />
  <B p={[0, 2.0, 5.64]} s={[9.0, 3.0, 0.04]} c="#9fd4f5" />
  {[-4, -2, 0, 2, 4].map((wx) => <B key={wx} p={[wx, 2.0, 5.7]} s={[0.06, 3.0, 0.05]} c="#f4f4f2" />)}
  <Bldg p={[-3.2, 0.2, 5.58]} w={1.8} h={2.0} c="#8fa0b8" /><Bldg p={[2.8, 0.2, 5.58]} w={2.2} h={2.6} c="#b8a89a" />
  <Sofa p={[-1.5, 0, 6.6]} c="#8a8f98" w={3.0} /><Sofa p={[3.8, 0, 6.6]} c="#d8a050" w={2.0} />
  <B p={[0.8, 0.02, 7.4]} s={[3.6, 0.03, 2.2]} c="#7a5a8a" /><B p={[0.8, 0.22, 7.4]} s={[1.1, 0.04, 0.7]} c="#3a2a22" /><Cy p={[0.8, 0.0, 7.4]} r={0.05} h={0.22} c="#3a2a22" />
  <Lamp p={[-4.2, 0, 6.2]} /><Plant p={[5.4, 0, 6.1]} s={1.6} /><Plant p={[-6.0, 0, 6.1]} s={1.5} />
  <B p={[7.5, 1.8, 5.66]} s={[1.6, 1.1, 0.04]} c="#2a2a30" /><B p={[7.5, 1.8, 5.69]} s={[1.5, 1.0, 0.02]} c="#e0c070" />
</group>);

/** Prakash's own home: warm, bright, family photos, plants, sofa, nameplate door, a garden window */
export const OwnHome: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <Room wall="#f6ead4" trim="#d9b98a" floor="#b98652" />
  <B p={[-4.5, 2.1, 5.62]} s={[8.5, 3.6, 0.05]} c="#8fcf9a" />
  <Win p={[-7.4, 2.2, 5.7]} w={1.8} h={1.5} sky="#8fd0ff" curtain="#e8a05a" /><Ball p={[-7.0, 2.5, 5.76]} s={[0.22, 0.22, 0.02]} c="#ffe27a" />
  <Sofa p={[-3.6, 0, 6.6]} c="#d98a4a" w={2.6} /><Plant p={[-9.4, 0, 6.2]} s={1.3} /><Plant p={[3.0, 0, 6.0]} s={1.1} />
  {[[-4.6, 2.5], [-3.6, 2.2], [-2.6, 2.5]].map(([px, py], i) => <group key={i}><B p={[px, py, 5.68]} s={[0.6, 0.75, 0.05]} c="#6a4a2e" /><B p={[px, py, 5.71]} s={[0.5, 0.65, 0.03]} c={['#f2c27a', '#9ad0f2', '#f2a6b8'][i]} /></group>)}
  <Door p={[6.4, 0, 5.66]} plate="PRAKASH" c="#7a4a28" /><Sign p={[6.4, 2.9, 5.7]} w={1.6} txt="HOME SWEET HOME" bg="#f4e3b0" fg="#7a4a28" />
  <B p={[4.6, 1.5, 5.68]} s={[0.4, 0.3, 0.06]} c="#e8c050" /><Ball p={[4.6, 1.3, 5.74]} s={[0.05, 0.05, 0.03]} c="#e0b020" />
  <B p={[9.6, 0.6, 6.0]} s={[1.4, 0.1, 0.6]} c="#7a4a28" /><B p={[9.6, 0.3, 6.0]} s={[0.1, 0.6, 0.5]} c="#5c3a20" /><Plant p={[9.4, 0.65, 6.0]} s={0.7} />
  <B p={[0.2, 0.02, 7.7]} s={[2.4, 0.03, 1.6]} c="#d86a4a" />
</group>);

/** the office: rows of desks, partitions, big window skyline, water cooler, wall clock */
export const Office: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <Room wall="#e4e8ee" trim="#b8c0cc" floor="#767f90" />
  <B p={[-3.0, 2.2, 5.64]} s={[8.0, 2.4, 0.04]} c="#a9dcf7" />
  <Bldg p={[-5.5, 1.0, 5.58]} w={1.4} h={1.6} c="#7e8fa8" /><Bldg p={[-2.0, 1.0, 5.58]} w={2.0} h={2.0} c="#b8a898" /><Bldg p={[0.5, 1.0, 5.58]} w={1.2} h={1.4} c="#9a8aa8" />
  <Sign p={[8.0, 3.2, 5.66]} w={2.0} txt="OFFICE" bg="#1f3f6f" fg="#ffffff" />
  {[-6.5, -2.0, 3.0, 8.0].map((dx, i) => (<group key={i} position={[dx, 0, 6.3]}><Desk p={[0, 0, 0]} c={i % 2 ? '#a07a50' : '#9a7048'} />
    <B p={[0, 0.3, 0.9]} s={[0.5, 0.06, 0.5]} c="#2a3550" /><B p={[0, 0.55, 1.15]} s={[0.5, 0.5, 0.06]} c="#2a3550" /></group>))}
  {[-4.2, 5.5].map((dx) => <B key={dx} p={[dx, 0.8, 6.9]} s={[0.05, 1.6, 1.6]} c="#c6cfdc" />)}
  <Cy p={[11.2, 0, 6.0]} r={0.22} h={0.8} c="#dfe7ee" /><Cy p={[11.2, 0.8, 6.0]} r={0.2} h={0.35} c="#7fc4ee" /><Plant p={[-9.6, 0, 6.2]} s={1.3} /><Plant p={[13.0, 0, 6.2]} s={1.2} />
  <mesh geometry={cyl} material={tm('#ffffff')} position={[-8.2, 3.3, 5.66]} rotation={[Math.PI / 2, 0, 0]} scale={[0.4, 0.05, 0.4]} /><B p={[-8.2, 3.3, 5.7]} s={[0.04, 0.26, 0.02]} c="#222" /><B p={[-8.1, 3.25, 5.7]} s={[0.2, 0.04, 0.02]} c="#222" />
  <B p={[0.5, 0.02, 7.6]} s={[3.0, 0.02, 2.0]} c="#5f6a7c" />
</group>);

/** the bank: three areas - HOME LOAN desk (left), lobby with big BANK sign, CASH counter + ATM (right) */
export const Bank: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <Room wall="#d6ebe6" trim="#4b9a95" floor="#c8c2b2" />
  {[-12, -8, -4, 0, 4, 8, 12].map((cx) => <B key={cx} p={[cx, 0.02, 8.4]} s={[2.0, 0.03, 2.0]} c={((cx / 4) | 0) % 2 ? '#e8e4dc' : '#a8a292'} />)}
  <Sign p={[0, 3.55, 5.68]} w={3.2} txt="BANK" bg="#1f5f8f" fg="#ffd24a" />
  {[-2.4, 2.4].map((cx) => <B key={cx} p={[cx, 1.6, 5.9]} s={[0.35, 3.2, 0.35]} c="#f1ede2" />)}
  <Ball p={[0, 2.6, 5.7]} s={[0.35, 0.35, 0.03]} c="#ffffff" /><B p={[0, 2.6, 5.73]} s={[0.03, 0.2, 0.02]} c="#222" /><B p={[0.07, 2.56, 5.73]} s={[0.14, 0.03, 0.02]} c="#222" />
  {/* HOME LOAN desk, left */}
  <Sign p={[-7.5, 3.0, 5.68]} w={2.4} txt="HOME LOAN" bg="#2d8a5a" fg="#ffffff" />
  <B p={[-7.5, 0.35, 6.9]} s={[3.6, 0.7, 0.8]} c="#7a5a3a" /><B p={[-7.5, 0.73, 6.9]} s={[3.7, 0.06, 0.9]} c="#a98558" />
  <B p={[-6.2, 0.78, 6.9]} s={[0.4, 0.03, 0.3]} c="#f4f0e4" />
  <Plant p={[-10.4, 0, 6.2]} s={1.3} />
  {/* lobby */}
  <B p={[0, 0.25, 6.2]} s={[3.2, 0.12, 0.7]} c="#6a4a30" /><B p={[-1.4, 0.12, 6.2]} s={[0.1, 0.25, 0.6]} c="#2a2a2a" /><B p={[1.4, 0.12, 6.2]} s={[0.1, 0.25, 0.6]} c="#2a2a2a" />
  <B p={[0, 0.5, 5.9]} s={[3.2, 0.5, 0.1]} c="#6a4a30" /><Plant p={[3.6, 0, 6.2]} s={1.4} />
  <B p={[0, 0.06, 7.7]} s={[3.0, 0.03, 1.8]} c="#2d6f9e" />
  {/* CASH counter + ATM, right */}
  <Sign p={[7.5, 3.0, 5.68]} w={2.4} txt="CASH" bg="#c0392b" fg="#ffffff" />
  <B p={[7.5, 0.35, 6.9]} s={[3.6, 0.7, 0.8]} c="#7a5a3a" /><B p={[7.5, 0.73, 6.9]} s={[3.7, 0.06, 0.9]} c="#a98558" />
  <B p={[11.2, 0.9, 5.9]} s={[0.8, 1.8, 0.6]} c="#3a4a5a" /><B p={[11.2, 1.3, 6.22]} s={[0.5, 0.4, 0.04]} c="#7fd0ff" /><B p={[11.2, 0.95, 6.22]} s={[0.5, 0.2, 0.04]} c="#222" /><Sign p={[11.2, 2.15, 6.2]} w={0.8} txt="ATM" bg="#1f5f8f" fg="#fff" />
</group>);

/** the city street: tower blocks, MALL front with a mobile shop, cars, trees, lamps, zebra crossing */
export const City: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <B p={[0, -0.1, 11]} s={[40, 0.2, 14]} c="#555a63" /><B p={[0, 0.0, 6.2]} s={[40, 0.22, 2.4]} c="#b3ad9f" />
  {[-10, -8, -6, 6, 8, 10].map((z) => null)}
  {[-3, -1.8, -0.6, 0.6, 1.8, 3].map((cx) => <B key={cx} p={[cx + 4, 0.02, 9.6]} s={[0.7, 0.03, 2.4]} c="#f2f2f2" />)}
  <B p={[0, 9, 3.6]} s={[40, 24, 0.2]} c="#7fbfe6" />
  <Bldg p={[-14, 0, 4.8]} w={4} h={9} c="#d4a27a" /><Bldg p={[-9, 0, 4.8]} w={3.2} h={7} c="#8fa8c8" /><Bldg p={[14, 0, 4.8]} w={4.4} h={10} c="#c88a8a" /><Bldg p={[9, 0, 4.8]} w={3.4} h={8} c="#9ab89a" />
  <B p={[-1.0, 2.0, 5.55]} s={[12, 4.0, 0.2]} c="#c9b48c" /><B p={[-3.0, 1.2, 5.7]} s={[3.6, 1.8, 0.06]} c="#5da3d1" /><B p={[1.5, 1.2, 5.7]} s={[3.6, 1.8, 0.06]} c="#5da3d1" />
  <Sign p={[-1.0, 3.5, 5.72]} w={3.6} txt="CITY MALL" bg="#d8472e" fg="#ffe08a" />
  <Sign p={[-3.0, 2.4, 5.74]} w={1.8} txt="MOBILE" bg="#1f5f8f" fg="#fff" /><Sign p={[1.5, 2.4, 5.74]} w={1.8} txt="BIKES" bg="#2d8a5a" fg="#fff" />
  <Tree p={[-6.5, 0, 6.5]} s={0.9} /><Tree p={[6.8, 0, 6.6]} s={0.8} c="#3f8f4f" /><Lamp p={[-4.4, 0, 6.3]} h={2.2} /><Lamp p={[4.6, 0, 6.3]} h={2.2} />
  <group position={[-8.0, 0, 8.4]}><B p={[0, 0.3, 0]} s={[1.8, 0.35, 0.8]} c="#c0392b" /><B p={[0.1, 0.62, 0]} s={[1.0, 0.3, 0.7]} c="#e8eef5" />
    {[-0.55, 0.55].map((wx) => <mesh key={wx} geometry={cyl} material={tm('#222')} position={[wx, 0.16, 0.42]} rotation={[Math.PI / 2, 0, 0]} scale={[0.17, 0.08, 0.17]} />)}</group>
</group>);

/** open road: long asphalt road, hills, trees, sky, a roadside board - for the new bike */
export const Road: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <B p={[0, -0.1, 11]} s={[40, 0.2, 14]} c="#7fbf6a" /><B p={[0, 0.0, 9.0]} s={[40, 0.06, 3.6]} c="#4a4d55" />
  {Array.from({length: 16}).map((_, i) => <B key={i} p={[-18 + i * 2.4, 0.04, 9.0]} s={[1.1, 0.02, 0.1]} c="#f4d04a" />)}
  <B p={[0, 0.0, 7.0]} s={[40, 0.05, 0.4]} c="#d8d2c0" />
  <B p={[0, 9, 3.6]} s={[40, 24, 0.2]} c="#8fcdf2" /><B p={[0, 2.2, 3.7]} s={[40, 3.2, 0.2]} c="#b9e2f7" />
  {/* far town and low hills: the sky stays visible behind the people */}
  {[-14, -9.5, -5, 6, 10.5, 15].map((bx, i) => <B key={i} p={[bx, 0.9 + (i % 3) * 0.25, 4.1]} s={[1.6, 1.8 + (i % 3) * 0.5, 0.3]} c={i % 2 ? '#c9d2e6' : '#d6cfe0'} />)}
  <Ball p={[-12, 0, 4.6]} s={[8, 1.1, 1.6]} c="#6fae6a" /><Ball p={[-1, 0, 4.4]} s={[9, 0.9, 1.6]} c="#5e9e62" /><Ball p={[12, 0, 4.6]} s={[8, 1.2, 1.6]} c="#78b872" />
  <Ball p={[-6, 3.2, 4.0]} s={[1.4, 0.4, 0.2]} c="#ffffff" /><Ball p={[-5, 3.0, 4.0]} s={[1.0, 0.32, 0.2]} c="#ffffff" /><Ball p={[2.5, 3.6, 4.0]} s={[1.6, 0.4, 0.2]} c="#ffffff" /><Ball p={[3.7, 3.4, 4.0]} s={[0.9, 0.3, 0.2]} c="#ffffff" />
  <Ball p={[8, 4.6, 3.9]} s={[0.6, 0.6, 0.03]} c="#fff0b0" />
  <Tree p={[-4.2, 0, 6.2]} s={0.9} c="#3f8f4f" /><Tree p={[-7, 0, 6.3]} s={1.0} /><Tree p={[4.6, 0, 6.2]} s={0.8} /><Tree p={[8.5, 0, 6.3]} s={1.0} />
  <B p={[5.5, 0.8, 6.0]} s={[0.06, 1.6, 0.06]} c="#666" /><Sign p={[5.5, 1.7, 6.0]} w={1.2} txt="HIGHWAY" bg="#2d8a5a" fg="#ffffff" />
  {[-3.2, 2.4].map((lx) => <group key={lx}><B p={[lx, 0.9, 6.7]} s={[0.07, 1.8, 0.07]} c="#555a60" /><B p={[lx + 0.2, 1.8, 6.7]} s={[0.5, 0.06, 0.07]} c="#555a60" /><Ball p={[lx + 0.42, 1.74, 6.7]} s={[0.1, 0.06, 0.1]} c="#fff0b0" /></group>)}
</group>);

/** the park at evening: grass, trees, a bench, a lamp, a warm sky */
export const Park: React.FC<{x: number}> = ({x}) => (<group position={[x, 0, 0]}>
  <B p={[0, -0.1, 11]} s={[40, 0.2, 14]} c="#7fbf6a" /><B p={[0, 0.0, 8.6]} s={[40, 0.04, 2.2]} c="#d8c9a0" />
  <B p={[0, 9, 3.6]} s={[40, 24, 0.2]} c="#f7c28a" /><B p={[0, 3.0, 3.8]} s={[40, 6.0, 0.2]} c="#e89a7a" />
  <Bldg p={[-9, 0, 4.8]} w={3} h={5} c="#b9a8c8" /><Bldg p={[10, 0, 4.8]} w={3.4} h={6} c="#b8b0a0" />
  <Ball p={[3.0, 3.6, 4.0]} s={[0.9, 0.9, 0.05]} c="#fff0b0" />
  <Tree p={[-5, 0, 6.2]} s={1.3} /><Tree p={[7.0, 0, 6.0]} s={1.2} c="#3f8f4f" /><Tree p={[-10, 0, 6.4]} s={1.1} />
  <group position={[0.2, 0, 6.8]}><B p={[0, 0.32, 0]} s={[2.0, 0.07, 0.5]} c="#7a4a28" /><B p={[0, 0.6, -0.22]} s={[2.0, 0.38, 0.06]} c="#7a4a28" />
    <B p={[-0.9, 0.16, 0]} s={[0.07, 0.32, 0.45]} c="#2a2a2a" /><B p={[0.9, 0.16, 0]} s={[0.07, 0.32, 0.45]} c="#2a2a2a" /></group>
  <Lamp p={[-2.6, 0, 6.2]} h={2.0} />
</group>);

/** a motorbike (side view). It faces -x in the world (turned half a turn): the handlebar is at the origin offset so the hand grip is at (hx, 0.8, hz) when p = [hx + 0.45, 0, hz - 0.25] */
const Rot: React.FC<{p: V3; s: V3; r: number; c: string}> = ({p, s, r, c}) => <mesh geometry={bx} material={tm(c)} position={p} rotation={[0, 0, r]} scale={s} />;
const Wheel: React.FC<{x: number}> = ({x}) => (<group position={[x, 0.27, 0]}>
  <mesh geometry={cyl} material={tm('#1c1c20')} rotation={[Math.PI / 2, 0, 0]} scale={[0.27, 0.11, 0.27]} />
  <mesh geometry={cyl} material={tm('#c9ccd2')} rotation={[Math.PI / 2, 0, 0]} scale={[0.17, 0.125, 0.17]} />
  <mesh geometry={cyl} material={tm('#2b2f36')} rotation={[Math.PI / 2, 0, 0]} scale={[0.08, 0.135, 0.08]} />
</group>);
export const Bike: React.FC<{p: V3}> = ({p}) => (<group position={p} rotation={[0, Math.PI, 0]}>
  <Wheel x={0.62} /><Wheel x={-0.55} />
  <Rot p={[0.54, 0.55, 0]} s={[0.06, 0.62, 0.07]} r={0.29} c="#9aa0a8" />
  <B p={[0.64, 0.5, 0]} s={[0.34, 0.04, 0.16]} c="#d8392b" />
  <B p={[0.02, 0.42, 0]} s={[0.78, 0.22, 0.16]} c="#3a3f48" /><B p={[0.22, 0.66, 0]} s={[0.44, 0.2, 0.22]} c="#d8392b" />
  <B p={[-0.28, 0.62, 0]} s={[0.62, 0.09, 0.22]} c="#1f1f24" /><B p={[-0.62, 0.62, 0]} s={[0.1, 0.1, 0.16]} c="#d8392b" />
  <B p={[-0.42, 0.26, 0.1]} s={[0.55, 0.07, 0.07]} c="#9aa0a8" />
  <B p={[0.45, 0.82, 0]} s={[0.06, 0.05, 0.56]} c="#222" /><B p={[0.45, 0.82, -0.28]} s={[0.1, 0.06, 0.12]} c="#111" /><B p={[0.45, 0.82, 0.28]} s={[0.1, 0.06, 0.12]} c="#111" />
  <Ball p={[0.6, 0.78, 0]} s={[0.09, 0.09, 0.09]} c="#fff0a0" />
</group>);
