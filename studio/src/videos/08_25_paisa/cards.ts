// where each shot happens and who is in it (shared by stage / set / takes). Story order = object order.
export type V3 = [number, number, number];
export type Who = 'father' | 'son' | 'mother' | 'friend';
export type Row = {who: Who[]; card?: boolean};
export const SHOTS: Record<string, Row> = {
  hook: {who: ['father']}, coin: {who: ['father']}, saved: {who: ['father']}, old: {who: ['father'], card: true},
};
/** the father stands left of the hearth, facing the camera */
export const FATHER_P: V3 = [-0.35, 0, 7.5];
export const FATHER_OLD: V3 = [-2.0, 0, 7.5];
export const CARD_P: V3 = [0.55, 2.0, 6.2];
export const CARD_W = 1.5;
