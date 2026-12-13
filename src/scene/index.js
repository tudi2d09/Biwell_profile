import * as THREE from 'three';
import { makeEnvironments } from './env.js';
import { makeBottle, loadLabel } from './bottle.js';
import { makeCitrus } from './citrus.js';
import { makeGinger } from './ginger.js';
import { makeBackdrop, drawHeading, MAX_BLOBS } from './backdrop.js';
import { FRUITS, POSES } from './poses.js';

const VIEW_H = 10; // tinggi layar di z = 0, dalam satuan dunia
const FOV = 30;
const CAMERA_Z = VIEW_H / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
const WALL_Z = -3;
const LIGHT = { x: -0.34, y: -0.27 }; // geser bayangan per satuan jarak ke dinding

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a, b, t) => a + (b - a) * t;

const SHADOW_COLOR = {
  orangeHalf: '#ffb866', orangeSlice: '#ffb04f', lemonHalf: '#ffe27a',
  lemonSlice: '#ffe26b', ginger: '#e9cfa6', gingerSmall: '#e9cfa6',
};

export async function createScene({ canvas, reduced, nextPaint }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor(0xffffff, 1);
  renderer.transmissionResolutionScale = 0.6;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 60);
  camera.position.z = CAMERA_Z;

  const key = new THREE.DirectionalLight('#fff6e0', 1.1);
  key.position.set(5, 6, 7);
  scene.add(key);
  const env = makeEnvironments(renderer);
  await nextPaint();
  const backdrop = makeBackdrop();
  backdrop.mesh.position.z = WALL_Z;
  scene.add(backdrop.mesh);

  const bottle = makeBottle(env, await loadLabel());
  scene.add(bottle.root);
  const citrus = makeCitrus(renderer, env);
  await nextPaint();
  const ginger = makeGinger(env);
  await nextPaint();
  const fruit = {
    orangeHalf: citrus.orange.half,
    orangeSlice: citrus.orange.slice,
    lemonHalf: citrus.lemon.half,
    lemonSlice: citrus.lemon.slice,
    ginger,
    gingerSmall: ginger.clone(),
  };
  FRUITS.forEach((name, i) => {
    scene.add(fruit[name]);
    backdrop.uniforms.uBlobColor.value[i].set(SHADOW_COLOR[name]);
  });

  // Tetes bening di depan judul. Huruf di belakangnya terbias.
  const dropMaterial = new THREE.MeshPhysicalMaterial({
    roughness: 0, transmission: 1, ior: 1.22, thickness: 0.9,
    attenuationColor: new THREE.Color('#ffd84d'), attenuationDistance: 3.4,
    envMap: env.glass, envMapIntensity: 0.9,
  });
  const dropGeometry = new THREE.SphereGeometry(1, 64, 48);
  const DROPS = {
    desktop: [[0.2, 0.03, 1.4, 0.58], [-0.22, -0.27, 1.1, 0.3], [-0.1, -0.4, 1.7, 0.15]],
    mobile: [[0.82, 0.42, 1.2, 0.27], [0.2, 0.3, 1, 0.13]],
  };
  const drops = DROPS.desktop.map(() => {
    const mesh = new THREE.Mesh(dropGeometry, dropMaterial);
    scene.add(mesh);
    return { mesh, push: new THREE.Vector2(), vel: new THREE.Vector2(), wobble: 0 };
  });

  // ---- ukuran layar dan titik gulir -------------------------------------

  let W = 1;
  let H = 1;
  let halfW = 1;
  let mode = 'desktop';
  let stops = [];
  let headings = [];
  let ratio = Math.min(window.devicePixelRatio || 1, 1.5);
  const $ = (s) => document.querySelector(s);

  function measure() {
    const y = window.scrollY;
    const top = (el) => el.getBoundingClientRect().top + y;
    const rasa = $('#rasa');
    const about = $('#tentang');
    const reviews = $('#ulasan');
    const order = $('#pesan');
    const vh = window.innerHeight;
    const rTop = top(rasa);
    const rRun = rasa.offsetHeight - vh;
    const oTop = top(order);
    const oRun = Math.max(order.offsetHeight - vh, 0);
    const step = (i, a) => rTop + rRun * ((i + a) / 3);
    stops = [
      { pose: 'hero', from: 0, to: vh * 0.08 },
      { pose: 'lemon', from: rTop - vh * 0.05, to: step(0, 0.78) },
      { pose: 'orange', from: step(1, 0.2), to: step(1, 0.78) },
      { pose: 'ginger', from: step(2, 0.2), to: rTop + rRun },
      { pose: 'about', from: top(about) - vh * 0.2, to: top(reviews) - vh * 0.8 },
      { pose: 'reviews', from: top(reviews) - vh * 0.1, to: oTop - vh * 0.75 },
      { pose: 'order', from: oTop - vh * 0.05, to: oTop + oRun },
      { pose: 'end', from: oTop + oRun + vh * 1.2, to: 1e9 },
    ];
  }

  function prepareHeadings() {
    headings.forEach((h) => h.texture.dispose());
    headings = [...document.querySelectorAll('[data-gl-heading]')].map((el) => ({
      el, ...drawHeading(el, Math.min(window.devicePixelRatio || 1, 2)),
    }));
  }

  function resize() {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    mode = window.matchMedia('(max-width: 820px)').matches ? 'mobile' : 'desktop'; // sama dengan batas di style.css
    renderer.setPixelRatio(ratio);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    halfW = (VIEW_H / 2) * camera.aspect;
    const wallH = (VIEW_H * (CAMERA_Z - WALL_Z)) / CAMERA_Z;
    backdrop.mesh.scale.set(wallH * camera.aspect, wallH, 1);
    backdrop.uniforms.uView.value.set(wallH * camera.aspect, wallH);
    backdrop.uniforms.uPx.value.set(W, H);
    measure();
    prepareHeadings();
  }

  // ---- keadaan ----------------------------------------------------------

  const state = { bottle: [0, 0, 1, 0, 0], level: 0, disc: 0, color: new THREE.Color('#ffdf1f') };
  FRUITS.forEach((f) => (state[f] = [0, 0, 0, 1, 0, 0, 0]));
  const target = { bottle: [], level: 0, disc: 0, color: new THREE.Color() };
  FRUITS.forEach((f) => (target[f] = []));
  const colA = new THREE.Color();
  const colB = new THREE.Color();
  const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

  function resolveTarget(y) {
    const table = POSES[mode];
    let a = stops[0];
    let b = stops[0];
    let t = 0;
    for (let i = 0; i < stops.length; i++) {
      if (y >= stops[i].from) {
        a = stops[i];
        b = stops[i + 1] || a;
        t = b === a ? 0 : clamp01((y - a.to) / Math.max(1, b.from - a.to));
      }
    }
    const A = table[a.pose];
    const B = table[b.pose];
    const e = b.pose === 'end' ? t : ease(t);
    target.bottle = mix(A.bottle, B.bottle, e);
    target.level = lerp(A.level, B.level, e);
    target.disc = lerp(A.disc, B.disc, e);
    target.color.copy(colA.set(A.color)).lerp(colB.set(B.color), e);
    for (const f of FRUITS) target[f] = mix(A[f], B[f], e);
    target.hero = a.pose === 'hero' ? 1 - e : 0;
  }

  // Saat tidak ada yang digulir atau disentuh, cukup 30 gambar per detik.
  let busyUntil = 0;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0, active: false };
  if (!reduced && window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('pointermove', (e) => {
      pointer.x = (e.clientX / W) * 2 - 1;
      pointer.y = 1 - (e.clientY / H) * 2;
      pointer.active = true;
      busyUntil = performance.now() + 900;
    }, { passive: true });
  }

  const slosh = new THREE.Vector2();
  const sloshVel = new THREE.Vector2();
  let wave = 0;
  let refill = false;
  let time = 0;
  let intro = reduced ? 1 : 0;
  let lastX = 0;
  let lastR = 0;
  let lastScroll = window.scrollY;
  let started = false;

  function step(dt, snap) {
    time += reduced ? 0 : dt;
    const y = window.scrollY;
    resolveTarget(y);
    // Pembukaan dipercepat kalau pengunjung sudah mulai menggulir.
    if (intro < 1) intro = Math.min(1, intro + dt / (y > H * 0.2 ? 0.6 : 1.9));

    const k = snap ? 1 : 1 - Math.exp(-dt * 7);
    const kl = snap ? 1 : 1 - Math.exp(-dt * (refill ? 2.4 : 3.2));
    for (let i = 0; i < 5; i++) state.bottle[i] = lerp(state.bottle[i], target.bottle[i], k);
    state.disc = lerp(state.disc, target.disc, k);
    state.color.lerp(target.color, k);
    const introLevel = ease(clamp01((intro - 0.2) / 0.8));
    const wanted = (refill ? 0.95 : target.level) * introLevel;
    state.level = lerp(state.level, wanted, intro < 1 ? 1 : kl);
    FRUITS.forEach((f) => {
      for (let i = 0; i < 7; i++) state[f][i] = lerp(state[f][i], target[f][i], k);
    });
    pointer.sx = lerp(pointer.sx, pointer.x, 1 - Math.exp(-dt * 4));
    pointer.sy = lerp(pointer.sy, pointer.y, 1 - Math.exp(-dt * 4));

    // Botol
    const [bx, by, bs, rz, ry] = state.bottle;
    const bob = Math.sin(time * 0.9) * 0.05;
    const rise = reduced ? 1 : 1 - Math.pow(1 - clamp01(intro / 0.62), 4);
    const root = bottle.root;
    root.position.set(bx * halfW, by * 5 + bob - (1 - rise) * 7, 0);
    root.scale.setScalar(bs);
    root.rotation.set(-pointer.sy * 0.06 + 0.03, ry + pointer.sx * 0.28, rz + (1 - rise) * 0.5 + Math.sin(time * 0.7) * 0.012);

    // Cairan bergoyang mengikuti gerak botol dan gulir.
    if (!reduced && !snap && dt > 0) {
      const vx = (root.position.x - lastX) / dt;
      const vr = (root.rotation.z - lastR) / dt;
      const vs = (y - lastScroll) / H / dt;
      const sub = 2;
      for (let i = 0; i < sub; i++) {
        const h = dt / sub;
        sloshVel.x += (-46 * slosh.x - 2.6 * sloshVel.x + vx * 1.1 - vr * 5 + Math.sin(time * 3) * vs * 4) * h;
        sloshVel.y += (-46 * slosh.y - 2.6 * sloshVel.y + vs * 3) * h;
        slosh.addScaledVector(sloshVel, h);
      }
      slosh.clampLength(0, 0.42);
      const energy = Math.min(1, sloshVel.length() * 0.5 + Math.abs(wanted - state.level) * 3);
      wave = lerp(wave, energy, 1 - Math.exp(-dt * 5));
    }
    lastX = root.position.x;
    lastR = root.rotation.z;
    lastScroll = y;
    bottle.setLiquid(state.level, slosh, wave, time);

    // Buah
    const u = backdrop.uniforms;
    FRUITS.forEach((f, i) => {
      const [x, fy, z, s, rx, ryy, rzz] = state[f];
      const m = fruit[f];
      const pop = reduced ? 1 : ease(clamp01((intro - 0.25 - i * 0.06) / 0.4));
      const drift = time * (0.35 + i * 0.07) + i * 1.9;
      m.position.set(
        x * halfW + pointer.sx * (0.1 + z * 0.06),
        fy * 5 + Math.sin(drift) * 0.09 + pointer.sy * (0.06 + z * 0.04),
        z,
      );
      m.scale.setScalar(Math.max(s * pop, 0.0001));
      m.rotation.set(rx + Math.sin(drift * 0.8) * 0.06, ryy + Math.cos(drift * 0.7) * 0.07, rzz + Math.sin(drift * 0.5) * 0.08);
      m.visible = Math.abs(x) < 1.45 && Math.abs(fy) < 1.5 && pop > 0;
      u.uBlob.value[i].set(
        m.position.x + (z - WALL_Z) * LIGHT.x,
        m.position.y + (z - WALL_Z) * LIGHT.y,
        s * 1.05,
        m.visible ? 0.62 * pop : 0,
      );
    });
    for (let i = FRUITS.length; i < MAX_BLOBS; i++) u.uBlob.value[i].w = 0;

    // Tetes
    const homes = DROPS[mode];
    const gone = 1 - target.hero;
    drops.forEach((d, i) => {
      const home = homes[i];
      d.mesh.visible = !!home && gone < 0.98;
      if (!d.mesh.visible) return;
      const px = home[0] * halfW + Math.sin(time * 0.5 + i * 2) * 0.12;
      const py = home[1] * 5 + Math.cos(time * 0.6 + i) * 0.1 + (y / H) * VIEW_H * (1.1 + i * 0.2);
      if (pointer.active) {
        const dx = px + d.push.x - pointer.sx * halfW;
        const dy = py + d.push.y - pointer.sy * 5;
        const dist = Math.hypot(dx, dy) || 1;
        const f = Math.max(0, 1.7 - dist) * 22;
        d.vel.x += (dx / dist) * f * dt;
        d.vel.y += (dy / dist) * f * dt;
      }
      d.vel.x += (-d.push.x * 9 - d.vel.x * 3) * dt;
      d.vel.y += (-d.push.y * 9 - d.vel.y * 3) * dt;
      d.push.addScaledVector(d.vel, dt);
      const pop = reduced ? 1 : ease(clamp01((intro - 0.45 - i * 0.1) / 0.35));
      const sp = Math.min(0.22, d.vel.length() * 0.06);
      const wob = Math.sin(time * 1.7 + i * 3) * 0.035;
      d.mesh.position.set(px + d.push.x, py + d.push.y, home[2]);
      d.mesh.rotation.z = Math.atan2(d.vel.y, d.vel.x) * Math.min(1, sp * 20);
      const s = home[3] * Math.max(pop, 0.0001);
      d.mesh.scale.set(s * (1 + sp + wob), s * (1 - sp - wob), s);
    });

    // Dinding
    u.uTime.value = time;
    u.uLevel.value = state.level;
    u.uBottle.value.set(
      root.position.x * 1.1 - WALL_Z * LIGHT.x * 2.1 * Math.min(1, bs / 1.6),
      root.position.y - WALL_Z * LIGHT.y * 1.5 * Math.min(1, bs / 1.6),
      bs * 1.06,
      root.rotation.z,
    );
    u.uDisc.value.set(root.position.x * 1.1, (mode === 'mobile' ? by * 5 : 0) * 1.16, Math.max(state.disc, 0) * 1.16, state.disc > 0.02 ? 1 : 0);
    u.uDiscColor.value.copy(state.color);

    let on = null;
    for (const h of headings) {
      const r = h.el.getBoundingClientRect();
      if (r.bottom > -60 && r.top < H + 60) {
        on = h;
        u.uTextRect.value.set(r.left - h.pad, r.top - h.pad, h.w, h.h);
        break;
      }
    }
    u.uTextOn.value = on ? 1 : 0;
    if (on) u.uText.value = on.texture;

  }

  // ---- putaran gambar dan mutu adaptif ----------------------------------

  let raf = 0;
  let last = 0;
  let slow = 0;
  let count = 0;
  let skipped = false;

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (window.scrollY !== lastScroll || intro < 1 || wave > 0.03) busyUntil = now + 900;
    const idle = now > busyUntil;
    if (idle && !skipped) {
      skipped = true;
      return;
    }
    skipped = false;
    const raw = last ? now - last : 16;
    last = now;
    step(Math.min(raw / 1000, 1 / 12), false);
    renderer.render(scene, camera);

    // Bila perangkat kewalahan, turunkan resolusi, bukan animasinya.
    if (raw < 200 && !idle) {
      count++;
      slow += raw;
      if (count === 45) {
        const avg = slow / count;
        if (avg > 20 && renderer.transmissionResolutionScale > 0.4) {
          renderer.transmissionResolutionScale = 0.4;
        } else if ((avg > 20 && ratio > 1) || (avg > 30 && ratio > 0.75)) {
          ratio = Math.max(0.75, ratio - 0.25);
          renderer.setPixelRatio(ratio);
          renderer.setSize(W, H, false);
        }
        count = 0;
        slow = 0;
      }
    }
  }

  function still() {
    step(0.016, true);
    renderer.render(scene, camera);
  }

  function start() {
    if (started) return;
    started = true;
    resize();
    step(0, true);
    renderer.render(scene, camera);
    if (reduced) {
      still();
      window.addEventListener('scroll', () => requestAnimationFrame(still), { passive: true });
    } else {
      raf = requestAnimationFrame(frame);
      document.addEventListener('visibilitychange', () => {
        cancelAnimationFrame(raf);
        last = 0;
        if (!document.hidden) raf = requestAnimationFrame(frame);
      });
    }
    let timer = 0;
    new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        resize();
        if (reduced) still();
      }, 80);
    }).observe(document.documentElement);
  }

  // Shader disusun di latar belakang, untuk dua sasaran: layar dan tekstur biasan.
  async function warmUp() {
    const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
    renderer.setRenderTarget(target);
    const offscreen = renderer.compileAsync(scene, camera);
    renderer.setRenderTarget(null);
    const onscreen = renderer.compileAsync(scene, camera);
    await Promise.all([offscreen, onscreen]);
    target.dispose();
  }

  return {
    start,
    warmUp,
    setRefill(v) {
      refill = v;
      busyUntil = performance.now() + 2500;
      if (reduced) still();
    },
  };
}
