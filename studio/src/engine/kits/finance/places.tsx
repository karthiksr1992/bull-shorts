// Seven separate places for the "inflation" story: home, street, bank, exchange, time room, market, night alley. Original low-poly art.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {B} from '../garage/scenes';

export const PZ = {home: 0, street: 20, bank: -20, exch: 40, time: -40, market: 60, night: -60};
type V3 = [number, number, number];
const plane = new THREE.PlaneGeometry(1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let x = cache.get(c); if (!x) { x = new THREE.MeshToonMaterial({color: c}); cache.set(c, x); } return x; };
const glow = new Map<string, THREE.MeshBasicMaterial>();
const gmat = (c: string, o = 1) => { const k = c + o; let x = glow.get(k); if (!x) { x = new THREE.MeshBasicMaterial({color: c, transparent: o < 1, opacity: o}); glow.set(k, x); } return x; };
const Cyl: React.FC<{p: V3; r: number; h: number; c: string; rot?: V3; basic?: boolean}> = ({p, r, h, c, rot, basic}) =>
  <mesh geometry={cyl} material={basic ? gmat(c) : mat(c)} position={p} scale={[r, h, r]} rotation={rot ?? [0, 0, 0]} castShadow receiveShadow />;
const bx = new THREE.BoxGeometry(1, 1, 1);
const Glass: React.FC<{p: V3; s: V3; c: string; o?: number}> = ({p, s, c, o = 0.3}) =>
  <mesh geometry={bx} material={gmat(c, o)} position={p} scale={s} />;
const Room: React.FC<{wall: string; floor: string; trim: string; side?: boolean}> = ({wall, floor, trim, side = true}) => (<group>
  <B p={[0, -0.1, 9]} s={[16, 0.2, 14]} c={floor} />
  <B p={[0, 1.9, 5.5]} s={[9, 3.8, 0.2]} c={wall} />
  {side && <B p={[-4.4, 1.6, 7]} s={[0.2, 3.2, 3]} c={wall} />}
  {side && <B p={[4.4, 1.6, 7]} s={[0.2, 3.2, 3]} c={wall} />}
  <B p={[0, 0.12, 5.63]} s={[9, 0.24, 0.06]} c={trim} />
</group>);
const cl = (x: number) => Math.min(1, Math.max(0, x));

// ---------- picture signs (canvas) ----------
export type PicKind = 'lakh06' | 'pass' | 'three' | 'years' | 'prices' | 'thennow' | 'k180' | 'half' | 'a10' | 'power' | 'inflation' | 'safe' | 'chart'
  | 'saving' | 'investing' | 'board' | 'tag' | 'ask' | 'brand' | 'nifty' | 'jar';
