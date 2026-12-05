import {garageSolids} from '../../engine/kits/garage/garage';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = garageSolids();
export const LOGIC_SOLIDS: Box[] = garageSolids().filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
