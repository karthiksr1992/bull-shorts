import {K, type Take, type Kick, type Whip, type Flash, type Props, type Size, type Setup, type Move} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, END_REAL} from './timeline';
import {SHOTS, TOWERS, TOWER_X, cardPos} from './cards';
import {hOf} from '../../engine/kits/finance/scenes';

export const PROPS: Props = {};
for (const n of Object.keys(SHOTS)) {
  const c = cardPos(n); if (c) PROPS['c_' + n] = [c.p, [c.w / 2, c.w * 0.625, 0.02]];
  const t = TOWERS[n]; if (t) { const h = hOf(t[2]) + 0.2; PROPS['t_' + n] = [[TOWER_X(t[0]), 0.06 + h / 2, 6.6], [0.4, h / 2, 0.3]]; }
}
const names = Object.keys(R);
const len = (n: string) => (names[names.indexOf(n) + 1] ? R[names[names.indexOf(n) + 1]] : END_REAL) - R[n];
const WHO: Record<string, string> = {rahul: 'rahul', bike: 'rahul', phone: 'rahul', loan: 'rahul', grows: 'rahul', rahres: 'rahul',
  karan: 'karan', bank: 'karan', yr10: 'karan', karres: 'karan'};
const whoOf = (n: string) => WHO[n] ?? 'arjun';
type Pat = {a: [Size, number, number, number]; b: [Size, number, number, number]; mv: Move; push: number};
/** camera moves that cycle through the video: orbit, dolly-in, pull-push, crane */
const PATS: Pat[] = [
  {a: ['MS', -10, 3, 38], b: ['MS', 12, 5, 38], mv: 'arc', push: 1.05},
  {a: ['FS', 8, 6, 42], b: ['MS', -6, 3, 38], mv: 'dolly', push: 1.04},
  {a: ['MS', 2, 3, 38], b: ['FS', 14, 7, 42], mv: 'pullpush', push: 1.03},
  {a: ['FS', -12, 2, 42], b: ['MS', 8, 8, 38], mv: 'arc', push: 1.05},
];
let pi = 0;
const take = (n: string): Take => {
  const row = SHOTS[n], L = len(n), who = whoOf(n), group = row.at === 'group', tw = !!TOWERS[n] && row.at === 'tower';
  const card = cardPos(n) ? ['prop:c_' + n] : [];
  const solo = !group && !card.length;
  const sub = (_single: boolean): string[] => group ? ['rahul', 'karan', 'arjun', ...card] : tw ? ['arms:' + who, ...card, ...(TOWERS[n] ? ['prop:t_' + n] : [])]
    : card.length ? ['arms:' + who, ...card] : [who, `pos:${row.zone - 0.2},0.85,7.5,0.9`];
  const p = PATS[pi++ % PATS.length];
  const fixSize = (z: Size): Size => tw ? 'FS' : group ? 'MS' : card.length ? z : 'FS';
  const k0: Setup = K(R[n], sub(true), fixSize(p.a[0]), p.a[1], p.a[2], p.a[3] + (tw ? 4 : 0), {push: p.push, sy: tw || solo ? 0.2 : 0});
  const keys: Setup[] = [k0];
  if (L >= 2.6) keys.push(K(R[n] + L * 0.45, sub(true), fixSize(p.b[0]), p.b[1], p.b[2], p.b[3] + (tw ? 4 : 0), {move: p.mv, lead: 0.2, dur: Math.min(1.7, L * 0.4), push: p.push, sy: tw || solo ? 0.2 : 0}));
  return {name: n, keys};
};
export const TAKES: Take[] = names.map(take);
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
