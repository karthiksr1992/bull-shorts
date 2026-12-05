import {TOTAL, shotAt, cl, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [];
  const jobs: V3 = [-1.2, 0, 7.1], woz: V3 = [-2.2, 0, 7.0];
  switch (s.name) {
    case 'hook': {
      // Wayne walks across and away from the two founders: the rig turns him side-on and steps the legs
      const u = cl((lf - 8) / 90), x = -0.1 + 1.7 * u, walking = u > 0 && u < 1;
      P.push({who: 'wayne', p: [x, 0, 7.5], act: walking ? 'walk' : 'idle', expr: 'worried', pace: 1.3});
      P.push({who: 'jobs', p: jobs, act: 'idle', expr: 'surprised', gaze: [x, 1, 7.5]});
      P.push({who: 'woz', p: woz, act: 'idle', expr: 'surprised', gaze: [x, 1, 7.5]});
      break;
    }
    case 'name':
      P.push({who: 'wayne', p: [0.4, 0, 7.5], ...seq(lf, [[0, 'idle', 'neutral'], [20, 'wave', 'happy']]), gaze: 'cam'});
      break;
    case 'jobs':
      P.push({who: 'wayne', p: [0.4, 0, 7.5], act: 'idle', expr: 'happy'});
      P.push({who: 'jobs', p: [-0.5, 0, 7.5], ...seq(lf, [[0, 'idle', 'happy'], [45, 'present', 'proud']]), gaze: 'cam'});
      break;
    default:
      P.push({who: 'woz', p: [-1.0, 0, 7.4], act: 'idle', expr: 'happy'});
      P.push({who: 'jobs', p: [0.0, 0, 7.5], ...seq(lf, [[0, 'talk', 'happy']]), talk: true});
      P.push({who: 'wayne', p: [1.0, 0, 7.4], act: 'idle', expr: 'neutral'});
  }
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0};
}
