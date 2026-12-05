// Extra sets for the Wayne story: home, auction room, money tower, and the picture cards. All original low-poly art.
import React, {useMemo} from 'react';
import * as THREE from 'three';

export const ZONE = {garage: 0, home: 18, auction: -18, money: 36};
const box = new THREE.BoxGeometry(1, 1, 1), plane = new THREE.PlaneGeometry(1, 1);
const cache = new Map<string, THREE.MeshToonMaterial>();
const m = (c: string) => { let x = cache.get(c); if (!x) { x = new THREE.MeshToonMaterial({color: c}); cache.set(c, x); } return x; };
type V3 = [number, number, number];
export const B: React.FC<{p: V3; s: V3; c: string}> = ({p, s, c}) => <mesh geometry={box} material={m(c)} position={p} scale={s} castShadow receiveShadow />;

const Room: React.FC<{wall: string; floor: string; trim: string}> = ({wall, floor, trim}) => (<group>
  <B p={[0, -0.1, 9]} s={[16, 0.2, 14]} c={floor} />
  <B p={[0, 1.9, 5.5]} s={[9, 3.8, 0.2]} c={wall} />
  <B p={[-4.4, 1.6, 7]} s={[0.2, 3.2, 3]} c={wall} />
  <B p={[4.4, 1.6, 7]} s={[0.2, 3.2, 3]} c={wall} />
  <B p={[0, 0.12, 5.63]} s={[9, 0.24, 0.06]} c={trim} />
</group>);

export const Home: React.FC = () => (<group position={[ZONE.home, 0, 0]}>
  <Room wall="#a9776a" floor="#7d5c45" trim="#5a3a2c" />
  {/* window, picture, sofa, lamp */}
  <B p={[-1.8, 2.1, 5.63]} s={[1.3, 1.1, 0.06]} c="#f2b56a" />
  <B p={[-1.8, 2.1, 5.68]} s={[0.06, 1.1, 0.04]} c="#5a3a2c" />
  <B p={[1.6, 2.2, 5.63]} s={[0.8, 0.6, 0.06]} c="#e8d8b0" />
  <B p={[1.8, 0.4, 6.1]} s={[1.9, 0.45, 0.65]} c="#3f6f73" />
  <B p={[1.8, 0.85, 5.8]} s={[1.9, 0.6, 0.2]} c="#356064" />
  <B p={[-3.1, 0.75, 6.0]} s={[0.07, 1.5, 0.07]} c="#3b2c28" />
  <B p={[-3.1, 1.6, 6.0]} s={[0.55, 0.35, 0.45]} c="#ffd08a" />
</group>);

export const Auction: React.FC = () => (<group position={[ZONE.auction, 0, 0]}>
  <Room wall="#6f3f4a" floor="#8a6a4c" trim="#3d242c" />
  {[-3, -1.5, 1.5, 3].map((x) => <B key={x} p={[x, 1.9, 5.65]} s={[0.35, 3.4, 0.1]} c="#8a2f3c" />)}
  {/* auctioneer's stand */}
  <B p={[-1.25, 0.4, 7.85]} s={[0.7, 0.8, 0.35]} c="#7a4a28" />
  <B p={[-1.25, 0.83, 7.85]} s={[0.82, 0.07, 0.45]} c="#c79a5c" />
</group>);

export const MoneyTower: React.FC<{grow: number}> = ({grow}) => {
  const n = Math.max(1, Math.round(grow * 30));
  return (<group position={[ZONE.money, 0, 0]}>
    <Room wall="#8fb6d9" floor="#9aa37a" trim="#5f7a52" />
    {Array.from({length: n}, (_, i) => <group key={i}>
      <B p={[0.85 + (i % 2 ? 0.03 : -0.03), 0.05 + i * 0.095, 6.6]} s={[0.75, 0.085, 0.45]} c={i % 3 ? '#4f9d63' : '#6dbb78'} />
      <B p={[0.85 + (i % 2 ? 0.03 : -0.03), 0.05 + i * 0.095, 6.84]} s={[0.18, 0.09, 0.02]} c="#f2d68a" />
    </group>)}
  </group>);
};

