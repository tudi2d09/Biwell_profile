import * as THREE from 'three';

// Muka potongan jeruk digambar sekali oleh GPU ke tekstur, lalu dipakai ulang.
const bakeFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uSegments;
  uniform float uSeed;
  uniform vec3 uRind;
  uniform vec3 uPith;
  uniform vec3 uMembrane;
  uniform vec3 uPulpDark;
  uniform vec3 uPulpLight;
  uniform float uHeight;

  vec2 hash2(vec2 p) {
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return fract(sin(p + uSeed) * 43758.5453);
  }
  float hash1(float n) { return fract(sin(n * 91.7 + uSeed) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash2(i).x, hash2(i + vec2(1, 0)).x, f.x), mix(hash2(i + vec2(0, 1)).x, hash2(i + vec2(1, 1)).x, f.x), f.y);
  }
  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }
  // Jarak ke sel terdekat dan ke tepi sel.
  vec3 cells(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    float d1 = 9.0, d2 = 9.0, id = 0.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = hash2(i + g);
      float d = length(g + o * 0.9 - f);
      if (d < d1) { d2 = d1; d1 = d; id = hash2(i + g + 7.0).x; } else if (d < d2) d2 = d;
    }
    return vec3(d1, d2 - d1, id);
  }

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = atan(p.y, p.x);
    float wob = 0.012 * sin(a * 3.0 + uSeed) + 0.02 * (vnoise(p * 3.0) - 0.5);

    float sector = 6.2831853 / uSegments;
    float k = floor(a / sector);
    // Sekat digeser sedikit agar tiap juring tidak seragam.
    float jl = (hash1(mod(k, uSegments)) - 0.5) * 0.28;
    float jr = (hash1(mod(k + 1.0, uSegments)) - 0.5) * 0.28;
    float s = a / sector - k;
    float left = s - jl * 0.5;
    float right = 1.0 + jr * 0.5 - s;
    float side = min(left, right) * sector * r;

    float d = smin(side - 0.013, 0.865 + wob - r, 0.11);
    d = smin(d, r - 0.085, 0.07);
    float seg = smoothstep(0.0, 0.016, d);

    vec2 q = vec2((s + k * 3.0) * (5.2 + 2.0 * r), r * 5.6 + 0.25 * sin(s * 6.0) + k * 5.0);
    vec3 c = cells(q);
    float bulge = smoothstep(0.0, 0.5, c.y);
    float grain = vnoise(vec2(a * 34.0, r * 9.0));

    vec3 pulp = mix(uPulpLight, uPulpDark, 0.25 + 0.75 * bulge * (0.55 + 0.45 * c.z));
    pulp = mix(pulp, uPulpLight, 0.3 * grain * smoothstep(0.5, 0.0, r));
    pulp = mix(pulp, uPulpLight, 0.55 * (1.0 - smoothstep(0.0, 0.06, d)));
    pulp *= 0.94 + 0.12 * c.z;

    float pithEdge = smoothstep(0.86, 0.9, r - wob);
    vec3 base = mix(uMembrane, uPith, pithEdge);
    base *= 0.97 + 0.05 * vnoise(p * 40.0);
    vec3 col = mix(base, pulp, seg);
    float rind = smoothstep(0.944, 0.966, r + 0.008 * vnoise(p * 26.0));
    col = mix(col, uRind, rind);

    float height = mix(0.55, 0.36 + 0.5 * bulge * (0.7 + 0.3 * c.z), seg) - 0.2 * (1.0 - smoothstep(0.0, 0.03, abs(d)));
    height = mix(height, 0.6, pithEdge);
    gl_FragColor = uHeight > 0.5 ? vec4(vec3(height), 1.0) : vec4(col, 1.0);
  }
