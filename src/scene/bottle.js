import * as THREE from 'three';
import labelUrl from '../assets/label.webp';

// Semua ukuran dalam satuan lokal botol. Alas di y = 0, ujung tutup di y = 3.9.
const CENTER_Y = 1.9;
export const FILL_MIN = 0.24;
export const FILL_MAX = 2.78;

function smoothProfile(anchors, divisions) {
  const curve = new THREE.CatmullRomCurve3(
    anchors.map(([x, y]) => new THREE.Vector3(x, y, 0)),
    false,
    'centripetal',
  );
  return curve.getPoints(divisions).map((p) => new THREE.Vector2(Math.max(p.x, 0), p.y));
}

const OUTER = [
  [0, 0.05], [0.5, 0.04], [0.74, 0], [0.86, 0.05], [0.92, 0.18], [0.93, 0.5],
  [0.93, 1.2], [0.93, 1.95], [0.91, 2.25], [0.82, 2.52], [0.64, 2.74],
  [0.49, 2.9], [0.44, 3.06], [0.44, 3.42],
];
const INNER = [
  [0, 0.24], [0.45, 0.22], [0.68, 0.23], [0.8, 0.32], [0.835, 0.52],
  [0.835, 1.2], [0.835, 1.93], [0.815, 2.2], [0.73, 2.45], [0.56, 2.66],
  [0.41, 2.84], [0.36, 3.04], [0.36, 3.3],
];

// Label dikemas tanpa alfa: merah = cakupan, hijau dan biru = warna asli logo
// (kanal merah logo selalu penuh, jadi tidak perlu disimpan).
export async function loadLabel() {
  const image = new Image();
  image.src = labelUrl;
  await image.decode();
  const texture = new THREE.Texture(image);
  texture.colorSpace = THREE.NoColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return { texture, aspect: image.width / image.height };
}

// Huruf putih di depan cairan, cokelat di bagian botol yang sudah kosong.
const labelFragment = /* glsl */ `
  uniform sampler2D uMap;
  uniform vec3 uInk;
  uniform vec3 uSurface;
  uniform vec3 uUp;
  uniform float uScale;
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vec3 t = texture2D(uMap, vUv).rgb;
    if (t.r < 0.01) discard;
    vec3 logo = pow(vec3(1.0, t.g, t.b), vec3(2.2));
    float empty = smoothstep(-0.015, 0.015, dot(vWorld - uSurface, uUp) / uScale);
    vec3 col = mix(logo, uInk, empty * smoothstep(0.35, 0.65, t.b));
    gl_FragColor = vec4(col, t.r);
    #include <colorspace_fragment>
  }
`;

const liquidShader = {
  vertex: /* glsl */ `
    varying vec3 vLocal;
    varying vec3 vWorld;
    varying vec3 vN;
    void main() {
      vLocal = position;
      vec4 w = modelMatrix * vec4(position, 1.0);
      vWorld = w.xyz;
      vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * viewMatrix * w;
    }
  `,
  fragment: /* glsl */ `
    uniform vec3 uSurface;
    uniform vec3 uUp;
    uniform float uScale;
    uniform float uTime;
    uniform float uWave;
    varying vec3 vLocal;
    varying vec3 vWorld;
    varying vec3 vN;

    float hash(vec3 p) {
      p = fract(p * 0.3183099 + 0.1);
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }
    float noise(vec3 x) {
      vec3 i = floor(x), f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
        f.z);
    }
    float fbm(vec3 p) { return 0.55 * noise(p) + 0.3 * noise(p * 2.1) + 0.15 * noise(p * 4.3); }

    void main() {
      vec3 rel = vWorld - uSurface;
      float ripple = uWave * 0.05 * uScale * sin(vLocal.x * 7.0 + uTime * 9.0) * cos(vLocal.z * 6.0 - uTime * 7.0);
      float depth = -(dot(rel, uUp) - ripple) / uScale; // > 0 berarti di bawah permukaan
      if (depth < 0.0) discard;

      vec3 deep = vec3(1.0, 0.17, 0.0);
      vec3 mid = vec3(1.0, 0.27, 0.0);
      vec3 high = vec3(1.0, 0.43, 0.006);
      vec3 pale = vec3(1.0, 0.76, 0.2);

      if (!gl_FrontFacing) {
        // Sisi belakang yang terlihat dari atas dibaca sebagai permukaan cairan.
        float r = length(vLocal.xz);
        vec3 top = mix(high, pale, smoothstep(0.35, 0.84, r));
        top = mix(top, vec3(1.0, 0.9, 0.55), 0.4 * smoothstep(0.55, 0.75, fbm(vec3(vLocal.xz * 9.0, uTime * 0.2))));
        gl_FragColor = vec4(top, 1.0);
        #include <colorspace_fragment>
        return;
      }

      vec3 v = normalize(cameraPosition - vWorld);
      vec3 n = normalize(vN);
      float facing = clamp(dot(n, v), 0.0, 1.0);
      float h = clamp(vLocal.y / 2.7, 0.0, 1.0);

      vec3 col = mix(deep, mid, smoothstep(0.0, 0.4, h));
      col = mix(col, high, smoothstep(0.3, 1.0, h));

      // Cahaya datang dari kanan atas, menembus, lalu keluar lebih terang di kiri bawah.
      float lit = dot(n, normalize(vec3(0.6, 0.45, 0.6)));
      float through = dot(n, normalize(vec3(-0.85, -0.35, 0.35)));
      col *= 0.86 + 0.2 * lit;
      col = mix(col, pale, 0.55 * pow(clamp(through, 0.0, 1.0), 2.2));
      col = mix(col, high, 0.6 * pow(1.0 - facing, 2.0));

      // Ampas halus yang mengendap pelan.
      float pulp = fbm(vec3(vLocal.x * 3.0, vLocal.y * 4.2 + uTime * 0.05, vLocal.z * 3.0));
      col *= 0.93 + 0.16 * pulp;
      float fleck = fbm(vec3(vLocal.x * 13.0, vLocal.y * 9.0 + uTime * 0.1, vLocal.z * 13.0));
      col = mix(col, pale, 0.3 * smoothstep(0.6, 0.78, fleck));

      // Garis busa tipis di bawah permukaan.
      float foam = 1.0 - smoothstep(0.0, 0.09, depth);
      col = mix(col, vec3(1.0, 0.87, 0.48), 0.85 * foam);

      gl_FragColor = vec4(col, 1.0);
      #include <colorspace_fragment>
    }
  `,
};

