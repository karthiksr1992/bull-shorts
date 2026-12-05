// TEMPLATE light story: [start seconds, 'day' | 'golden' | 'workshop'] and an optional practical-lit interior.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [25.74, 'golden'], [28.42, 'day'], [42.58, 'golden'], [50.92, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
/** more depth in the garage: less fill (darker shadows), a little more sun, darker corners */
export const DEPTH = {fill: 0.62, sun: 1.08, vig: 0.5};
/** captions sit a little lower so hanging hands stay clear of them */
export const CAPTION_Y = 0.78;
