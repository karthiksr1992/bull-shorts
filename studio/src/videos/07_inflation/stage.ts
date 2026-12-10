import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOTS} from './cards';
import {SHOT_START, OLD_TOTAL} from './timeline';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const names = Object.keys(SHOTS);
type Act = [number, string, string][];
/** what each person does in each shot: [local frame, act, expression] keys */
const ACT: Record<string, Partial<Record<'karan' | 'arjun', Act>>> = {
  jar: {karan: [[0, 'idle', 'neutral'], [14, 'present', 'worried']]}, unseen: {karan: [[0, 'idle', 'worried'], [24, 'shrug', 'worried']]},
  friends: {karan: [[0, 'idle', 'happy'], [8, 'wave', 'happy']], arjun: [[0, 'idle', 'happy'], [20, 'wave', 'happy']]},
  y2006: {karan: [[0, 'idle', 'happy'], [30, 'present', 'happy']], arjun: [[0, 'idle', 'happy'], [60, 'present', 'happy']]},
  safe: {karan: [[0, 'idle', 'neutral'], [16, 'idle', 'smug']]}, account: {karan: [[0, 'idle', 'neutral'], [12, 'present', 'neutral']]},
  three: {karan: [[0, 'idle', 'neutral'], [16, 'shrug', 'neutral']]},
  arjun: {arjun: [[0, 'idle', 'proud'], [14, 'present', 'proud']]},
  pass: {karan: [[0, 'idle', 'neutral'], [20, 'idle', 'worried']], arjun: [[0, 'idle', 'neutral'], [20, 'idle', 'neutral']]},
  prices: {karan: [[0, 'idle', 'neutral'], [18, 'present', 'surprised']]}, cost: {karan: [[0, 'idle', 'surprised'], [20, 'shrug', 'worried']]},
  karres: {karan: [[0, 'idle', 'neutral'], [40, 'present', 'happy']]}, bigger: {karan: [[0, 'idle', 'happy'], [40, 'slump', 'sad']]},
  arjres: {arjun: [[0, 'idle', 'surprised'], [20, 'cheer', 'happy']]},
  notlose: {karan: [[0, 'idle', 'sad'], [20, 'shrug', 'sad']]}, power: {karan: [[0, 'idle', 'sad'], [20, 'present', 'worried']]},
  inflation: {karan: [[0, 'idle', 'neutral'], [30, 'idle', 'surprised']]}, thief: {karan: [[0, 'idle', 'neutral'], [26, 'idle', 'surprised']]},
  smart: {karan: [[0, 'idle', 'smug'], [24, 'present', 'smug']]}, slower: {karan: [[0, 'idle', 'worried'], [20, 'present', 'worried']]},
  today: {karan: [[0, 'idle', 'neutral'], [20, 'present', 'neutral']], arjun: [[0, 'idle', 'happy'], [30, 'idle', 'happy']]},
  tomorrow: {arjun: [[0, 'idle', 'proud'], [20, 'present', 'proud']]},
  ask: {karan: [[0, 'idle', 'neutral'], [26, 'shrug', 'neutral']], arjun: [[0, 'idle', 'happy'], [10, 'present', 'happy']]},
  end: {karan: [[0, 'idle', 'happy'], [8, 'wave', 'happy']], arjun: [[0, 'idle', 'happy'], [20, 'wave', 'happy']]},
};
/** x of a person in the shot */
export const xOf = (name: string, who: 'karan' | 'arjun'): number => {
  const r = SHOTS[name], z = r.zone;
  if (r.who.length === 2) return who === 'karan' ? z - 0.5 : z + 0.5;
  if (r.at === 'tower') return z - 0.7;
  if (r.at === 'pair') return z - 0.5;
  if (name === 'bigger') return z - 1.0;
  if (name === 'slower') return z + 0.3;
  if (r.at === 'wall') return z - 0.1;
  return z - 0.2;
};
const place = (name: string, lf: number): PersonP[] => {
  const r = SHOTS[name], P: PersonP[] = [];
  for (const w of r.who) {
    const a = ACT[name]?.[w] ?? [[0, 'idle', 'neutral']];
    P.push({who: w, p: [xOf(name, w), 0, 7.5], act: 'idle', expr: 'neutral', ...seq(lf, a as any), gaze: 'cam'} as PersonP);
  }
  return P;
};
/** the first 0.4 s of a shot into another place keeps the people where the camera still is (the whip then carries the view across) */
export const HOLD = 12;
export const prevOf = (name: string) => names[names.indexOf(name) - 1];
export function stage(f: number): Stage {
  const s = shotAt(f);
  let P: PersonP[];
  const pv = prevOf(s.name);
  if (pv && s.lf < HOLD && SHOTS[pv].zone !== SHOTS[s.name].zone) P = place(pv, SHOT_START[s.name] - SHOT_START[pv] + s.lf);
  else P = place(s.name, s.lf);
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0};
}
void OLD_TOTAL;
