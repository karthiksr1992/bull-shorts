import {K, type Take, type Kick, type Whip, type Flash, type Props, type Size} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
const H = 18, A = -18, M = 36;
export const PROPS: Props = {
  card: [[0.45, 1.05, 7.4], [0.45, 0.56, 0.02]],
  debt: [[1.35, 1.05, 7.4], [0.45, 0.56, 0.02]],
  house: [[H + 0.5, 0.65, 7.45], [0.45, 0.65, 0.2]],
  tower: [[M + 0.85, 1.4, 6.6], [0.45, 1.4, 0.25]],
  lakh: [[M + 0.45, 1.05, 7.4], [0.45, 0.56, 0.02]],
  frame: [[H + 0.45, 1.05, 7.4], [0.45, 0.56, 0.02]],
  sold: [[A - 0.4, 2.0, 6.2], [0.6, 0.75, 0.02]],
};
/** one person with a card beside them, whole hands in frame */
const pair = (shot: keyof typeof R, prop = 'card', size: Size = 'MS', az = 0) =>
  ({name: shot as string, keys: [K(R[shot], ['arms:wayne', 'prop:' + prop], size, az, 3, 38, {push: 1.05})]});
export const TAKES: Take[] = [
  {name: 'hook', why: 'he walks away; push in on "12 days"', keys: [
    K(R.hook, ['woz', 'jobs', 'wayne'], 'FS', 0, 6, 40, {push: 1.06}),
    K(T('hook', '12'), ['wayne', 'pos:1.5,0.75,7.5,0.65'], 'FS', 4, 3, 36, {move: 'pan', lead: 0.4, dur: 0.8, push: 1.02})]},
  {name: 'name', keys: [K(R.name, ['wayne', 'pos:0.4,0.8,7.5,0.75'], 'FS', -10, 4, 38, {push: 1.03})]},
  {name: 'jobs', keys: [
    K(R.jobs, ['jobs', 'wayne'], 'MS', 8, 4, 40, {push: 1.04}),
    K(T('jobs', 'Steve'), ['jobs', 'pos:-0.55,0.8,7.5,0.8'], 'FS', -12, 3, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.02})]},
  {name: 'year', keys: [K(R.year, ['woz', 'jobs', 'wayne'], 'FS', 0, 8, 42, {push: 1.12})]},
  pair('contract', 'card', 'MS', -6), pair('logo', 'card', 'MS', 6), pair('share'),
  {name: 'catch', keys: [K(R.catch, ['woz', 'jobs', 'wayne', 'prop:debt'], 'FS', 0, 6, 42, {push: 1.03})]},
  {name: 'steves', keys: [K(R.steves, ['woz', 'jobs'], 'FS', 8, 4, 40, {push: 1.04})]},
  pair('house', 'house'),
  {name: 'lose', keys: [K(R.lose, 'wayne', 'MCU', 6, 5, 36, {push: 1.14})]},
  pair('off'), pair('cheque', 'card', 'MS', -6),
  {name: 'grow', keys: [K(R.grow, ['woz', 'jobs', 'prop:tower'], 'FS', -8, 5, 46, {push: 1.0})]},
  pair('today', 'lakh'), pair('kept', 'frame', 'MS', 6),
  {name: 'mistake', keys: [K(R.mistake, ['wayne', 'man'], 'MS', 0, 4, 40, {push: 1.1})]},
  {name: 'auction', keys: [K(R.auction, ['preacher', 'shopper', 'rancher', 'prop:sold'], 'FS', 0, 6, 46, {push: 1.0})]},
  pair('only', 'card', 'FS'), pair('moral'), pair('end', 'card', 'MS', -4),
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
