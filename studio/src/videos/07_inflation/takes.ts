import {K, type Take, type Kick, type Whip, type Flash, type Props, type Size, type Setup, type Move} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, END_REAL} from './timeline';
import {SHOTS, cardPos, TOWER_X, THIEF_BOX} from './cards';
import {xOf} from './stage';

export const PROPS: Props = {};
for (const n of Object.keys(SHOTS)) {
  const c = cardPos(n); if (c) PROPS['c_' + n] = [c.p, [c.w / 2, c.w * 0.625, 0.02]];
  const t = SHOTS[n].tower; if (t) PROPS['t_' + n] = [[TOWER_X(SHOTS[n].zone), 0.9, 6.6], [0.4, 0.9, 0.3]];
}
const names = Object.keys(SHOTS);
const len = (n: string) => (names[names.indexOf(n) + 1] ? R[names[names.indexOf(n) + 1]] : END_REAL) - R[n];
type Pat = {a: [Size, number, number, number]; b: [Size, number, number, number]; mv: Move; push: number};
/** camera moves that cycle through the video: orbit, dolly-in, pull-push, crane */
const PATS: Pat[] = [
  {a: ['MS', -10, 3, 38], b: ['MS', 12, 5, 38], mv: 'arc', push: 1.05},
  {a: ['FS', 8, 6, 42], b: ['MS', -6, 3, 38], mv: 'dolly', push: 1.04},
  {a: ['MS', 2, 3, 38], b: ['FS', 14, 7, 42], mv: 'pullpush', push: 1.03},
  {a: ['FS', -12, 2, 42], b: ['MS', 8, 8, 38], mv: 'arc', push: 1.05},
];
const subOf = (n: string): string[] => {
  const r = SHOTS[n], c = cardPos(n) ? ['prop:c_' + n] : [], z = r.zone;
  if (n === 'thief') return [`pos:${THIEF_BOX[0]},${THIEF_BOX[1]},${THIEF_BOX[2]},0.75`];
  if (n === 'inflation') return ['arms:karan', `pos:${THIEF_BOX[0]},${THIEF_BOX[1]},${THIEF_BOX[2]},0.6`, ...c];
  if (n === 'slower') return ['arms:karan', `pos:${z + 1.9},2.0,6.5,0.9`];
  if (n === 'bigger') return ['arms:karan', `pos:${z + 1.0},0.7,7.4,1.0`, ...c];
  if (n === 'prices') return ['arms:karan', `pos:${z - 1.5},1.5,5.7,0.5`, ...c];
  if (z === 0 && r.at === 'solo') return [r.who[0], 'pos:1.0,0.8,7.0,0.7'];
  if (r.who.length === 2) return [...r.who, ...c];
  if (r.at === 'tower') return ['arms:' + r.who[0], ...c, 'prop:t_' + n];
  if (r.at === 'solo') return [r.who[0], `pos:${xOf(n, r.who[0]) - 0.0},0.85,7.5,0.9`];
  return ['arms:' + r.who[0], ...c];
};
let pi = 0, last: Setup | null = null;
const take = (n: string, i: number): Take => {
  const r = SHOTS[n], L = len(n), sub = subOf(n), tall = r.at === 'tower' || r.at === 'solo' || n === 'slower';
  const p = PATS[pi++ % PATS.length];
  const size = (z: Size): Size => r.at === 'tower' ? 'FS' : r.who.length === 2 ? 'FS' : r.at === 'solo' ? 'FS' : z;
  const sy = tall ? 0.2 : 0.12, az0 = p.a[1], el0 = Math.max(p.a[2], r.at === 'tower' ? 7 : 3);
  const prev = names[i - 1], cross = prev && SHOTS[prev].zone !== r.zone && last;
  const keys: Setup[] = [];
  const a = (at: number, o: Partial<Setup>) => K(at, sub, size(p.a[0]), az0, el0, p.a[3] + (r.at === 'tower' ? 4 : 0), {push: p.push, sy, ...o});
  if (cross) {
    keys.push({...last!, at: R[n], move: undefined, lead: undefined, dur: undefined, settle: undefined});
    keys.push(a(R[n] + 0.34, {move: 'whip', lead: 0.3, dur: 0.38, blur: 13, push: 1.0}));
  } else keys.push(a(R[n], {}));
  if (L >= 2.4) keys.push(K(R[n] + Math.max(0.9, L * 0.5), sub, size(p.b[0]), p.b[1], Math.max(p.b[2], r.at === 'tower' ? 7 : 3), p.b[3] + (r.at === 'tower' ? 4 : 0),
    {move: p.mv, lead: 0.2, dur: Math.min(1.7, L * 0.42), push: p.push, sy}));
  last = keys[keys.length - 1];
  return {name: n, keys};
};
export const TAKES: Take[] = names.map(take);
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
