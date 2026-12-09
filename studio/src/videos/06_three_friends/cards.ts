// where each shot happens, who is in it, and its picture screen (shared by stage / set / takes)
import type {CardKind} from '../../engine/kits/finance/scenes';
export const O = 0, H = 18, A = -18, M = 36;
export type V3 = [number, number, number];
/** zone centre, picture kind, card position, card width */
type Row = {zone: number; card?: CardKind; at?: 'pair' | 'group' | 'tower'};
export const SHOTS: Record<string, Row> = {
  hook: {zone: O, at: 'group'}, office: {zone: O, card: 'sms', at: 'group'}, later: {zone: O, card: 'later', at: 'group'},
  rahul: {zone: H}, bike: {zone: H, card: 'bike'}, phone: {zone: H, card: 'phone'}, loan: {zone: H, card: 'loan'}, grows: {zone: H, card: 'grows'},
  karan: {zone: A}, bank: {zone: A, card: 'passbook'}, yr10: {zone: A, card: 'yr10'},
  arjun: {zone: M}, first: {zone: M, card: 'first'}, sip: {zone: M, card: 'sip'}, rest: {zone: M},
  y5: {zone: M, card: 'y5', at: 'tower'}, y10: {zone: M, card: 'y10', at: 'tower'}, double: {zone: M, card: 'double', at: 'tower'},
  nifty: {zone: M, card: 'nifty'}, stand: {zone: O, card: 'stand', at: 'group'},
  arjres: {zone: M, card: 'resarj', at: 'tower'}, karres: {zone: A, card: 'reskar', at: 'tower'}, same: {zone: O, card: 'score', at: 'group'},
  rahres: {zone: H, card: 'resrah', at: 'tower'}, moral: {zone: M, card: 'moral'}, ask: {zone: M, card: 'ask'}, end: {zone: M, card: 'brand'},
};
export const cardPos = (s: string): {p: V3; w: number} | null => {
  const r = SHOTS[s]; if (!r || !r.card) return null;
  if (r.at === 'group') return {p: [r.zone, 2.15, 6.0], w: 0.95};
  if (r.at === 'tower') return {p: [r.zone - 0.05, 2.15, 6.0], w: 0.95};
  return {p: [r.zone + 0.45, 1.05, 7.4], w: 0.85};
};
/** value towers: shot -> [zone, invested lakh, worth lakh, grow-in kind] */
export const TOWERS: Record<string, [number, number, number]> = {
  rahres: [H, 0, 0], y5: [M, 6, 8], y10: [M, 12, 23], double: [M, 12, 23], arjres: [M, 30, 188], karres: [A, 18, 50],
};
export const TOWER_X = (zone: number) => zone + 0.8;
