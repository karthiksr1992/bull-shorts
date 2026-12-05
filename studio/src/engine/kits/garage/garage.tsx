// 1970s garage workshop: original low-poly toon set. Open front (+z, camera side), back wall at z=5.6.
import React from 'react';
import * as THREE from 'three';
const box = new THREE.BoxGeometry(1, 1, 1);
const cache = new Map<string, THREE.MeshToonMaterial>();
const m = (c: string) => { let x = cache.get(c); if (!x) { x = new THREE.MeshToonMaterial({color: c}); cache.set(c, x); } return x; };
const B: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string}> = ({p, s, c}) =>
  <mesh geometry={box} material={m(c)} position={p} scale={s} castShadow receiveShadow />;
export const Garage: React.FC = () => (
  <group>
    <B p={[0, -0.1, 9]} s={[16, 0.2, 14]} c="#b8a98f" />
    <B p={[0, 1.9, 5.5]} s={[9, 3.8, 0.2]} c="#e8d8b0" />
    <B p={[-4.4, 1.6, 7]} s={[0.2, 3.2, 3]} c="#d9c394" />
    <B p={[4.4, 1.6, 7]} s={[0.2, 3.2, 3]} c="#d9c394" />
    {/* rolled-up garage door */}
    <B p={[0, 3.25, 5.75]} s={[9, 0.35, 0.3]} c="#3f8a86" />
    {/* pegboard with tools */}
    <B p={[-1.7, 1.75, 5.64]} s={[2.0, 1.1, 0.06]} c="#b08850" />
    {[-2.4, -1.95, -1.5, -1.05].map((x, i) => <group key={x}>
      <B p={[x, 1.7, 5.71]} s={[0.07, 0.55, 0.05]} c={i % 2 ? '#c8432a' : '#3d4a66'} />
      <B p={[x, 2.02, 5.71]} s={[0.22, 0.12, 0.06]} c="#5c5e6c" />
    </group>)}
    {/* workbench */}
    <B p={[-1.7, 0.72, 6.0]} s={[2.4, 0.1, 0.65]} c="#8a5a32" />
    {[-2.8, -0.6].map((x) => <B key={x} p={[x, 0.34, 6.0]} s={[0.1, 0.68, 0.55]} c="#6b5240" />)}
    {/* circuit board, soldering box, old screen */}
    <B p={[-2.3, 0.79, 6.05]} s={[0.55, 0.04, 0.4]} c="#2f6f73" />
    {[-2.45, -2.3, -2.15].map((x) => <B key={x} p={[x, 0.84, 6.05]} s={[0.08, 0.06, 0.1]} c="#241726" />)}
    <B p={[-1.1, 0.99, 5.95]} s={[0.5, 0.42, 0.4]} c="#d9cdb4" />
    <B p={[-1.1, 1.0, 6.16]} s={[0.36, 0.28, 0.02]} c="#2d4036" />
    {/* shelves and cartons */}
    {[1.2, 1.9, 2.6].map((y) => <B key={y} p={[1.9, y, 5.75]} s={[2.2, 0.07, 0.35]} c="#7a3b22" />)}
    {[[1.1, 1.42, '#d0532f'], [1.7, 1.4, '#f2b234'], [2.5, 1.44, '#5b7fb5'], [1.3, 2.12, '#3f9a8c'], [2.2, 2.14, '#c79a5c'], [2.7, 2.1, '#a8443a']].map(([x, y, c], i) =>
      <B key={i} p={[x as number, y as number, 5.8]} s={[0.45, 0.36, 0.28]} c={c as string} />)}
    <B p={[3.3, 0.35, 6.1]} s={[0.8, 0.7, 0.6]} c="#c79a5c" />
  </group>
);
export const garageSolids = (): [number, number, number, number, number, number, string][] => [
  [-4.5, 4.5, 0, 3.8, 5.4, 5.6, 'back wall'], [-2.9, -0.5, 0, 0.8, 5.68, 6.33, 'workbench'], [2.9, 3.7, 0, 0.7, 5.8, 6.4, 'crate'],
  [-4.5, -4.3, 0, 3.2, 5.5, 8.5, 'wall left'], [4.3, 4.5, 0, 3.2, 5.5, 8.5, 'wall right'],
];
