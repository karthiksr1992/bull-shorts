import {TOTAL, shotAt, cl} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {SHOTS, O} from './cards';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
type W = 'rahul' | 'karan' | 'arjun';
export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], row = SHOTS[s.name] ?? {zone: O};
  const z = row.zone, pair = !!row.card && row.at !== 'group', tower = row.at === 'tower';
  const x1 = tower ? z - 1.0 : pair ? z - 0.5 : z - 0.2;   // one person, beside the screen
  const add = (who: W, x: number, o: Partial<PersonP> = {}, zz = 7.5) => P.push({who, p: [x, 0, zz], act: 'idle', expr: 'neutral', ...o});
  const group = (o: Partial<Record<W, Partial<PersonP>>> = {}) => {
    add('rahul', z - 0.85, {expr: 'happy', gaze: 'cam', ...o.rahul}, 7.4); add('karan', z, {expr: 'happy', gaze: 'cam', ...o.karan}); add('arjun', z + 0.85, {expr: 'happy', gaze: 'cam', ...o.arjun}, 7.4);
  };
  switch (s.name) {
    case 'hook': group({rahul: seq(lf, [[0, 'idle', 'happy'], [10, 'wave', 'happy']]), arjun: seq(lf, [[0, 'idle', 'happy'], [18, 'wave', 'happy']])}); break;
    case 'office': group(); break;
    case 'later': group({rahul: {expr: 'neutral'}, karan: {expr: 'neutral'}, arjun: {expr: 'neutral'}}); break;
    case 'stand': group({rahul: {expr: 'worried'}, karan: {expr: 'neutral'}, arjun: {...seq(lf, [[0, 'idle', 'happy'], [30, 'cheer', 'happy']])}}); break;
    case 'same': group({rahul: {expr: 'worried'}, karan: {expr: 'neutral'}, arjun: {expr: 'happy'}}); break;
    case 'rahul': add('rahul', x1, {...seq(lf, [[0, 'idle', 'happy'], [12, 'present', 'smug']]), gaze: 'cam'}); break;
    case 'bike': add('rahul', x1, {...seq(lf, [[0, 'idle', 'happy'], [16, 'present', 'happy']])}); break;
    case 'phone': add('rahul', x1, {...seq(lf, [[0, 'idle', 'happy'], [10, 'present', 'smug']])}); break;
    case 'loan': add('rahul', x1, {...seq(lf, [[0, 'idle', 'happy'], [30, 'shrug', 'worried']])}); break;
    case 'grows': add('rahul', x1, {...seq(lf, [[0, 'idle', 'neutral'], [40, 'present', 'worried']])}); break;
    case 'rahres': add('rahul', x1, {...seq(lf, [[0, 'idle', 'worried'], [40, 'slump', 'sad']])}); break;
    case 'karan': add('karan', x1, {...seq(lf, [[0, 'idle', 'neutral'], [14, 'present', 'neutral']]), gaze: 'cam'}); break;
    case 'bank': add('karan', x1, {...seq(lf, [[0, 'idle', 'neutral'], [18, 'present', 'neutral']])}); break;
    case 'yr10': add('karan', x1, {...seq(lf, [[0, 'idle', 'worried'], [30, 'present', 'happy']])}); break;
    case 'karres': add('karan', x1, {...seq(lf, [[0, 'idle', 'neutral'], [60, 'present', 'happy']])}); break;
    case 'arjun': add('arjun', x1, {...seq(lf, [[0, 'idle', 'happy'], [10, 'present', 'proud']]), gaze: 'cam'}); break;
    case 'first': add('arjun', x1, {...seq(lf, [[0, 'idle', 'proud'], [10, 'present', 'proud']])}); break;
    case 'sip': add('arjun', x1, {...seq(lf, [[0, 'idle', 'happy'], [20, 'present', 'happy']])}); break;
    case 'rest': add('arjun', x1, {...seq(lf, [[0, 'idle', 'happy'], [10, 'shrug', 'happy']]), gaze: 'cam'}); break;
    case 'y5': case 'y10': add('arjun', x1, {...seq(lf, [[0, 'idle', 'happy'], [20, 'present', 'happy']])}); break;
    case 'double': add('arjun', x1, {...seq(lf, [[0, 'idle', 'surprised'], [24, 'cheer', 'happy']])}); break;
    case 'arjres': add('arjun', x1, {...seq(lf, [[0, 'idle', 'surprised'], [40, 'cheer', 'happy']])}); break;
    case 'nifty': add('arjun', x1, {...seq(lf, [[0, 'idle', 'neutral'], [20, 'present', 'neutral']])}); break;
    case 'moral': add('arjun', x1, {...seq(lf, [[0, 'idle', 'neutral'], [30, 'present', 'proud']]), gaze: 'cam'}); break;
    case 'ask': add('arjun', x1, {...seq(lf, [[0, 'idle', 'neutral'], [20, 'present', 'happy']]), gaze: 'cam'}); break;
    default: add('arjun', x1, {...seq(lf, [[0, 'idle', 'happy'], [20, 'wave', 'happy']]), gaze: 'cam'});
  }
  autoGaze(P, []);
  void cl;
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 10, nStoryCars: 0};
}