`;

function bake(renderer, params, height) {
  const size = height ? 512 : 1024;
  const target = new THREE.WebGLRenderTarget(size, size, {
    type: THREE.HalfFloatType,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
    depthBuffer: false,
  });
  target.texture.anisotropy = 8;
  const lin = (hex) => ({ value: new THREE.Color(hex) });
  const material = new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: bakeFragment,
    uniforms: {
      uSegments: { value: params.segments },
      uSeed: { value: params.seed },
      uRind: lin(params.rind),
      uPith: lin(params.pith),
      uMembrane: lin(params.membrane),
      uPulpDark: lin(params.pulpDark),
      uPulpLight: lin(params.pulpLight),
      uHeight: { value: height ? 1 : 0 },
    },
  });
  const scene = new THREE.Scene();
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
  renderer.setRenderTarget(target);
  renderer.render(scene, new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1));
  renderer.setRenderTarget(null);
  material.dispose();
  return target.texture;
}

// Pori kulit jeruk.
function poreTexture() {
  const s = 256;
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const g = c.getContext('2d');
  g.fillStyle = '#bbb';
  g.fillRect(0, 0, s, s);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 620; i++) {
    const x = rnd() * s;
    const y = rnd() * s;
    const r = 2 + rnd() * 3.4;
    for (const dx of [-s, 0, s]) for (const dy of [-s, 0, s]) {
      const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r);
      gr.addColorStop(0, 'rgba(60,60,60,.75)');
      gr.addColorStop(1, 'rgba(120,120,120,0)');
      g.fillStyle = gr;
      g.fillRect(x + dx - r, y + dy - r, r * 2, r * 2);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

const FRUIT = {
  orange: {
    segments: 10, seed: 1.7, rind: '#ff7a00', pith: '#fff1d6', membrane: '#ffdf9f',
    pulpDark: '#ff7300', pulpLight: '#ffae2b',
    dome: [[0, -0.95], [0.2, -0.94], [0.45, -0.85], [0.7, -0.67], [0.88, -0.42], [0.97, -0.18], [1, 0]],
  },
  lemon: {
    segments: 9, seed: 4.2, rind: '#ffd000', pith: '#fffbe4', membrane: '#fff3b0',
    pulpDark: '#ffd21f', pulpLight: '#fff07a',
    dome: [[0, -1.5], [0.1, -1.48], [0.17, -1.38], [0.27, -1.24], [0.5, -1.02], [0.74, -0.72], [0.9, -0.42], [0.98, -0.18], [1, 0]],
  },
};

function lathe(anchors) {
  const curve = new THREE.CatmullRomCurve3(anchors.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal');
  const pts = curve.getPoints(40).map((p) => new THREE.Vector2(Math.max(0, p.x), p.y));
  return new THREE.LatheGeometry(pts, 80).rotateX(Math.PI / 2);
}

export function makeCitrus(renderer, env) {
  const pores = poreTexture();
  const build = (kind) => {
    const f = FRUIT[kind];
    const map = bake(renderer, f, false);
    const bump = bake(renderer, f, true);
    const face = new THREE.MeshPhysicalMaterial({
      map,
      bumpMap: bump,
      bumpScale: 2.2,
      emissive: 0xffffff,
      emissiveMap: map,
      emissiveIntensity: 0.22,
      roughness: 0.42,
      clearcoat: 0.45,
      clearcoatRoughness: 0.2,
      envMap: env.studio,
      envMapIntensity: 0.78,
    });
    const tiled = pores.clone();
    tiled.repeat.set(7, 3);
    const rind = new THREE.MeshPhysicalMaterial({
      color: f.rind,
      bumpMap: tiled,
      bumpScale: 1.2,
      roughness: 0.42,
      clearcoat: 0.25,
      clearcoatRoughness: 0.35,
      envMap: env.studio,
      envMapIntensity: 1,
    });

    const disc = new THREE.CircleGeometry(0.985, 96);
    const half = new THREE.Group();
    half.add(new THREE.Mesh(disc, face), new THREE.Mesh(lathe(f.dome), rind));

    const slice = new THREE.Group();
    const t = 0.1;
    const front = new THREE.Mesh(disc, face);
    front.position.z = t;
    const back = new THREE.Mesh(disc, face);
    back.position.z = -t;
    back.rotation.y = Math.PI;
    slice.add(front, back, new THREE.Mesh(lathe([[0.982, -t], [1, -t * 0.5], [1, t * 0.5], [0.982, t]]), rind));
    return { half, slice };
  };
  return { orange: build('orange'), lemon: build('lemon') };
}