const FONT = '"Archivo Black", Impact, sans-serif';
const draw = (kind: PicKind, k: number) => {
  const wide = kind === 'board';
  const c = document.createElement('canvas'); c.width = wide ? 768 : 512; c.height = wide ? 480 : 640; const g = c.getContext('2d')!; const X = c.width / 2;
  const T = (s: string, y: number, size: number, col = '#241726') => { g.fillStyle = col; g.font = `${size}px ${FONT}`; g.textAlign = 'center'; g.fillText(s, X, y, c.width - 42); };
  const band = (col: string, label: string) => { g.fillStyle = col; g.fillRect(0, 0, 512, 120); T(label, 78, 46, '#fff'); };
  const dark = kind === 'jar' || kind === 'inflation' || kind === 'ask' || kind === 'brand' || kind === 'board' || kind === 'power';
  g.fillStyle = dark ? '#1d2b3a' : '#fbf3df'; g.fillRect(0, 0, c.width, c.height);
  g.strokeStyle = '#241726'; g.lineWidth = 18; g.strokeRect(0, 0, c.width, c.height);
  const line = (pts: [number, number][], col: string, w = 14) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  switch (kind) {
    case 'lakh06': band('#2f5a8a', 'YEAR 2006'); T('EACH HAS', 220, 56); T('₹1 LAKH', 340, 110, '#2f6f43'); T('= ₹1,00,000', 440, 56); T('same start', 560, 40, '#7a6d64'); break;
    case 'pass': band('#2f5a8a', 'SAVINGS ACCOUNT'); T('SAFE', 230, 100, '#2f6f43'); T('and boring', 330, 56, '#7a6d64'); g.fillStyle = '#9a8f86'; for (let i = 0; i < 5; i++) g.fillRect(70 + i * 70, 520 - 22 - i * 3, 50, 22 + i * 3); T('almost flat', 610, 36, '#7a6d64'); break;
    case 'three': band('#2f5a8a', 'INTEREST'); T('3%', 330, 220, '#2f5a8a'); T('a year', 430, 70); T('slow and steady', 550, 42, '#7a6d64'); break;
    case 'years': band('#241726', 'TIME PASSES'); T(String(2006 + Math.round(20 * k)), 330, 170, '#c8212a'); T('20 YEARS', 450, 80); T('2006 → 2026', 560, 46, '#7a6d64'); break;
    case 'prices': band('#c8212a', 'PRICES RISE'); T('6.5%', 330, 190, '#c8212a'); T('a year', 420, 66); { const a = 120 + 330 * k; line([[90, 540], [180, 530], [300, 490], [a, 440 - (a - 90) * 0.18]], '#c8212a', 18); } T('(average, India)', 610, 34, '#7a6d64'); break;
    case 'thennow': band('#c8212a', 'SAME THINGS'); T('2006', 200, 56, '#7a6d64'); T('₹1,00,000', 285, 76); T('2026', 380, 56, '#7a6d64'); T('₹3,50,000', 470, 88, '#c8212a'); T('(about)', 560, 34, '#7a6d64'); break;
    case 'k180': band('#2f5a8a', "KARAN'S MONEY"); T('₹1 L →', 230, 80); T('₹1.8 L', 360, 130, '#2f5a8a'); T('looks bigger...', 480, 52, '#7a6d64'); break;
    case 'half': band('#c8212a', 'BUYS ONLY'); T('HALF', 340, 190, '#c8212a'); T('of what it did', 440, 56); T('(₹1.8 L vs ₹3.5 L prices)', 560, 30, '#7a6d64'); break;
    case 'a10': band('#2f6f43', "ARJUN'S MONEY"); T('₹1 L →', 230, 80); T('~₹10 L', 360, 130, '#2f6f43'); T('nearly 10x in 20 years', 480, 44); T('(example, past returns)', 570, 30, '#7a6d64'); break;
    case 'power': T('BUYING', 150, 90, '#f2b234'); T('POWER', 250, 90, '#f2b234'); g.fillStyle = '#fff'; g.fillRect(90, 330, 300, 130); g.fillRect(390, 370, 24, 50);
      g.fillStyle = '#c8212a'; g.fillRect(100, 340, 300 * (1 - 0.55 * k) * 0.95, 110); T('LOSING IT', 570, 60, '#ff8a6a'); break;
    case 'inflation': T('INFLATION', 190, 96, '#f2b234'); T('the silent thief', 300, 60, '#fff'); T('never knocks', 400, 56, '#8fb0d4'); T('· · ·', 520, 90, '#fff'); break;
    case 'safe': band('#2f6f43', 'KEEPING MONEY'); T('SAFE', 270, 150, '#2f6f43'); T('feels smart', 370, 64); T('...but?', 520, 80, '#c8212a'); break;
    case 'chart': { band('#241726', 'GROWS SLOWER'); const n = Math.round(60 + 340 * k);
      line([[60, 560], [60 + n * 0.5, 560 - n * 0.3]], '#2f5a8a', 14); line([[60, 560], [60 + n * 0.9, 560 - n * 0.78]], '#c8212a', 14);
      g.fillStyle = '#2f5a8a'; g.font = `32px ${FONT}`; g.textAlign = 'left'; g.fillText('your money', 70, 218); g.fillStyle = '#c8212a'; g.fillText('prices', 70, 176);
      T('POORER, SLOWLY', 610, 46, '#c8212a'); break; }
    case 'saving': band('#2f5a8a', 'SAVING'); T('PROTECTS', 240, 76); T('TODAY', 360, 130, '#2f5a8a'); g.fillStyle = '#2f5a8a'; g.beginPath(); g.moveTo(256, 400); g.lineTo(150, 440); g.lineTo(256, 620); g.lineTo(362, 440); g.closePath(); g.fill(); break;
    case 'investing': band('#2f6f43', 'INVESTING'); T('PROTECTS', 240, 76); T('TOMORROW', 360, 92, '#2f6f43'); g.fillStyle = '#2f6f43'; g.beginPath(); g.moveTo(256, 400); g.lineTo(150, 440); g.lineTo(256, 620); g.lineTo(362, 440); g.closePath(); g.fill(); break;
    case 'board': { g.fillStyle = '#1d2b3a'; g.fillRect(0, 0, 768, 480); g.strokeStyle = '#2d4258'; g.lineWidth = 3; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(40, 90 + i * 60); g.lineTo(728, 90 + i * 60); g.stroke(); }
      T('NIFTY 50', 70, 54, '#f2b234'); const pts: [number, number][] = []; const N = 24; for (let i = 0; i <= N * k; i++) { const x = 50 + i * 28.5, y = 430 - (i / N) * 260 - Math.sin(i * 1.3) * 22 - Math.sin(i * 0.5) * 14; pts.push([x, y]); }
      if (pts.length > 1) line(pts, '#3ddc84', 12); break; }
    case 'tag': g.fillStyle = '#fbf3df'; g.fillRect(0, 0, 512, 640); T('PRICE', 150, 80, '#c8212a'); T('₹' + Math.round(100 + 250 * k), 360, 200, '#241726'); T('going up ↑', 520, 60, '#c8212a'); break;
    case 'jar': T('SAVINGS', 200, 80, '#f2b234'); T('SHRINKING', 300, 76, '#ff8a6a'); break;
    case 'ask': T('WORKING', 150, 72, '#fff'); T('OR WAITING?', 235, 72, '#ff8a6a'); T('— your money —', 340, 46, '#cfd8c8'); T('Make it', 440, 62, '#fff'); T('WORK.', 520, 100, '#8fe39a'); break;
    case 'brand': T('BULL', 190, 130, '#f2b234'); T('STOCKS', 310, 104, '#f2b234'); T('Learn. Invest. Grow.', 430, 44, '#fff'); g.fillStyle = '#c8212a'; g.fillRect(96, 490, 320, 90); T('SUBSCRIBE', 552, 44, '#fff'); break;
    case 'nifty': band('#241726', 'NIFTY 50'); T('ABOUT', 215, 48, '#7a6d64'); T('12%', 340, 150, '#2f6f43'); T('a year, long-term average', 410, 36); T('Past returns are not a promise', 580, 32, '#c8212a'); break;
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
export const Pic: React.FC<{kind: PicKind; p: V3; w: number; k?: number; ry?: number}> = ({kind, p, w, k = 1, ry = 0}) => {
  const step = Math.round(k * 24) / 24;
  const m = useMemo(() => new THREE.MeshBasicMaterial({map: draw(kind, step), color: '#e8e4dc'}), [kind, step]);
  const wide = kind === 'board';
  return <mesh geometry={plane} material={m} position={p} scale={[w, wide ? w * 0.625 : w * 1.25, 1]} rotation={[0, ry, 0]} />;
};

// ---------- 1. HOME: kitchen with a jar of coins that shrinks ----------
export const Home: React.FC<{shrink: number}> = ({shrink}) => {
  const n = [1, 0.85, 0.7, 0.9, 0.6], h = (i: number) => 0.06 + 0.5 * n[i] * (1 - 0.93 * shrink);
  return (<group position={[PZ.home, 0, 0]}>
    <Room wall="#f0d9b5" floor="#a67c52" trim="#7a5230" />
    <B p={[-2.6, 2.3, 5.63]} s={[1.4, 1.1, 0.06]} c="#bfe8f5" /><B p={[-2.6, 2.3, 5.68]} s={[0.06, 1.1, 0.04]} c="#7a5230" /><B p={[-2.6, 2.3, 5.68]} s={[1.4, 0.06, 0.04]} c="#7a5230" />
    <B p={[2.4, 0.5, 5.9]} s={[3, 1.0, 0.7]} c="#c9b08a" /><B p={[2.4, 1.02, 5.9]} s={[3.1, 0.06, 0.8]} c="#8a5a32" />
    <B p={[2.4, 2.4, 5.65]} s={[2.4, 0.9, 0.3]} c="#a67c52" /><B p={[3.5, 1.25, 5.9]} s={[0.4, 0.4, 0.3]} c="#c8212a" />
    {/* table + jar */}
    <B p={[1.0, 0.62, 7.0]} s={[1.9, 0.08, 0.9]} c="#8a5a32" /><B p={[0.15, 0.3, 7.0]} s={[0.08, 0.6, 0.8]} c="#5c4430" /><B p={[1.85, 0.3, 7.0]} s={[0.08, 0.6, 0.8]} c="#5c4430" />
    <group position={[1.0, 0.66, 7.0]}>
      <Glass p={[0, 0.34, 0]} s={[0.85, 0.7, 0.55]} c="#bfe8f5" o={0.28} /><B p={[0, 0.72, 0]} s={[0.6, 0.06, 0.4]} c="#7a5230" />
      {[-0.27, -0.09, 0.09, 0.27].map((x, i) => <Cyl key={i} p={[x, h(i) / 2, 0]} r={0.075} h={h(i)} c={i % 2 ? '#e8b21a' : '#f2c744'} />)}
    </group>
    <B p={[-3.4, 0.4, 6.4]} s={[0.5, 0.8, 0.5]} c="#7a4a28" /><B p={[-3.4, 1.0, 6.4]} s={[0.7, 0.5, 0.6]} c="#4f9d63" />
  </group>);
};

// ---------- 2. STREET: shop fronts, lamp, billboard ----------
export const Street: React.FC<{board?: {kind: PicKind; k: number}}> = ({board}) => (<group position={[PZ.street, 0, 0]}>
  <B p={[0, -0.1, 9]} s={[16, 0.2, 14]} c="#6e7480" /><B p={[0, -0.04, 7.0]} s={[16, 0.06, 1.4]} c="#f2f0e4" />
  <B p={[0, 2.4, 5.5]} s={[9, 4.8, 0.2]} c="#e6c7a0" />
  {[[-3.3, '#c8212a', 'CAFE'], [-1.1, '#2f5a8a', 'BOOKS'], [1.1, '#2f6f43', 'TEA'], [3.3, '#c9822a', 'SHOP']].map(([x, col, nm], i) => (<group key={i}>
    <B p={[x as number, 0.95, 5.62]} s={[1.9, 1.9, 0.12]} c={i % 2 ? '#d8b88e' : '#ead2ae'} /><B p={[x as number, 1.0, 5.7]} s={[1.3, 1.1, 0.04]} c="#9fd3f2" />
    <B p={[x as number, 2.2, 5.72]} s={[1.9, 0.38, 0.2]} c={col as string} /><B p={[x as number, 1.98, 5.9]} s={[1.9, 0.12, 0.45]} c={i % 2 ? '#f4ead6' : '#fff'} />
  </group>))}
  {/* lamp post */}
  <B p={[-2.0, 1.4, 6.6]} s={[0.1, 2.8, 0.1]} c="#3a3f4a" /><B p={[-2.0, 2.85, 6.6]} s={[0.4, 0.15, 0.4]} c="#3a3f4a" /><Cyl p={[-2.0, 2.65, 6.6]} r={0.12} h={0.16} c="#fff2a8" basic />
  {/* bench */}
  <B p={[3.4, 0.4, 7.2]} s={[1.3, 0.1, 0.4]} c="#8a5a32" /><B p={[3.4, 0.7, 7.02]} s={[1.3, 0.4, 0.06]} c="#8a5a32" /><B p={[2.85, 0.2, 7.2]} s={[0.08, 0.4, 0.34]} c="#3a3f4a" /><B p={[3.95, 0.2, 7.2]} s={[0.08, 0.4, 0.34]} c="#3a3f4a" />
  {/* billboard (the picture is the sign) */}
  <B p={[2.9, 1.2, 6.5]} s={[0.1, 2.4, 0.1]} c="#5c4430" /><B p={[0.9, 1.2, 6.5]} s={[0.1, 2.4, 0.1]} c="#5c4430" />
  <B p={[1.9, 2.0, 6.46]} s={[2.4, 1.7, 0.06]} c="#2d3a4a" />
  {board && <Pic kind={board.kind} p={[1.9, 2.0, 6.5]} w={1.32} k={board.k} />}
  {/* cash bundles on little stands, one each */}
  {[-0.9, 0.9].map((x, i) => <group key={i} position={[x, 0, 7.6]}><B p={[0, 0.3, 0]} s={[0.5, 0.6, 0.4]} c="#7a5a3a" />
    <B p={[0, 0.7, 0]} s={[0.42, 0.2, 0.3]} c="#58b36a" /><B p={[0, 0.7, 0]} s={[0.1, 0.21, 0.31]} c="#f4ead6" /></group>)}
</group>);

// ---------- 3. BANK ----------
export const Bank: React.FC = () => (<group position={[PZ.bank, 0, 0]}>
  <Room wall="#d8cfa8" floor="#8a8f7a" trim="#6a6a4a" />
  <B p={[0, 3.2, 5.62]} s={[3.2, 0.6, 0.12]} c="#2f5a8a" />
  <B p={[2.5, 0.55, 6.1]} s={[2.4, 1.1, 0.5]} c="#7a5a3a" /><B p={[2.5, 1.6, 6.1]} s={[2.2, 0.9, 0.04]} c="#bfe4ee" /><B p={[2.5, 2.25, 6.1]} s={[2.4, 0.4, 0.2]} c="#2f5a8a" />
  <Cyl p={[-2.8, 1.4, 5.58]} r={0.95} h={0.14} c="#8a919c" rot={[Math.PI / 2, 0, 0]} /><Cyl p={[-2.8, 1.4, 5.5]} r={0.35} h={0.14} c="#d6d9de" rot={[Math.PI / 2, 0, 0]} />
  {[0, 1, 2, 3].map((i) => <B key={i} p={[-2.8 + Math.cos(i * 0.785) * 0.7, 1.4 + Math.sin(i * 0.785) * 0.7, 5.45]} s={[0.12, 0.12, 0.1]} c="#d6d9de" />)}
  <B p={[-3.9, 0.4, 6.6]} s={[0.4, 0.8, 0.4]} c="#7a4a28" /><B p={[-3.9, 1.0, 6.6]} s={[0.6, 0.5, 0.5]} c="#4f9d63" />
</group>);

// ---------- 4. EXCHANGE: board + bull ----------
export const Exchange: React.FC<{k: number}> = ({k}) => (<group position={[PZ.exch, 0, 0]}>
  <Room wall="#233446" floor="#3b4b5a" trim="#14202c" />
  <B p={[-1.9, 2.2, 5.6]} s={[3.9, 2.55, 0.12]} c="#0f1822" /><Pic kind="board" p={[-1.9, 2.2, 5.68]} w={3.6} k={k} />
  <B p={[3.0, 1.0, 5.7]} s={[1.5, 0.8, 0.1]} c="#14202c" /><B p={[3.0, 1.0, 5.76]} s={[1.3, 0.62, 0.02]} c="#3ddc84" />
  {/* bull statue */}
  <group position={[2.6, 0, 6.6]}>
    <B p={[0, 0.12, 0]} s={[1.5, 0.24, 0.9]} c="#6b5a44" />
    <B p={[0, 0.7, 0]} s={[1.0, 0.7, 0.6]} c="#c9a227" /><B p={[0.62, 0.95, 0]} s={[0.5, 0.5, 0.5]} c="#c9a227" />
    <B p={[0.9, 1.25, 0.2]} s={[0.1, 0.28, 0.08]} c="#f4ead6" /><B p={[0.9, 1.25, -0.2]} s={[0.1, 0.28, 0.08]} c="#f4ead6" />
    {[-0.35, 0.35].flatMap((x) => [-0.2, 0.2].map((z) => <B key={x + '' + z} p={[x, 0.3, z]} s={[0.16, 0.5, 0.16]} c="#a8821a" />))}
  </group>
  <B p={[-3.6, 0.6, 6.4]} s={[1.0, 0.1, 0.6]} c="#7a5a3a" /><B p={[-3.6, 0.3, 6.4]} s={[0.1, 0.6, 0.5]} c="#4a3a2a" />
</group>);

// ---------- 5. TIME room: big clock and a calendar ----------
export const TimeRoom: React.FC<{t: number}> = ({t}) => (<group position={[PZ.time, 0, 0]}>
  <Room wall="#3b6b86" floor="#7d8a8f" trim="#26475a" />
  <Cyl p={[-1.2, 2.5, 5.58]} r={1.15} h={0.12} c="#2a2a30" rot={[Math.PI / 2, 0, 0]} /><Cyl p={[-1.2, 2.5, 5.66]} r={1.0} h={0.1} c="#f4ead6" rot={[Math.PI / 2, 0, 0]} />
  {[...Array(12)].map((_, i) => <B key={i} p={[-1.2 + Math.sin(i * Math.PI / 6) * 0.88, 2.5 + Math.cos(i * Math.PI / 6) * 0.88, 5.72]} s={[0.07, 0.07, 0.04]} c="#2a2a30" />)}
  <group position={[-1.2, 2.5, 5.76]} rotation={[0, 0, -t * 6.28 * 14]}><B p={[0, 0.4, 0]} s={[0.07, 0.8, 0.04]} c="#c8212a" /></group>
  <group position={[-1.2, 2.5, 5.78]} rotation={[0, 0, -t * 6.28 * 1.2]}><B p={[0, 0.28, 0]} s={[0.1, 0.56, 0.04]} c="#2a2a30" /></group>
  <B p={[1.5, 0.35, 6.8]} s={[1.7, 0.1, 0.5]} c="#8a5a32" /><B p={[1.5, 0.15, 6.8]} s={[0.1, 0.3, 0.4]} c="#4a3a2a" /><B p={[1.5, 0.65, 6.62]} s={[1.7, 0.5, 0.06]} c="#8a5a32" />
  <B p={[3.7, 0.7, 5.9]} s={[0.7, 1.4, 0.6]} c="#26475a" /><B p={[-3.7, 0.5, 6.2]} s={[0.4, 1.0, 0.4]} c="#26475a" />
</group>);

// ---------- 6. MARKET: shelves, baskets, price tag ----------
const Items: React.FC<{p: V3; n: number}> = ({p, n}) => (<group position={p}>
  {[...Array(n)].map((_, i) => <B key={i} p={[((i % 4) - 1.5) * 0.2, 0.12 + Math.floor(i / 4) * 0.2, 0]} s={[0.18, 0.2, 0.3]} c={['#c8212a', '#f2b234', '#2f6f43', '#2f5a8a', '#c9822a', '#8a5aa0'][i % 6]} />)}
</group>);
export const Cart: React.FC<{p: V3; n: number}> = ({p, n}) => (<group position={p}>
  <B p={[0, 0.42, 0]} s={[0.9, 0.05, 0.6]} c="#4a505c" /><B p={[0, 0.54, 0.3]} s={[0.9, 0.2, 0.04]} c="#7d8794" /><B p={[0, 0.54, -0.3]} s={[0.9, 0.2, 0.04]} c="#7d8794" />
  <B p={[0.45, 0.54, 0]} s={[0.04, 0.2, 0.6]} c="#7d8794" /><B p={[-0.45, 0.54, 0]} s={[0.04, 0.2, 0.6]} c="#7d8794" /><B p={[-0.5, 0.95, 0]} s={[0.05, 0.05, 0.62]} c="#c8212a" /><B p={[-0.5, 0.7, 0]} s={[0.04, 0.5, 0.05]} c="#c8212a" />
  {[-0.35, 0.35].map((x) => <Cyl key={x} p={[x, 0.15, 0.2]} r={0.1} h={0.06} c="#2a2a30" rot={[Math.PI / 2, 0, 0]} />)}
  <Items p={[0, 0.5, 0]} n={n} />
</group>);
export const Market: React.FC<{tag: number; carts: boolean}> = ({tag, carts}) => (<group position={[PZ.market, 0, 0]}>
  <Room wall="#e4d3a4" floor="#b0a98c" trim="#8c7a4a" />
  <B p={[0, 3.3, 5.62]} s={[3.8, 0.7, 0.14]} c="#c8212a" />
  {[0.5, 1.3, 2.1].map((y, j) => <group key={j}><B p={[-2.9, y, 5.9]} s={[2.6, 0.06, 0.5]} c="#8a5a32" /><B p={[2.9, y, 5.9]} s={[2.6, 0.06, 0.5]} c="#8a5a32" />
    {[...Array(7)].map((_, i) => <B key={i} p={[-4.0 + i * 0.36, y + 0.15, 5.9]} s={[0.28, 0.24, 0.3]} c={['#c8212a', '#f2b234', '#2f6f43', '#2f5a8a', '#c9822a', '#8a5aa0', '#f4ead6'][(i + j * 2) % 7]} />)}
    {[...Array(7)].map((_, i) => <B key={'r' + i} p={[1.8 + i * 0.36, y + 0.15, 5.9]} s={[0.28, 0.24, 0.3]} c={['#2f6f43', '#c9822a', '#c8212a', '#f4ead6', '#2f5a8a', '#f2b234', '#8a5aa0'][(i + j) % 7]} />)}</group>)}
  <B p={[0, 1.2, 5.62]} s={[1.8, 2.2, 0.06]} c="#cfc29a" />
  <Pic kind="tag" p={[-1.5, 1.5, 5.7]} w={0.8} k={tag} />
  {carts && <><Cart p={[0.2, 0, 7.4]} n={12} /><Cart p={[1.5, 0, 7.4]} n={6} /></>}
</group>);

// ---------- 7. NIGHT alley: lamp, thief with a sack ----------
export const Night: React.FC<{f: number; on: boolean}> = ({f, on}) => {
  const t = f / 30, sway = Math.sin(t * 4) * 0.04, x = on ? Math.min(1, t) : 0;
  return (<group position={[PZ.night, 0, 0]}>
    <Room wall="#1c2440" floor="#2a2f45" trim="#10162a" />
    {[...Array(8)].map((_, i) => <B key={i} p={[-3.9 + i * 1.1, 0.5 + (i % 3) * 0.9, 5.6]} s={[0.9, 0.3, 0.06]} c="#242d4e" />)}
    <B p={[-2.6, 1.6, 6.3]} s={[0.1, 3.2, 0.1]} c="#14182c" /><B p={[-2.3, 3.15, 6.3]} s={[0.7, 0.1, 0.1]} c="#14182c" /><Cyl p={[-2.0, 3.0, 6.3]} r={0.16} h={0.2} c="#fff2a8" basic />
    <Glass p={[-2.0, 1.5, 6.3]} s={[1.6, 3.0, 1.4]} c="#ffe9a0" o={0.1} />
    <Glass p={[-2.0, 0.02, 6.3]} s={[2.4, 0.03, 2.0]} c="#ffe9a0" o={0.28} />
    <B p={[3.4, 0.6, 5.9]} s={[1.0, 1.2, 0.6]} c="#3a3f55" />
    {/* the thief: striped top, mask, beanie, sack */}
    <group position={[1.0 - x * 0.35, 0 + Math.abs(sway), 7.0]} rotation={[0, -0.25, sway]}>
      <B p={[-0.1, 0.35, 0]} s={[0.14, 0.7, 0.16]} c="#10131f" /><B p={[0.1, 0.35, 0]} s={[0.14, 0.7, 0.16]} c="#10131f" />
      <B p={[0, 0.95, 0]} s={[0.46, 0.5, 0.26]} c="#2a2a30" />{[0.82, 0.98, 1.14].map((y) => <B key={y} p={[0, y, 0.001]} s={[0.47, 0.07, 0.27]} c="#f4ead6" />)}
      <B p={[0, 1.38, 0]} s={[0.32, 0.32, 0.3]} c="#e9d2b0" /><B p={[0, 1.4, 0.152]} s={[0.33, 0.1, 0.02]} c="#10131f" /><B p={[0, 1.58, 0]} s={[0.34, 0.14, 0.32]} c="#10131f" />
      <B p={[0.34, 0.6, -0.05]} s={[0.4, 0.5, 0.3]} c="#7a5a3a" /><B p={[0.34, 0.88, -0.05]} s={[0.14, 0.08, 0.14]} c="#7a5a3a" />
    </group>
    {/* coins hopping into the sack */}
    {on && [0, 1, 2, 3].map((i) => { const q = ((t * 1.1 + i * 0.25) % 1); return <Cyl key={i} p={[0.2 + i * 0.12 - q * 0.1, 0.4 + q * 1.1, 7.15]} r={0.07} h={0.02} c="#f2c744" rot={[Math.PI / 2, 0, 0]} basic />; })}
  </group>);
};

// ---------- confetti ----------
export const Confetti: React.FC<{f: number; x: number}> = ({f, x}) => (<group position={[x, 0, 6.6]}>
  {[...Array(36)].map((_, i) => { const a = (i * 97) % 100 / 100, b = (i * 53) % 100 / 100, c = (i * 31) % 100 / 100, t = f / 30, y = 3.4 - ((t * (1.0 + c * 0.5) + c * 3.4) % 3.4);
    return <B key={i} p={[(a - 0.5) * 3.6, y, (b - 0.5) * 1.0]} s={[0.08, 0.08, 0.02]} c={['#f2b234', '#c8212a', '#2f5a8a', '#3ddc84', '#fff'][i % 5]} />; })}
</group>);

// ---------- the world around the places: ground and a far skyline, so the camera travels over a real city between them ----------
export const World: React.FC = () => (<group>
  <B p={[0, -0.32, 14]} s={[300, 0.2, 60]} c="#9aa7a3" />
  {[...Array(46)].map((_, i) => { const x = -110 + i * 4.8, h = 5 + ((i * 37) % 11), w = 3 + ((i * 17) % 3);
    return <B key={i} p={[x, h / 2, -9 - (i % 3) * 3]} s={[w, h, 2.5]} c={['#b9c7d6', '#a7b8cc', '#c6d2de', '#9fb2c8'][i % 4]} />; })}
</group>);
