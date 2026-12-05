// Placeholder word timings (no voice yet).
export const FPS = 30;
export const OLD_TOTAL = 300;
export const WORDS: [string, number, number][] = [['He', 0.1, 0.27], ['walked', 0.27, 0.61], ['away', 0.61, 0.87], ['from', 0.87, 1.13], ['ten', 1.13, 1.34], ['percent', 1.34, 1.73], ['of', 1.73, 1.9], ['Apple', 1.9, 2.2], ['after', 2.2, 2.5], ['just', 2.5, 2.76], ['twelve', 2.76, 3.1], ['days.', 3.1, 3.4], ['His', 3.7, 3.93], ['name', 3.93, 4.22], ['was', 4.22, 4.45], ['Ronald', 4.45, 4.83], ['Wayne.', 4.83, 5.2], ['He', 5.6, 5.8], ['worked', 5.8, 6.21], ['with', 6.21, 6.52], ['a', 6.52, 6.67], ['young', 6.67, 7.03], ['man', 7.03, 7.28], ['called', 7.28, 7.69], ['Steve', 7.69, 8.04], ['Jobs.', 8.04, 8.4], ['In', 8.7, 9.1], ['1976,', 9.1, 9.8]];
export const CAPS: [number, number][] = [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13], [14, 15], [16, 16], [17, 18], [19, 20], [21, 22], [23, 24], [25, 25], [26, 27]];
export const SHOT_START: Record<string, number> = {hook: 0, name: 106, jobs: 164, year: 256};
export const SHOT_REAL: Record<string, number> = {hook: 0, name: 3.55, jobs: 5.45, year: 8.55};
export const WORDS_REAL = WORDS;
export const END_REAL = 10.0;
export const VOICE_END = 10.0;
export const WARP: [number, number][] = [[0, 0], [10, 10]];
export const warp = (t: number) => t;
