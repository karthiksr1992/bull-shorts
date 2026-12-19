// where each shot happens and who is in it (shared by stage / set / takes). Story order = object order.
import type {Size} from '../../engine/camera/takes_api';
import {PZ2} from '../../engine/kits/story/places';
export type V3 = [number, number, number];
export type Who = 'father' | 'son' | 'mother' | 'friend' | 'young' | 'baby' | 'kid' | 'man' | 'youngwoman';
export type Act = [number, string, string][];
/** one person: x offset from the place centre, what they do ([local frame, act, expression]), optional walk path [[local frame, dx], ...] */
export type Pe = {who: Who; dx: number; dz?: number; acts: Act; path?: [number, number][]};
export type Row = {zone: number; people: Pe[]; card?: boolean; size?: Size; fov?: number; sy?: number};
const {hearth, hut, study, yard} = PZ2;
const idle = (e: string): Act => [[0, 'idle', e]];
export const SHOTS: Record<string, Row> = {
  hook: {zone: hearth, people: [{who: 'father', dx: 0.2, acts: [[0, 'idle', 'neutral'], [10, 'hold', 'neutral']]}]},
  coin: {zone: hearth, people: [{who: 'father', dx: 0.2, acts: [[0, 'hold', 'neutral'], [9, 'drop', 'sad']]}]},
  saved: {zone: hearth, people: [{who: 'father', dx: 0.2, acts: [[0, 'idle', 'sad'], [20, 'idle', 'worried']]}]},
  old: {zone: hearth, card: true, people: [{who: 'father', dx: -2.3, acts: idle('neutral')}]},
  poor: {zone: hut, people: [{who: 'man', dx: -1.6, acts: [[0, 'idle', 'sad'], [30, 'shrug', 'sad']]}, {who: 'kid', dx: -0.1, acts: [[0, 'idle', 'neutral'], [20, 'idle', 'sad']]}, {who: 'mother', dx: 1.4, acts: [[0, 'idle', 'sad'], [40, 'idle', 'worried']]}]},
  parents: {zone: hut, people: [{who: 'man', dx: -1.0, acts: [[0, 'idle', 'worried'], [14, 'present', 'worried']]}, {who: 'mother', dx: 0.6, acts: [[0, 'idle', 'sad'], [30, 'shrug', 'sad']]}, {who: 'kid', dx: 2.0, acts: idle('sad')}]},
  refuse: {zone: hut, people: [{who: 'kid', dx: 0.0, acts: [[0, 'idle', 'sad'], [24, 'proud', 'angry']]}]},
  study: {zone: study, people: [{who: 'young', dx: -0.3, acts: [[0, 'idle', 'neutral'], [16, 'think', 'neutral']]}]},
  work: {zone: yard, people: [{who: 'young', dx: -2.5, acts: [[0, 'walk', 'tired']], path: [[0, -2.5], [60, 1.5]]}]},
  comfort: {zone: study, people: [{who: 'young', dx: -0.3, acts: [[0, 'idle', 'tired'], [20, 'tired', 'tired']]}]},
  paid: {zone: yard, people: [{who: 'young', dx: -0.4, acts: [[0, 'idle', 'surprised'], [14, 'cheer', 'happy']]}]},
  rich: {zone: yard, people: [{who: 'man', dx: -1.2, acts: [[0, 'idle', 'happy'], [20, 'cheer', 'happy']]}, {who: 'young', dx: 0.2, acts: [[0, 'idle', 'happy'], [10, 'present', 'happy']]}, {who: 'mother', dx: 1.5, acts: [[0, 'idle', 'happy'], [30, 'wave', 'happy']]}]},
  married: {zone: hearth, people: [{who: 'young', dx: -0.7, acts: [[0, 'idle', 'happy'], [20, 'present', 'happy']]}, {who: 'youngwoman', dx: 0.7, acts: [[0, 'idle', 'happy'], [30, 'wave', 'happy']]}]},
  love: {zone: hearth, people: [{who: 'young', dx: -1.0, acts: [[0, 'idle', 'happy'], [24, 'present', 'proud']]}, {who: 'baby', dx: 0.0, acts: idle('happy')}, {who: 'youngwoman', dx: 1.0, acts: [[0, 'idle', 'happy'], [30, 'present', 'happy']]}]},
  worry: {zone: hearth, people: [{who: 'father', dx: 0.4, acts: [[0, 'idle', 'worried'], [30, 'think', 'worried']]}]},
};
export const CARD_P: V3 = [-0.3, 2.0, 6.2];
export const CARD_W = 1.5;
export const FATHER_P: V3 = [0.2, 0, 7.5];
