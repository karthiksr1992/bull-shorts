type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[-11, 11, 0, 6.4, 5.4, 5.6, 'back wall'], [-11, -10.8, 0, 6, 5.5, 16.3, 'wall left'], [10.8, 11, 0, 6, 5.5, 16.3, 'wall right'],
  [0.65, 2.35, 0, 0.45, 5.4, 7.15, 'stove']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
