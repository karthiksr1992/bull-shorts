import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, END_REAL} from './timeline';
import {SHOTS, CARD_P, CARD_W} from './cards';
export const PROPS: Props = {card: [CARD_P, [CARD_W / 2, CARD_W * 0.625, 0.02]]};
const names = Object.keys(SHOTS);
const len = (n: string) => (names[names.indexOf(n) + 1] ? R[names[names.indexOf(n) + 1]] : END_REAL) - R[n];
const T = (n: string, keys: ReturnType<typeof K>[]): Take => ({name: n, keys});
export const TAKES: Take[] = [
  T('hook', [K(R.hook, ['father', 'pos:1.5,0.9,6.4,0.7'], 'FS', -8, 5, 36, {push: 1.0, sy: 0.1}),
    K(R.hook + Math.max(1.0, len('hook') * 0.55), ['father', 'pos:1.5,0.9,6.4,0.7'], 'FS', 7, 6, 36, {move: 'dolly', lead: 0.2, dur: Math.min(1.8, len('hook') * 0.45), push: 1.07, sy: 0.1})]),
  T('coin', [K(R.coin, ['arms:father', 'pos:1.5,0.8,6.4,0.7'], 'FS', 6, 7, 36, {push: 1.0, sy: 0.1}),
    K(R.coin + len('coin') * 0.55, ['arms:father', 'pos:1.5,0.8,6.4,0.7'], 'FS', -5, 8, 36, {move: 'arc', lead: 0.15, dur: Math.min(1.2, len('coin') * 0.4), push: 1.06, sy: 0.1})]),
  T('saved', [K(R.saved, ['father'], 'FS', -6, 4, 38, {push: 1.0, sy: 0.12}),
    K(R.saved + len('saved') * 0.5, ['father'], 'FS', 5, 4, 38, {move: 'dolly', lead: 0.2, dur: Math.min(1.8, len('saved') * 0.5), push: 1.22, sy: 0.12})]),
  T('old', [K(R.old, ['prop:card', 'father'], 'MS', -4, 4, 38, {push: 1.0}),
    K(R.old + len('old') * 0.5, ['prop:card', 'father'], 'MS', 5, 5, 36, {move: 'dolly', lead: 0.2, dur: Math.min(1.8, len('old') * 0.45), push: 1.05})]),
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
