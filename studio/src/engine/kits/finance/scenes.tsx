// Sets for the "three friends" story: office, Rahul's room, bank, SIP room, a value tower, and picture "screens". Original low-poly art.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {B} from '../garage/scenes';

export const ZONE = {office: 0, rahul: 18, bank: -18, sip: 36};
type V3 = [number, number, number];
const plane = new THREE.PlaneGeometry(1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 24);
const cache = new Map<string, THREE.MeshToonMaterial>();
const mat = (c: string) => { let x = cache.get(c); if (!x) { x = new THREE.MeshToonMaterial({color: c}); cache.set(c, x); } return x; };
const Cyl: React.FC<{p: V3; r: number; h: number; c: string; rot?: V3}> = ({p, r, h, c, rot}) =>
  <mesh geometry={cyl} material={mat(c)} position={p} scale={[r, h, r]} rotation={rot ?? [0, 0, 0]} castShadow receiveShadow />;

const Room: React.FC<{wall: string; floor: string; trim: string}> = ({wall, floor, trim}) => (<group>
  <B p={[0, -0.1, 9]} s={[16, 0.2, 14]} c={floor} />
  <B p={[0, 1.9, 5.5]} s={[9, 3.8, 0.2]} c={wall} />
  <B p={[-4.4, 1.6, 7]} s={[0.2, 3.2, 3]} c={wall} />
  <B p={[4.4, 1.6, 7]} s={[0.2, 3.2, 3]} c={wall} />
  <B p={[0, 0.12, 5.63]} s={[9, 0.24, 0.06]} c={trim} />
</group>);
const Desk: React.FC<{x: number; c?: string}> = ({x, c = '#8a5a32'}) => (<group>
  <B p={[x, 0.72, 6.2]} s={[1.5, 0.08, 0.7]} c={c} />
  <B p={[x - 0.65, 0.36, 6.2]} s={[0.08, 0.72, 0.6]} c="#5c4430" /><B p={[x + 0.65, 0.36, 6.2]} s={[0.08, 0.72, 0.6]} c="#5c4430" />
  <B p={[x, 1.02, 6.3]} s={[0.62, 0.42, 0.05]} c="#2d3a4a" /><B p={[x, 1.02, 6.275]} s={[0.54, 0.34, 0.02]} c="#7fc4e8" /><B p={[x, 0.8, 6.3]} s={[0.1, 0.1, 0.06]} c="#2d3a4a" />
</group>);
export const Office: React.FC = () => (<group position={[ZONE.office, 0, 0]}>
  <Room wall="#c4d2e2" floor="#8c909c" trim="#5d6676" />
  <B p={[-0.1, 2.35, 5.63]} s={[1.9, 1.15, 0.06]} c="#9fd3f2" /><B p={[-0.1, 2.35, 5.68]} s={[0.06, 1.15, 0.04]} c="#5d6676" /><B p={[-0.1, 2.35, 5.68]} s={[1.9, 0.06, 0.04]} c="#5d6676" />
  <Desk x={-3.2} /><Desk x={3.2} c="#7a5a3a" />
  <B p={[-3.95, 0.5, 6.4]} s={[0.3, 0.3, 0.3]} c="#7a4a28" /><B p={[-3.95, 0.82, 6.4]} s={[0.4, 0.4, 0.4]} c="#4f9d63" />
  <Cyl p={[2.1, 2.7, 5.62]} r={0.3} h={0.05} c="#f4ead6" rot={[Math.PI / 2, 0, 0]} />
  <B p={[0, 1.0, 5.62]} s={[9, 0.5, 0.05]} c="#8fb0d4" />
  <B p={[-2.0, 2.0, 5.64]} s={[0.7, 0.9, 0.05]} c="#f2b234" /><B p={[-2.0, 2.0, 5.67]} s={[0.55, 0.75, 0.03]} c="#fbf3df" />
  <B p={[1.9, 2.0, 5.64]} s={[0.9, 0.6, 0.05]} c="#5b7fb5" /><B p={[1.9, 2.0, 5.67]} s={[0.75, 0.45, 0.03]} c="#fbf3df" />
  <B p={[3.9, 0.9, 6.0]} s={[0.5, 1.8, 0.5]} c="#6b7a8c" /><B p={[3.9, 1.9, 6.0]} s={[0.4, 0.1, 0.4]} c="#4f9d63" />
</group>);
export const RahulRoom: React.FC = () => (<group position={[ZONE.rahul, 0, 0]}>
  <Room wall="#b86a5a" floor="#6f5a4a" trim="#4a2f28" />
  <B p={[2.7, 0.4, 6.2]} s={[1.9, 0.45, 0.7]} c="#6b4a8a" /><B p={[2.7, 0.85, 5.9]} s={[1.9, 0.6, 0.2]} c="#59397a" />
  <B p={[-1.6, 1.9, 5.63]} s={[1.3, 0.8, 0.06]} c="#1f2430" /><B p={[-1.6, 1.9, 5.68]} s={[1.2, 0.7, 0.02]} c="#3b5f8a" />
  {/* motorcycle (parked on the left) */}
  <group position={[-3.0, 0, 6.6]}>
    <Cyl p={[-0.55, 0.3, 0]} r={0.3} h={0.1} c="#1c1c22" rot={[0, 0, Math.PI / 2]} /><Cyl p={[0.55, 0.3, 0]} r={0.3} h={0.1} c="#1c1c22" rot={[0, 0, Math.PI / 2]} />
    <B p={[0, 0.55, 0]} s={[0.9, 0.3, 0.28]} c="#c8212a" /><B p={[-0.15, 0.78, 0]} s={[0.5, 0.12, 0.26]} c="#2c2c34" /><B p={[0.5, 0.85, 0]} s={[0.06, 0.4, 0.4]} c="#9aa0a8" />
  </group>
</group>);
export const BankRoom: React.FC = () => (<group position={[ZONE.bank, 0, 0]}>
  <Room wall="#d8cfa8" floor="#8a8f7a" trim="#6a6a4a" />
  <B p={[2.4, 0.55, 6.1]} s={[2.4, 1.1, 0.5]} c="#7a5a3a" /><B p={[2.4, 1.6, 6.1]} s={[2.2, 0.9, 0.04]} c="#bfe4ee" /><B p={[2.4, 2.25, 6.1]} s={[2.4, 0.4, 0.2]} c="#2f5a8a" />
  <Cyl p={[-2.8, 1.4, 5.58]} r={0.85} h={0.12} c="#8a919c" rot={[Math.PI / 2, 0, 0]} /><Cyl p={[-2.8, 1.4, 5.5]} r={0.3} h={0.12} c="#c9cdd4" rot={[Math.PI / 2, 0, 0]} />
</group>);
export const SipRoom: React.FC = () => (<group position={[ZONE.sip, 0, 0]}>
  <Room wall="#a6d6b6" floor="#a3a98a" trim="#5f7a52" />
  <B p={[-2.2, 2.2, 5.63]} s={[1.5, 1.1, 0.06]} c="#bfe8f5" /><B p={[-2.2, 2.2, 5.68]} s={[0.06, 1.1, 0.04]} c="#5f7a52" />
  <B p={[3.7, 0.4, 6.2]} s={[0.5, 0.8, 0.5]} c="#7a4a28" /><B p={[3.7, 1.05, 6.2]} s={[0.8, 0.6, 0.6]} c="#4f9d63" />
</group>);

