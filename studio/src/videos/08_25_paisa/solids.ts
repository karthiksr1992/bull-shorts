type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [[-4.5, 4.5, 0, 3.8, 5.4, 5.6, 'back wall'], [-4.5, -4.3, 0, 3.2, 5.5, 8.5, 'wall left'], [4.3, 4.5, 0, 3.2, 5.5, 8.5, 'wall right'],
  [0.75, 2.65, 0, 0.8, 5.6, 6.6, 'hearth']];
export const LOGIC_SOLIDS: Box[] = SOLIDS.filter((b) => b[2] < 1.0);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
