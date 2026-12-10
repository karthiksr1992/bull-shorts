import {PZ} from '../../engine/kits/finance/places';
type Box = [number, number, number, number, number, number, string];
const room = (x: number, n: string): Box[] => [
  [x - 4.5, x + 4.5, 0, 3.8, 5.4, 5.6, n + ' back wall'], [x - 4.5, x - 4.3, 0, 3.2, 5.5, 8.5, n + ' wall left'], [x + 4.3, x + 4.5, 0, 3.2, 5.5, 8.5, n + ' wall right']];
export const SOLIDS: Box[] = Object.entries(PZ).flatMap(([n, x]) => room(x, n)).filter((b) => !/street wall (left|right)/.test(b[6]));
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