/** value tower: grey = money put in, green = growth; heights use a square-root scale (lakh). grow 0..1 reveals the growth part */
export const hOf = (lakh: number) => 0.17 * Math.sqrt(Math.max(0, lakh));
export const ValueTower: React.FC<{x: number; inv: number; val: number; grow?: number}> = ({x, inv, val, grow = 1}) => {
  const hi = hOf(inv), hg = Math.max(0, hOf(val) - hi) * grow;
  return (<group position={[x, 0, 6.6]}>
    <B p={[0, 0.03, 0]} s={[0.8, 0.06, 0.6]} c="#6b5a44" />
    <B p={[0, 0.06 + hi / 2, 0]} s={[0.55, hi, 0.4]} c="#9aa5ba" />
    {hg > 0.01 && <B p={[0, 0.06 + hi + hg / 2, 0]} s={[0.55, hg, 0.4]} c="#4f9d63" />}
    {hg > 0.01 && <B p={[0, 0.06 + hi + hg + 0.04, 0]} s={[0.6, 0.08, 0.45]} c="#f2b234" />}
  </group>);
};

export type CardKind = 'sms' | 'later' | 'bike' | 'phone' | 'loan' | 'grows' | 'passbook' | 'yr10' | 'first' | 'sip' | 'y5' | 'y10' | 'double' | 'nifty' | 'stand'
  | 'resarj' | 'reskar' | 'resrah' | 'score' | 'moral' | 'ask' | 'brand';
