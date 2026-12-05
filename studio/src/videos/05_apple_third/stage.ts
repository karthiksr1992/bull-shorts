import {TOTAL, shotAt, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const H = 18, A = -18, M = 36;   // zone centres: home, auction room, money tower
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  const jobs: V3 = [-1.2, 0, 7.1], woz: V3 = [-2.2, 0, 7.0];
  const add = (who: PersonP['who'], x: number, o: Partial<PersonP> = {}, z = 7.5) => P.push({who, p: [x, 0, z], act: 'idle', expr: 'neutral', ...o});
  switch (s.name) {
    case 'hook': {
      const u = cl((lf - 8) / 100), x = -0.1 + 1.7 * u, walking = u > 0 && u < 1;
      add('wayne', x, {act: walking ? 'walk' : 'idle', expr: 'worried', pace: 1.3});
      P.push({who: 'jobs', p: jobs, act: 'idle', expr: 'surprised', gaze: [x, 1, 7.5]});
      P.push({who: 'woz', p: woz, act: 'idle', expr: 'surprised', gaze: [x, 1, 7.5]});
      break;
    }
    case 'name': add('wayne', 0.4, {...seq(lf, [[0, 'idle', 'neutral'], [20, 'wave', 'happy']]), gaze: 'cam'}); break;
    case 'jobs':
      add('wayne', 0.55, {expr: 'happy'});
      add('jobs', -0.55, {...seq(lf, [[0, 'idle', 'happy'], [36, 'present', 'proud']]), gaze: 'cam'});
      break;
    case 'year':
      add('woz', -1.05, {expr: 'happy'}, 7.4); add('jobs', 0, {act: 'talk', talk: true, expr: 'happy'}); add('wayne', 1.05, {}, 7.4);
      break;
    case 'contract': add('wayne', -0.5, {...seq(lf, [[0, 'idle', 'neutral'], [18, 'present', 'happy']])}); break;
    case 'logo': add('wayne', -0.5, {...seq(lf, [[0, 'present', 'proud']])}); break;
    case 'share': add('wayne', -0.5, {act: 'idle', expr: 'happy', gaze: 'cam'}); break;
    case 'catch':
      add('woz', -1.05, {expr: 'worried'}, 7.4); add('jobs', -0.35, {expr: 'worried'}); add('wayne', 0.35, {...seq(lf, [[0, 'idle', 'surprised'], [60, 'idle', 'worried']])});
      break;
    case 'steves': add('woz', -0.55, {...seq(lf, [[0, 'shrug', 'happy']])}); add('jobs', 0.55, {...seq(lf, [[0, 'shrug', 'happy']])}); break;
    case 'house': add('wayne', H - 0.4, {...seq(lf, [[0, 'idle', 'neutral'], [16, 'present', 'worried']])}); break;
    case 'lose': add('wayne', H, {...seq(lf, [[0, 'idle', 'worried'], [8, 'slump', 'worried']])}); break;
    case 'off': add('wayne', -0.5, {expr: 'worried', gaze: [0.55, 1.1, 7.5]}); break;
    case 'cheque': add('wayne', -0.5, {...seq(lf, [[0, 'idle', 'neutral'], [20, 'present', 'happy']])}); break;
    case 'grow': add('jobs', M - 0.55, {...seq(lf, [[0, 'idle', 'happy'], [30, 'cheer', 'happy']])}); add('woz', M - 1.35, {expr: 'surprised'}, 7.3); break;
    case 'today': add('wayne', M - 0.55, {expr: 'surprised', gaze: 'cam'}); break;
    case 'kept': add('wayne', H - 0.5, {...seq(lf, [[0, 'idle', 'neutral'], [66, 'present', 'happy']])}); break;
    case 'mistake':
      add('wayne', H - 0.65, {...seq(lf, [[0, 'idle', 'neutral'], [45, 'idle', 'worried']])});
      add('man', H + 0.65, {...seq(lf, [[0, 'idle', 'happy'], [30, 'present', 'happy']])});
      break;
    case 'auction':
      add('preacher', A - 1.25, {act: 'talk', talk: true, expr: 'happy'});
      add('shopper', A + 0.25, {...seq(lf, [[0, 'idle', 'neutral'], [20, 'wave', 'happy']])}, 7.3);
      add('rancher', A + 1.15, {...seq(lf, [[0, 'idle', 'surprised'], [95, 'cheer', 'happy']])}, 7.3);
      break;
    case 'only': add('wayne', -0.5, {...seq(lf, [[0, 'idle', 'worried'], [40, 'slump', 'worried']])}); break;
    case 'moral': add('wayne', -0.5, {...seq(lf, [[0, 'idle', 'neutral'], [50, 'present', 'happy']]), gaze: 'cam'}); break;
    default: add('wayne', -0.55, {...seq(lf, [[0, 'idle', 'happy'], [20, 'wave', 'happy']]), gaze: 'cam'});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0};
}
