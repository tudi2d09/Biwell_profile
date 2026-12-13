import * as THREE from 'three';
import { edgeTable, triTable } from 'three/examples/jsm/objects/MarchingCubes.js';

// Rimpang jahe: gabungan halus beberapa kapsul, diubah jadi mesh sekali saat mulai.
const LOBES = [
  // ax, ay, az, bx, by, bz, ra, rb
  [-1.15, -0.1, 0, 0.1, 0.02, 0.05, 0.36, 0.42],
  [0.1, 0.02, 0.05, 1.12, 0.22, 0, 0.42, 0.3],
  [-0.62, 0.02, 0, -0.86, 0.74, 0.1, 0.3, 0.2],
  [0.18, 0.12, 0, 0.12, 0.86, -0.08, 0.31, 0.22],
  [0.62, 0.0, 0.05, 0.94, -0.62, 0.12, 0.27, 0.18],
  [-0.4, -0.12, 0.1, -0.52, -0.6, 0.18, 0.24, 0.17],
  [0.86, 0.22, 0, 1.06, 0.72, 0.02, 0.2, 0.14],
];
// Bidang potong di ujung kiri, memperlihatkan daging kuning.
const CUT = new THREE.Vector3(-0.95, 0.12, 0.28).normalize();
const CUT_D = 1.08;

function hash(x, y, z) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x, y, z) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  const s = (t) => t * t * (3 - 2 * t);
  const fx = s(x - ix), fy = s(y - iy), fz = s(z - iz);
  const l = (a, b, t) => a + (b - a) * t;
  const c = (a, b, d) => hash(ix + a, iy + b, iz + d);
  return l(
    l(l(c(0, 0, 0), c(1, 0, 0), fx), l(c(0, 1, 0), c(1, 1, 0), fx), fy),
    l(l(c(0, 0, 1), c(1, 0, 1), fx), l(c(0, 1, 1), c(1, 1, 1), fx), fy), fz);
}

function field(x, y, z, info) {
  let d = 9;
  let best = 9;
  for (let i = 0; i < LOBES.length; i++) {
    const L = LOBES[i];
    const bx = L[3] - L[0], by = L[4] - L[1], bz = L[5] - L[2];
    const px = x - L[0], py = y - L[1], pz = z - L[2];
    const len2 = bx * bx + by * by + bz * bz;
    const t = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / len2));
    const along = t * Math.sqrt(len2);
    const r = L[6] + (L[7] - L[6]) * t + 0.008 * Math.sin(along * 46 + i);
    const di = Math.hypot(px - bx * t, py - by * t, pz - bz * t) - r;
    if (di < best) {
      best = di;
      if (info) info.along = along + i * 0.37;
    }
    const k = 0.13;
    const h = Math.max(k - Math.abs(d - di), 0) / k;
    d = Math.min(d, di) - h * h * k * 0.25;
  }
  d += (noise(x * 4, y * 4, z * 4) - 0.5) * 0.06;
  const cut = x * CUT.x + y * CUT.y + z * CUT.z - CUT_D;
  if (info) info.cut = cut > d;
  return Math.max(d, cut);
}

function buildGeometry() {
  const n = [60, 44, 27];
  const min = [-1.65, -0.95, -0.62];
  const size = [3.2, 2.2, 1.3];
  const step = size.map((s, i) => s / (n[i] - 1));
  const at = (i, j, k) => i + n[0] * (j + n[1] * k);
  const f = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++)
    for (let j = 0; j < n[1]; j++)
      for (let i = 0; i < n[0]; i++)
        f[at(i, j, k)] = -field(min[0] + i * step[0], min[1] + j * step[1], min[2] + k * step[2]);

  // Titik di rusuk yang sama dipakai bersama, jadi warna dan normal cukup dihitung sekali.
  const positions = [];
  const index = [];
  const shared = new Map();
  const E = new Uint32Array(12);
  const corner = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]];
  const bit = [1, 2, 8, 4, 16, 32, 128, 64];
  const edge = [[0, 1], [1, 3], [2, 3], [0, 2], [4, 5], [5, 7], [6, 7], [4, 6], [0, 4], [1, 5], [3, 7], [2, 6]];
  const v = new Float32Array(8);
  for (let k = 0; k < n[2] - 1; k++)
    for (let j = 0; j < n[1] - 1; j++)
      for (let i = 0; i < n[0] - 1; i++) {
        let idx = 0;
        for (let c = 0; c < 8; c++) {
          v[c] = f[at(i + corner[c][0], j + corner[c][1], k + corner[c][2])];
          if (v[c] < 0) idx |= bit[c];
        }
        const bits = edgeTable[idx];
        if (!bits) continue;
        for (let e = 0; e < 12; e++) {
          if (!(bits & (1 << e))) continue;
          const [a, b] = edge[e];
          const ca = corner[a], cb = corner[b];
          const axis = cb[0] !== ca[0] ? 0 : cb[1] !== ca[1] ? 1 : 2;
          const id = at(i + ca[0], j + ca[1], k + ca[2]) * 3 + axis;
          let vertex = shared.get(id);
          if (vertex === undefined) {
            const t = v[a] / (v[a] - v[b]);
            vertex = positions.length / 3;
            positions.push(
              min[0] + (i + ca[0] + (cb[0] - ca[0]) * t) * step[0],
              min[1] + (j + ca[1] + (cb[1] - ca[1]) * t) * step[1],
              min[2] + (k + ca[2] + (cb[2] - ca[2]) * t) * step[2],
            );
            shared.set(id, vertex);
          }
          E[e] = vertex;
        }
        for (let q = idx << 4; triTable[q] !== -1; q += 3)
          index.push(E[triTable[q]], E[triTable[q + 1]], E[triTable[q + 2]]);
      }

  const normals = new Float32Array(positions.length);
  const colors = new Float32Array(positions.length);
  const skin = new THREE.Color('#c4873f');
  const pale = new THREE.Color('#e0b06a');
  const ring = new THREE.Color('#6f3f14');
  const flesh = new THREE.Color('#ffd95e');
  const fibre = new THREE.Color('#eeb02c');
  const col = new THREE.Color();
  const info = {};
  const h = 0.006;
  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i], y = positions[i + 1], z = positions[i + 2];
    const d = field(x, y, z, info);
    let nx = field(x + h, y, z) - d, ny = field(x, y + h, z) - d, nz = field(x, y, z + h) - d;
    const l = Math.hypot(nx, ny, nz) || 1;
    normals[i] = nx / l;
    normals[i + 1] = ny / l;
    normals[i + 2] = nz / l;
    if (info.cut) {
      col.copy(flesh).lerp(fibre, 0.7 * noise(y * 26, z * 26, 3));
    } else {
      const s = Math.sin(info.along * 46);
      col.copy(skin).lerp(pale, noise(x * 5, y * 5, z * 5));
      col.lerp(ring, Math.pow(Math.max(0, -s), 5) * 0.75 * noise(x * 7, y * 7, z * 7));
      col.lerp(ring, 0.16 * noise(x * 30, y * 30, z * 30));
    }
    colors[i] = col.r;
    colors[i + 1] = col.g;
    colors[i + 2] = col.b;
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.setIndex(index);
  return g;
}

export function makeGinger(env) {
  return new THREE.Mesh(
    buildGeometry(),
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.72,
      envMap: env.studio,
      envMapIntensity: 1,
      side: THREE.DoubleSide,
    }),
  );
}
