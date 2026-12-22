import {K, type Take, type Kick, type Whip, type Flash, type Props, type Size, type Setup, type Move} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, END_REAL} from './timeline';
import {SHOTS, CARD_P, CARD_W} from './cards';
export const PROPS: Props = {card: [CARD_P, [CARD_W / 2, CARD_W * 0.625, 0.02]]};
const names = Object.keys(SHOTS);
const len = (n: string) => (names[names.indexOf(n) + 1] ? R[names[names.indexOf(n) + 1]] : END_REAL) - R[n];
export const WHIPS: Whip[] = [];
const T = (n: string, keys: Setup[]): Take => ({name: n, keys});
const OPEN: Take[] = [];
type Pat = {a: [Size, number, number, number]; b: [Size, number, number, number]; mv: Move; push: number};
/** camera moves that cycle through the story: orbit, dolly-in, pull-push, crane */
const PATS: Pat[] = [
  {a: ['FS', -10, 4, 38], b: ['FS', 12, 6, 38], mv: 'arc', push: 1.06},
  {a: ['FS', 8, 6, 40], b: ['FS', -6, 4, 36], mv: 'dolly', push: 1.07},
  {a: ['FS', 2, 5, 38], b: ['FS', 14, 8, 40], mv: 'pullpush', push: 1.04},
  {a: ['FS', -12, 3, 40], b: ['FS', 8, 8, 36], mv: 'arc', push: 1.06},
];
let wi = 0, pi = 0, last: Setup | null = null; void wi; void last;
const take = (n: string, i: number): Take => {
  const r = SHOTS[n], L = len(n), sub = r.sub ?? [...new Set(r.people.map((p) => p.who as string))];
  const many = sub.length >= 3 && !r.sub, p = PATS[pi++ % PATS.length], sy = 0.12, fix = r.size;
  const size = (z: Size): Size => fix ?? (many ? 'FS' : z);
  const prev = names[i - 1], cross = prev ? SHOTS[prev].zone !== r.zone : false;
  const keys: Setup[] = [];
  const a = (at: number, o: Partial<Setup>) => K(at, sub, size(p.a[0]), p.a[1], p.a[2], p.a[3] + (many ? 4 : 0), {push: 1, sy, ...o});
  /** a change of place is a hard cut hidden behind a swish (whip pan + blur): the camera never flies through the other rooms, so no flash frames */
  keys.push(a(R[n], {}));
  void cross;   // place changes are plain hard cuts (swish whips caused 1-frame alternation)
  if (false as boolean) keys.push(K(R[n] + Math.max(0.9, L * 0.5), sub, size(p.b[0]), p.b[1], p.b[2], p.b[3] + (many ? 4 : 0), {move: p.mv, lead: 0.2, dur: Math.min(1.7, L * 0.42), push: p.push, sy}));
  last = keys[keys.length - 1];
  return {name: n, keys};
};
export const TAKES: Take[] = [...OPEN, ...names.slice(OPEN.length).map((n, j) => take(n, j + OPEN.length))];
export const KICKS: Kick[] = [];
export const FLASHES: Flash[] = [];