export type CardKind = 'contract' | 'logo' | 'pie' | 'names' | 'cheque' | 'lakh' | 'frame' | 'empty' | 'sold' | 'moral' | 'brand' | 'debt';
const draw = (kind: CardKind, k: number) => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640; const g = c.getContext('2d')!;
  const T = (s: string, y: number, size: number, col = '#241726') => { g.fillStyle = col; g.font = `${size}px "Archivo Black", Impact, sans-serif`; g.textAlign = 'center'; g.fillText(s, 256, y, 470); };
  const lines = (from: number, n: number) => { g.fillStyle = '#9a8f86'; for (let i = 0; i < n; i++) g.fillRect(60, from + i * 38, i % 3 === 2 ? 270 : 392, 10); };
  const dark = kind === 'brand' || kind === 'moral';
  g.fillStyle = dark ? '#1d3b34' : '#fbf3df'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = kind === 'frame' || kind === 'empty' ? '#a9752f' : '#241726'; g.lineWidth = kind === 'frame' || kind === 'empty' ? 56 : 18; g.strokeRect(0, 0, 512, 640);
  if (kind === 'contract' || kind === 'frame') { T('PARTNERSHIP', 100, 46); T('AGREEMENT', 155, 46); lines(205, 9); T('1976', 590, 44, '#a8443a'); }
  if (kind === 'logo') { T('FIRST LOGO', 90, 48); g.fillStyle = '#7a4a28'; g.fillRect(232, 360, 48, 170);
    g.fillStyle = '#4f9d63'; for (const [x, y, r] of [[256, 270, 135], [160, 320, 85], [352, 320, 85]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.fillStyle = '#d0532f'; for (const [x, y] of [[200, 240], [305, 215], [260, 320], [340, 320], [170, 330]]) { g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); }
    T('(sketch)', 590, 32, '#7a6d64'); }
  if (kind === 'pie') { T('HIS SHARE', 90, 52); g.fillStyle = '#9aa7c2'; g.beginPath(); g.arc(256, 340, 190, 0, 7); g.fill();
    g.fillStyle = '#d0532f'; g.beginPath(); g.moveTo(256, 340); g.arc(256, 340, 190, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.1 * k); g.fill(); T('10%', 600, 76, '#d0532f'); }
  if (kind === 'names') { T('PARTNERS', 100, 52); T('Steve Jobs', 240, 48); T('Steve Wozniak', 350, 48); T('Ronald Wayne', 470, 48);
    g.fillStyle = '#c8212a'; g.fillRect(60, 448, 392 * k, 16); T('DAY 12', 580, 52, '#c8212a'); }
  if (kind === 'cheque') { T('CHEQUE', 120, 66); lines(190, 2); T('about', 370, 40, '#7a6d64'); T('₹75,000', 470, 82, '#2f6f43'); lines(540, 1); }
  if (kind === 'debt') { T('COMPANY', 130, 56); T('DEBTS', 230, 96, '#c8212a'); lines(300, 3); T('PARTNERS PAY', 540, 46); }
  if (kind === 'lakh') { T('10% TODAY', 120, 56); T('₹40', 310, 150, '#2f6f43'); T('LAKH CRORE+', 430, 56, '#2f6f43'); T('(approx.)', 560, 36, '#7a6d64'); }
  if (kind === 'sold') { T('SOLD', 160, 120, '#c8212a'); T('₹23', 370, 150, '#2f6f43'); T('CRORE', 480, 80, '#2f6f43'); T('2026 · approx.', 575, 38, '#7a6d64'); }
  if (kind === 'empty') { T('?', 390, 220, '#b5a896'); }
  if (kind === 'moral') { T("DON'T JUST", 150, 54, '#fff'); T('COUNT THE', 220, 54, '#fff'); T('LOSS.', 310, 90, '#ff8a6a'); T('COUNT THE', 430, 54, '#fff'); T('GAIN.', 530, 90, '#8fe39a'); }
  if (kind === 'brand') { T('BULL', 190, 130, '#f2b234'); T('STOCKS', 310, 104, '#f2b234'); T('Learn. Invest. Grow.', 430, 44, '#fff'); g.fillStyle = '#c8212a'; g.fillRect(96, 490, 320, 90); T('SUBSCRIBE', 552, 44, '#fff'); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
/** a picture card standing in the scene; k (0..1) drives the pie slice / strike line */
export const Card: React.FC<{kind: CardKind; p: V3; w: number; k?: number}> = ({kind, p, w, k = 1}) => {
  const step = Math.round(k * 20) / 20;
  const mat = useMemo(() => new THREE.MeshBasicMaterial({map: draw(kind, step), color: '#e8e4dc'}), [kind, step]);
  return <mesh geometry={plane} material={mat} position={p} scale={[w, w * 1.25, 1]} />;
};
