import {K, type Take, type Kick, type Whip, type Flash, type Props, type Size, type Setup, type Move} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, END_REAL} from './timeline';
import {SHOTS, CARD_P, CARD_W} from './cards';
export const PROPS: Props = {card: [CARD_P, [CARD_W / 2, CARD_W * 0.625, 0.02]]};
const names = Object.keys(SHOTS);
const len = (n: string) => (names[names.indexOf(n) + 1] ? R[names[names.indexOf(n) + 1]] : END_REAL) - R[n];
export const WHIPS: Whip[] = [];
const T = (n: string, keys: Setup[]): Take => ({name: n, keys});
/** hand-made takes for the opening (hearth) */
const OPEN: Take[] = [
  T('hook', [K(R.hook, ['father', 'pos:1.5,0.9,6.4,0.7'], 'FS', -8, 5, 36, {push: 1.0, sy: 0.1}),
    K(R.hook + Math.max(1.0, len('hook') * 0.55), ['father', 'pos:1.5,0.9,6.4,0.7'], 'FS', 7, 6, 36, {move: 'dolly', lead: 0.2, dur: Math.min(1.8, len('hook') * 0.45), push: 1.07, sy: 0.1})]),
  T('coin', [K(R.coin, ['arms:father', 'pos:1.5,0.8,6.4,0.7'], 'FS', 6, 7, 36, {push: 1.0, sy: 0.1}),
    K(R.coin + len('coin') * 0.55, ['arms:father', 'pos:1.5,0.8,6.4,0.7'], 'FS', -5, 8, 36, {move: 'arc', lead: 0.15, dur: Math.min(1.2, len('coin') * 0.4), push: 1.06, sy: 0.1})]),
  T('saved', [K(R.saved, ['father'], 'FS', -6, 4, 38, {push: 1.0, sy: 0.14}),
    K(R.saved + len('saved') * 0.5, ['father'], 'FS', 5, 4, 38, {move: 'dolly', lead: 0.2, dur: Math.min(1.8, len('saved') * 0.5), push: 1.15, sy: 0.14})]),
  T('old', [K(R.old, ['prop:card', 'father'], 'MS', -4, 4, 38, {push: 1.0}),
    K(R.old + len('old') * 0.5, ['prop:card', 'father'], 'MS', 5, 5, 36, {move: 'dolly', lead: 0.2, dur: Math.min(1.8, len('old') * 0.45), push: 1.05})]),
];
type Pat = {a: [Size, number, number, number]; b: [Size, number, number, number]; mv: Move; push: number};
/** camera moves that cycle through the story: orbit, dolly-in, pull-push, crane */
const PATS: Pat[] = [
  {a: ['FS', -10, 4, 38], b: ['FS', 12, 6, 38], mv: 'arc', push: 1.06},
  {a: ['FS', 8, 6, 40], b: ['FS', -6, 4, 36], mv: 'dolly', push: 1.07},
  {a: ['FS', 2, 5, 38], b: ['FS', 14, 8, 40], mv: 'pullpush', push: 1.04},
  {a: ['FS', -12, 3, 40], b: ['FS', 8, 8, 36], mv: 'arc', push: 1.06},
];
let wi = 0, pi = 0, last: Setup = OPEN[OPEN.length - 1].keys[OPEN[OPEN.length - 1].keys.length - 1];
const take = (n: string, i: number): Take => {
  const r = SHOTS[n], L = len(n), sub = r.sub ?? [...new Set(r.people.map((p) => p.who as string))];
  const many = sub.length >= 3 && !r.sub, p = PATS[pi++ % PATS.length], sy = 0.12, fix = r.size;
  const size = (z: Size): Size => fix ?? (many ? 'FS' : z);
  const prev = names[i - 1], cross = SHOTS[prev].zone !== r.zone;
  const keys: Setup[] = [];
  const a = (at: number, o: Partial<Setup>) => K(at, sub, size(p.a[0]), p.a[1], p.a[2], p.a[3] + (many ? 4 : 0), {push: p.push, sy, ...o});
  /** a change of place is a hard cut hidden behind a swish (whip pan + blur): the camera never flies through the other rooms, so no flash frames */
  keys.push(a(R[n], {}));
  void cross;   // place changes are plain hard cuts (swish whips caused 1-frame alternation)
  if (L >= 2.4) keys.push(K(R[n] + Math.max(0.9, L * 0.5), sub, size(p.b[0]), p.b[1], p.b[2], p.b[3] + (many ? 4 : 0), {move: p.mv, lead: 0.2, dur: Math.min(1.7, L * 0.42), push: p.push, sy}));
  last = keys[keys.length - 1];
  return {name: n, keys};
};
export const TAKES: Take[] = [...OPEN, ...names.slice(OPEN.length).map((n, j) => take(n, j + OPEN.length))];
export const KICKS: Kick[] = [];
export const FLASHES: Flash[] = [];