const draw = (kind: CardKind, k: number) => {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640; const g = c.getContext('2d')!;
  const T = (s: string, y: number, size: number, col = '#241726') => { g.fillStyle = col; g.font = `${size}px "Archivo Black", Impact, sans-serif`; g.textAlign = 'center'; g.fillText(s, 256, y, 470); };
  const band = (col: string, label: string) => { g.fillStyle = col; g.fillRect(0, 0, 512, 120); T(label, 78, 46, '#fff'); };
  const dark = kind === 'later' || kind === 'moral' || kind === 'brand' || kind === 'ask';
  g.fillStyle = dark ? '#1d3b34' : '#fbf3df'; g.fillRect(0, 0, 512, 640);
  g.strokeStyle = '#241726'; g.lineWidth = 18; g.strokeRect(0, 0, 512, 640);
  const bar = (x: number, w: number, h: number, col: string) => { g.fillStyle = col; g.fillRect(x, 560 - h, w, h); };
  switch (kind) {
    case 'sms': band('#2f5a8a', 'BANK ALERT'); T('SALARY', 220, 60); T('CREDITED', 290, 60); T('₹50,000', 430, 104, '#2f6f43'); T('every month · same for all', 540, 30, '#7a6d64'); break;
    case 'later': T('25', 300, 230, '#f2b234'); T('YEARS', 410, 90, '#fff'); T('LATER', 510, 90, '#fff'); break;
    case 'bike': band('#c8212a', 'NEW BIKE'); T('MOTORCYCLE', 230, 62); T('on EMI', 320, 80, '#c8212a'); T('₹6,000 / month', 440, 54); T('(example)', 560, 34, '#7a6d64'); break;
    case 'phone': band('#6b4a8a', 'NEW PHONE'); T('LATEST MODEL', 230, 56); T('on EMI', 320, 80, '#c8212a'); T('₹4,500 / month', 440, 54); T('(example)', 560, 34, '#7a6d64'); break;
    case 'loan': band('#a8443a', 'PERSONAL LOAN'); T('APPROVED', 240, 80, '#2f6f43'); T('for: HOLIDAY', 340, 56); T('₹2,00,000', 460, 76, '#c8212a'); T('(example)', 570, 34, '#7a6d64'); break;
    case 'grows': { band('#59397a', 'EVERY YEAR'); bar(90, 140, 120 + 120 * k, '#2f5a8a'); bar(282, 140, 120 + 270 * k, '#c8212a');
      g.fillStyle = '#241726'; g.font = '38px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center'; g.fillText('SALARY', 160, 612, 150); g.fillText('SPENDING', 352, 612, 160); break; }
    case 'passbook': band('#2f5a8a', 'SAVINGS ACCOUNT'); T('BALANCE', 210, 50); g.fillStyle = '#9a8f86'; for (let i = 0; i < 6; i++) g.fillRect(70 + i * 62, 480 - 22 - i * 4, 44, 22 + i * 4);
      T('just sitting there', 590, 38, '#7a6d64'); break;
    case 'yr10': band('#2f6f43', 'YEAR 10'); T('SIP STARTED', 230, 66); T('₹10,000', 370, 100, '#2f6f43'); T('every month', 460, 50); T('(10 years late)', 560, 36, '#c8212a'); break;
    case 'first': band('#2f6f43', 'PAY YOURSELF'); T('FIRST', 230, 110, '#2f6f43'); T('SALARY → SIP', 360, 56); T('then spend the rest', 450, 44, '#7a6d64'); T('✔', 575, 90, '#2f6f43'); break;
    case 'sip': band('#2f6f43', 'SIP'); T('₹10,000', 250, 110, '#2f6f43'); T('AUTO-DEBIT', 340, 56); T('on salary day', 410, 48, '#7a6d64');
      g.fillStyle = k > 0.3 ? '#2f6f43' : '#cfc8b8'; g.beginPath(); g.arc(256, 520, 62, 0, 7); g.fill(); T('✔', 548, 84, '#fff'); break;
    case 'y5': band('#2f5a8a', 'AFTER 5 YEARS'); T('PUT IN', 210, 48); T('₹6 LAKH', 290, 80); T('WORTH ABOUT', 400, 48, '#7a6d64'); T('₹8 LAKH', 500, 96, '#2f6f43'); T('(at 12% a year, example)', 590, 30, '#7a6d64'); break;
    case 'y10': band('#2f5a8a', 'AFTER 10 YEARS'); T('PUT IN', 210, 48); T('₹12 LAKH', 290, 80); T('WORTH ABOUT', 400, 48, '#7a6d64'); T('₹23 LAKH', 500, 96, '#2f6f43'); T('(at 12% a year, example)', 590, 30, '#7a6d64'); break;
    case 'double': T('NEARLY', 130, 64, '#fff'); T('2X', 300, 220, '#f2b234'); T('₹12 L → ₹23 L', 420, 56, '#fff'); T('returns earn returns', 520, 44, '#8fe39a'); break;
    case 'nifty': band('#241726', 'NIFTY 50 + DIVIDENDS'); T('ABOUT', 215, 48, '#7a6d64'); T('12%', 340, 150, '#2f6f43'); T('a year, on average', 410, 46); T('over the last 20 years', 470, 42); T('Past returns are not a promise', 580, 34, '#c8212a'); break;
    case 'stand': band('#241726', 'AFTER 25 YEARS'); T('WHERE THEY', 250, 62); T('STAND', 330, 100, '#c8212a'); T('(12% a year, example)', 470, 36, '#7a6d64'); T('Salary ₹50,000 · SIP ₹10,000', 560, 34, '#7a6d64'); break;
    case 'resarj': band('#2f6f43', 'ARJUN'); T('₹1.88', 300, 140, '#2f6f43'); T('CRORE', 400, 90, '#2f6f43'); T('put in only ₹30 lakh', 520, 44); T('(approx.)', 590, 32, '#7a6d64'); break;
    case 'reskar': band('#2f5a8a', 'KARAN'); T('₹50', 300, 150, '#2f5a8a'); T('LAKH', 400, 90, '#2f5a8a'); T('put in ₹18 lakh', 520, 44); T('started 10 years late', 590, 34, '#c8212a'); break;
    case 'resrah': band('#c8212a', 'RAHUL'); T('₹0', 330, 210, '#c8212a'); T('nothing invested', 430, 56); T('nothing grown', 500, 56); T('still paying EMIs', 590, 38, '#7a6d64'); break;
    case 'score': { band('#241726', 'AFTER 25 YEARS'); const v = [188, 50, 0], col = ['#2f6f43', '#2f5a8a', '#c8212a'], nm = ['ARJUN', 'KARAN', 'RAHUL'], tx = ['₹1.88 Cr', '₹50 L', '₹0'];
      v.forEach((q, i) => { const h = Math.max(6, (q / 188) * 360 * k); bar(40 + i * 150, 120, h, col[i]); g.fillStyle = '#241726'; g.font = '32px "Archivo Black", Impact, sans-serif'; g.textAlign = 'center';
        g.fillText(tx[i], 100 + i * 150, 548 - h, 140); g.fillText(nm[i], 100 + i * 150, 612, 140); }); break; }
    case 'moral': T('SALARY', 110, 56, '#fff'); T('decides what comes IN', 165, 38, '#8fe39a'); T('SPENDING', 290, 56, '#fff'); T('decides what STAYS', 345, 38, '#ff8a6a'); T('TIME', 470, 56, '#fff'); T('decides how much it GROWS', 525, 34, '#f2b234'); break;
    case 'ask': T('WORKING', 150, 72, '#fff'); T('FOR MONEY?', 230, 72, '#ff8a6a'); T('— or —', 330, 44, '#cfd8c8'); T('MONEY WORKING', 430, 58, '#fff'); T('FOR YOU?', 500, 80, '#8fe39a'); break;
    case 'brand': T('BULL', 190, 130, '#f2b234'); T('STOCKS', 310, 104, '#f2b234'); T('Learn. Invest. Grow.', 430, 44, '#fff'); g.fillStyle = '#c8212a'; g.fillRect(96, 490, 320, 90); T('SUBSCRIBE', 552, 44, '#fff'); break;
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
};
/** a picture screen standing in the scene; k (0..1) drives the animated parts */
export const Card: React.FC<{kind: CardKind; p: V3; w: number; k?: number}> = ({kind, p, w, k = 1}) => {
  const step = Math.round(k * 20) / 20;
  const m = useMemo(() => new THREE.MeshBasicMaterial({map: draw(kind, step), color: '#e8e4dc'}), [kind, step]);
  return <mesh geometry={plane} material={m} position={p} scale={[w, w * 1.25, 1]} />;
};
