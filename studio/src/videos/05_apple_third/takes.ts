import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'he walks away; push in on "twelve days"', keys: [
    K(R.hook, ['woz', 'jobs', 'wayne'], 'FS', 0, 6, 40, {push: 1.06}),
    K(T('hook', 'twelve'), 'wayne', 'MCU', 4, 3, 36, {move: 'pan', lead: 0.4, dur: 0.8, push: 1.08})]},
  {name: 'name', why: 'meet Wayne', keys: [K(R.name, 'arms:wayne', 'MS', -10, 4, 38, {push: 1.1})]},
  {name: 'jobs', why: 'arc to Jobs', keys: [
    K(R.jobs, ['jobs', 'wayne'], 'MS', 8, 4, 40, {push: 1.04}),
    K(T('jobs', 'Steve'), 'arms:jobs', 'MS', -12, 3, 38, {move: 'arc', lead: 0.3, dur: 0.8, push: 1.07})]},
  {name: 'year', why: 'three founders', keys: [K(R.year, ['woz', 'jobs', 'wayne'], 'MS', 0, 8, 42, {push: 1.08})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
