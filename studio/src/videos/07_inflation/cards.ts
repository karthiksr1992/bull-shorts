// where each shot happens, who is in it, and its picture sign (shared by stage / set / takes)
import type {PicKind} from '../../engine/kits/finance/places';
import {PZ} from '../../engine/kits/finance/places';
export type V3 = [number, number, number];
export type Who = 'karan' | 'arjun';
type Row = {zone: number; who: Who[]; card?: PicKind; at: 'solo' | 'pair' | 'wall' | 'tower'; tower?: [number, number]};
const {home, street, bank, exch, time, market, night} = PZ;
/** order = story order */
export const SHOTS: Record<string, Row> = {
  jar: {zone: home, who: ['karan'], card: 'jar', at: 'pair'}, unseen: {zone: home, who: ['karan'], at: 'solo'},
  friends: {zone: street, who: ['karan', 'arjun'], at: 'wall'}, y2006: {zone: street, who: ['karan', 'arjun'], card: 'lakh06', at: 'wall'},
  safe: {zone: bank, who: ['karan'], at: 'solo'}, account: {zone: bank, who: ['karan'], card: 'pass', at: 'pair'}, three: {zone: bank, who: ['karan'], card: 'three', at: 'pair'},
  arjun: {zone: exch, who: ['arjun'], card: 'nifty', at: 'pair'},
  pass: {zone: time, who: ['karan', 'arjun'], card: 'years', at: 'wall'},
  prices: {zone: market, who: ['karan'], card: 'prices', at: 'pair'}, cost: {zone: market, who: ['karan'], card: 'thennow', at: 'pair'},
  karres: {zone: bank, who: ['karan'], card: 'k180', at: 'tower', tower: [1, 1.8]},
  bigger: {zone: market, who: ['karan'], card: 'half', at: 'wall'},
  arjres: {zone: exch, who: ['arjun'], card: 'a10', at: 'tower', tower: [1, 9.8]},
  notlose: {zone: bank, who: ['karan'], at: 'solo'}, power: {zone: bank, who: ['karan'], card: 'power', at: 'pair'},
  inflation: {zone: night, who: ['karan'], card: 'inflation', at: 'wall'}, thief: {zone: night, who: ['karan'], at: 'solo'},
  smart: {zone: home, who: ['karan'], card: 'safe', at: 'pair'}, slower: {zone: street, who: ['karan'], at: 'solo'},
  today: {zone: bank, who: ['karan', 'arjun'], card: 'saving', at: 'wall'}, tomorrow: {zone: exch, who: ['arjun'], card: 'investing', at: 'wall'},
  ask: {zone: time, who: ['karan', 'arjun'], card: 'ask', at: 'wall'}, end: {zone: exch, who: ['karan', 'arjun'], card: 'brand', at: 'wall'},
};
export const cardPos = (s: string): {p: V3; w: number} | null => {
  const r = SHOTS[s]; if (!r || !r.card) return null;
  if (r.at === 'wall') return {p: [r.zone, 2.3, 6.0], w: 0.95};
  if (r.at === 'tower') return {p: [r.zone - 0.05, 2.15, 6.0], w: 0.95};
  return {p: [r.zone + 0.45, 1.05, 7.4], w: 0.85};
};
export const TOWER_X = (zone: number) => zone + 0.8;
export const THIEF_BOX: V3 = [PZ.night + 0.8, 0.85, 7.0];
export {PZ};
