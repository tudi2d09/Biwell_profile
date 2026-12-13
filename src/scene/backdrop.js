import * as THREE from 'three';

// Dinding putih di belakang semua benda. Di sinilah cahaya yang menembus botol
// jatuh, dan judul besar digambar supaya kaca di depannya ikut membiaskan huruf.
export const MAX_BLOBS = 6;

const fragment = /* glsl */ `
  varying vec2 vUv;
  uniform vec2 uView;        // ukuran bidang dalam satuan dunia
  uniform vec2 uPx;          // ukuran layar dalam px CSS
  uniform vec3 uInk;
  uniform sampler2D uText;
  uniform vec4 uTextRect;    // x, y, w, h dalam px
  uniform float uTextOn;
  uniform vec4 uBottle;      // x, y, skala, rotasi
  uniform float uLevel;
  uniform vec4 uDisc;        // x, y, radius, alpha
  uniform vec3 uDiscColor;
  uniform vec4 uBlob[${MAX_BLOBS}];   // x, y, radius, kekuatan
  uniform vec3 uBlobColor[${MAX_BLOBS}];
  uniform float uTime;

  float box(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  float smin(float a, float b, float k) {
    float h = max(k - abs(a - b), 0.0) / k;
    return min(a, b) - h * h * k * 0.25;
  }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }

  void main() {
    vec2 w = (vUv - 0.5) * uView;
    vec3 col = vec3(1.0);

    // Cakram warna di bagian rasa.
    float dd = length(w - uDisc.xy) - uDisc.z;
    float aa = fwidth(dd) + 0.004;
    col = mix(col, uDiscColor, uDisc.w * (1.0 - smoothstep(-aa, aa, dd)));

    // Bayangan buah. Daging jeruk tembus cahaya, jadi bayangannya berwarna.
    for (int i = 0; i < ${MAX_BLOBS}; i++) {
      vec4 b = uBlob[i];
      if (b.w < 0.01) continue;
      float d = length(w - b.xy) / max(b.z, 0.001);
      float m = (1.0 - smoothstep(0.45, 1.35, d)) * b.w;
      col *= mix(vec3(1.0), uBlobColor[i], m);
    }

    // Cahaya yang lewat botol: jingga di badan, garis lemon tempat kaca memusatkan sinar.
    vec2 p = (w - uBottle.xy) / uBottle.z;
    float cs = cos(uBottle.w), sn = sin(uBottle.w);
    p = mat2(cs, -sn, sn, cs) * p;
    // Hanya dihitung di sekitar botol, sisanya tetap putih.
    if (abs(p.x) < 1.5 && abs(p.y) < 2.4) {
    float blur = 0.16 + 0.16 * smoothstep(1.5, -2.0, p.y);
    float body = smin(box(p - vec2(0.0, -0.62), vec2(0.93, 1.28), 0.34), box(p - vec2(0.0, 1.0), vec2(0.44, 0.6), 0.1), 0.5);
    float m = 1.0 - smoothstep(-blur, blur, body);
    float top = -1.66 + 2.54 * uLevel;
    float filled = m * (1.0 - smoothstep(top - 0.2, top + 0.2, p.y)) * step(0.004, uLevel);
    float cap = 1.0 - smoothstep(-0.16, 0.2, box(p - vec2(0.0, 1.62), vec2(0.5, 0.32), 0.12));

    col *= mix(vec3(1.0), vec3(0.93, 0.90, 0.85), 0.5 * m);
    col *= mix(vec3(1.0), vec3(1.0, 0.50, 0.09), 0.72 * filled);
    col *= mix(vec3(1.0), vec3(0.95, 0.82, 0.50), 0.6 * cap);

    vec2 q = p * vec2(2.6, 0.9);
    q += 0.5 * vec2(noise(p * 2.3 + uTime * 0.12), noise(p * 2.3 + 9.0 - uTime * 0.1));
    float ray = pow(1.0 - abs(sin(q.x * 2.0 + noise(q * 1.7) * 2.4)), 5.0);
    float core = exp(-pow((p.x - 0.12 + 0.06 * p.y) * 3.1, 2.0));
    col = mix(col, vec3(1.0, 0.78, 0.16), filled * clamp(0.75 * core + 0.55 * ray, 0.0, 0.92) * (1.0 - 0.4 * uDisc.w));
    float clear = max(m - filled, 0.0);
    col = mix(col, vec3(1.0), clear * (0.35 * ray + 0.5 * core) * (1.0 - 0.9 * uDisc.w));
    }

    // Judul.
    vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uPx;
    vec2 t = (px - uTextRect.xy) / max(uTextRect.zw, vec2(1.0));
    if (uTextOn > 0.0 && t.x > 0.0 && t.x < 1.0 && t.y > 0.0 && t.y < 1.0) {
      float a = texture2D(uText, vec2(t.x, 1.0 - t.y)).a;
      col = mix(col, uInk, a * uTextOn);
    }

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

export function makeBackdrop() {
  const vec4s = (n) => Array.from({ length: n }, () => new THREE.Vector4());
  const uniforms = {
    uView: { value: new THREE.Vector2(1, 1) },
    uPx: { value: new THREE.Vector2(1, 1) },
    uInk: { value: new THREE.Color('#3b1c08') },
    uText: { value: null },
    uTextRect: { value: new THREE.Vector4() },
    uTextOn: { value: 0 },
    uBottle: { value: new THREE.Vector4(0, 0, 1, 0) },
    uLevel: { value: 0 },
    uDisc: { value: new THREE.Vector4() },
    uDiscColor: { value: new THREE.Color('#ffd60a') },
    uBlob: { value: vec4s(MAX_BLOBS) },
    uBlobColor: { value: Array.from({ length: MAX_BLOBS }, () => new THREE.Color(1, 1, 1)) },
    uTime: { value: 0 },
  };
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.ShaderMaterial({
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: fragment,
      uniforms,
    }),
  );
  mesh.renderOrder = -10;
  return { mesh, uniforms };
}

// Menggambar kata-kata sebuah judul DOM ke kanvas, persis di posisi aslinya.
export function drawHeading(el, pixelRatio) {
  const pad = 24;
  const box = el.getBoundingClientRect();
  const w = box.width + pad * 2;
  const h = box.height + pad * 2;
  const scale = Math.min(pixelRatio, 3072 / w);
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(w * scale);
  canvas.height = Math.ceil(h * scale);
  const g = canvas.getContext('2d');
  g.scale(scale, scale);
  g.fillStyle = '#000';
  g.textBaseline = 'alphabetic';
  for (const word of el.querySelectorAll('[data-word]')) {
    const style = getComputedStyle(word);
    const size = parseFloat(style.fontSize);
    const r = word.getBoundingClientRect();
    g.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
    g.fontKerning = 'normal';
    if ('letterSpacing' in g) g.letterSpacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
    const baseline = r.top + r.height / 2 + ((1950 - 550) / 2 / 2000) * size;
    g.fillText(word.textContent, r.left - box.left + pad, baseline - box.top + pad);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  return { texture, pad, w, h };
}
