import {garageSolids} from '../../engine/kits/garage/garage';
type Box = [number, number, number, number, number, number, string];
const room = (x: number, n: string): Box[] => [
  [x - 4.5, x + 4.5, 0, 3.8, 5.4, 5.6, n + ' back wall'], [x - 4.5, x - 4.3, 0, 3.2, 5.5, 8.5, n + ' wall left'], [x + 4.3, x + 4.5, 0, 3.2, 5.5, 8.5, n + ' wall right']];
export const SOLIDS: Box[] = [...garageSolids(), ...room(18, 'home'), ...room(-18, 'auction'), ...room(36, 'money')];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
