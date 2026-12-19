import {PZ2} from '../../engine/kits/story/places';
type Box = [number, number, number, number, number, number, string];
const {hearth, hut, study, yard, street, forge} = PZ2;
export const SOLIDS: Box[] = [[hearth - 11, hearth + 11, 0, 6.4, 5.4, 5.6, 'hearth back wall'], [hearth - 11, hearth - 10.8, 0, 6, 5.5, 16.3, 'hearth wall left'], [hearth + 10.8, hearth + 11, 0, 6, 5.5, 16.3, 'hearth wall right'],
  [hearth + 0.65, hearth + 2.35, 0, 0.45, 5.4, 7.15, 'stove'],
  [hut - 4, hut + 4, 0, 3.8, 5.4, 5.6, 'hut back wall'], [study - 9, study + 9, 0, 6, 5.4, 5.6, 'study back wall'], [yard - 12, yard + 12, 0, 4.5, 5.4, 5.6, 'yard back house'], [street - 13, street + 13, 0, 5.2, 5.4, 5.6, 'street back'], [forge - 10, forge + 10, 0, 6, 5.4, 5.6, 'forge back wall']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