export function makeBottle(env, labelImage) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = -CENTER_Y;
  root.add(body);

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0,
    metalness: 0,
    transmission: 1,
    ior: 1.5,
    thickness: 0.55,
    attenuationColor: new THREE.Color('#ffe9bd'),
    attenuationDistance: 9,
    envMap: env.glass,
    envMapIntensity: 1,
    specularIntensity: 1,
  });
  body.add(new THREE.Mesh(new THREE.LatheGeometry(smoothProfile(OUTER, 90), 96), glassMaterial));

  const liquidMaterial = new THREE.ShaderMaterial({
    vertexShader: liquidShader.vertex,
    fragmentShader: liquidShader.fragment,
    side: THREE.DoubleSide,
    uniforms: {
      uSurface: { value: new THREE.Vector3() },
      uUp: { value: new THREE.Vector3(0, 1, 0) },
      uScale: { value: 1 },
      uTime: { value: 0 },
      uWave: { value: 0 },
    },
  });
  const liquid = new THREE.Mesh(new THREE.LatheGeometry(smoothProfile(INNER, 80), 80), liquidMaterial);
  body.add(liquid);

  const labelHeight = 1.78;
  const radius = 0.938;
  const arc = (labelHeight * labelImage.aspect) / radius;
  const liquidUniforms = liquidMaterial.uniforms;
  const label = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, labelHeight, 64, 1, true, -arc / 2, arc),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uMap: { value: labelImage.texture },
        uInk: { value: new THREE.Color('#3b1c08') },
        uSurface: liquidUniforms.uSurface,
        uUp: liquidUniforms.uUp,
        uScale: liquidUniforms.uScale,
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vWorld;
        void main() {
          vUv = uv;
          vec4 w = modelMatrix * vec4(position, 1.0);
          vWorld = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }
      `,
      fragmentShader: labelFragment,
    }),
  );
  label.position.y = 1.22;
  body.add(label);

  // Tutup ulir dengan gerigi.
  const capGeometry = new THREE.LatheGeometry(
    smoothProfile([[0, 0.62], [0.36, 0.62], [0.5, 0.6], [0.545, 0.53], [0.55, 0.4], [0.55, 0.12], [0.545, 0.02], [0.5, 0]], 48),
    180,
  );
  const pos = capGeometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.52 && y < 0.5 && y > 0.06) {
      const k = 1 + 0.018 * Math.cos(Math.atan2(z, x) * 45);
      pos.setX(i, x * k);
      pos.setZ(i, z * k);
    }
  }
  capGeometry.computeVertexNormals();
  const cap = new THREE.Mesh(
    capGeometry,
    new THREE.MeshPhysicalMaterial({
      color: '#ffcf0a',
      roughness: 0.38,
      clearcoat: 0.2,
      clearcoatRoughness: 0.3,
      emissive: '#ffb000',
      emissiveIntensity: 0.16,
      envMap: env.studio,
      envMapIntensity: 1.1,
    }),
  );
  cap.position.y = 3.2;
  body.add(cap);

  const surface = new THREE.Vector3();
  return {
    root,
    glassMaterial,
    setLiquid(level, slosh, wave, time) {
      const u = liquidMaterial.uniforms;
      root.updateWorldMatrix(true, true);
      surface.set(0, FILL_MIN + (FILL_MAX - FILL_MIN) * level, 0);
      u.uSurface.value.copy(body.localToWorld(surface));
      u.uUp.value.set(slosh.x, 1, slosh.y).normalize();
      u.uScale.value = root.scale.x;
      u.uTime.value = time;
      u.uWave.value = wave;
      liquid.visible = level > 0.004;
    },
  };
}
