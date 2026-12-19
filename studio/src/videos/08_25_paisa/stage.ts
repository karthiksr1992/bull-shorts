import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOTS, FATHER_P, FATHER_OLD} from './cards';
import {SHOT_START} from './timeline';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
type Act = [number, string, string][];
/** what the father does in each shot: [local frame, act, expression] */
const ACT: Record<string, Act> = {
  hook: [[0, 'idle', 'neutral'], [10, 'hold', 'neutral']],
  coin: [[0, 'hold', 'neutral'], [9, 'drop', 'sad']],
  saved: [[0, 'idle', 'sad'], [20, 'idle', 'worried']],
  old: [[0, 'idle', 'neutral'], [30, 'idle', 'neutral']],
};
const place = (name: string, lf: number): PersonP[] => {
  const P: PersonP[] = [];
  for (const w of SHOTS[name].who) P.push({who: w, p: name === 'old' ? FATHER_OLD : FATHER_P, act: 'idle', expr: 'neutral', ...seq(lf, ACT[name] as any), gaze: 'cam'} as PersonP);
  return P;
};
export function stage(f: number): Stage {
  const s = shotAt(f);
  const P = place(s.name, s.lf);
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0};
}
void SHOT_START;
