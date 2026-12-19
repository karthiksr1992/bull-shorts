import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'indoor']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
/** dim room, strong vignette: the fire is the main light */
export const DEPTH = {fill: 1.6, sun: 1.5, vig: 0.12};
export const CAPTION_Y = 0.9;
/** horizontal 16:9 video */
export const ASPECT = 16 / 9;
/** the main word of every caption phrase is yellow */
export const CAPTION_HI = true;
