import {TOTAL, shotAt} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOTS} from './cards';
import {SHOT_START} from './timeline';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
const names = Object.keys(SHOTS);
const place = (name: string, lf: number): PersonP[] => {
  const r = SHOTS[name], P: PersonP[] = [];
  for (const pe of r.people) {
    let dx = pe.dx;
    if (pe.path) { const a = pe.path; dx = a[a.length - 1][1]; for (let i = 1; i < a.length; i++) if (lf <= a[i][0]) { const [f0, x0] = a[i - 1], [f1, x1] = a[i]; dx = x0 + (x1 - x0) * Math.max(0, (lf - f0) / (f1 - f0)); break; } }
    P.push({who: pe.who, p: [r.zone + dx, pe.dy ?? 0, pe.dz ?? 7.5], act: 'idle', expr: 'neutral', ...seq(lf, pe.acts as any), gaze: pe.view ? undefined : 'cam', ...(pe.view ? {view: pe.view, dir: pe.dir} : {}), ...(pe.az ? {az: pe.az} : {})} as PersonP);
  }
  return P;
};
/** the first 0.4 s of a shot into another place keeps the people where the camera still is (the whip then carries the view across) */
export const HOLD = 0;
export const prevOf = (name: string) => names[names.indexOf(name) - 1];
export function stage(f: number): Stage {
  const s = shotAt(f), pv = prevOf(s.name);
  const P = pv && s.lf < HOLD && SHOTS[pv].zone !== SHOTS[s.name].zone ? place(pv, SHOT_START[s.name] - SHOT_START[pv] + s.lf) : place(s.name, s.lf);
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0};
}
