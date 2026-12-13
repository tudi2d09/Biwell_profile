import { createScene } from './scene/index.js';

const data = window.BIWELL || {};
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

// ---- pemberitahuan singkat ----------------------------------------------

const toast = $('[data-toast]');
let toastTimer = 0;
function say(message) {
  clearTimeout(toastTimer);
  toast.hidden = false;
  toast.textContent = message;
  toastTimer = setTimeout(() => (toast.hidden = true), 5200);
}

// ---- tautan dari content.js ---------------------------------------------

const LINK_NAMES = { order: 'web pemesanan', whatsapp: 'WhatsApp', instagram: 'Instagram', email: 'email' };
for (const a of $$('[data-link]')) {
  const key = a.dataset.link;
  const value = data.links?.[key];
  if (!value) {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      say(`Tautan ${LINK_NAMES[key]} belum diisi. Tambahkan di site/content.js, bagian links.${key}.`);
    });
  } else if (key === 'email') {
    a.href = `mailto:${value}`;
  } else {
    a.href = value;
    a.target = '_blank';
    a.rel = 'noopener';
  }
}
$('[data-year]').textContent = new Date().getFullYear();

// ---- menu di layar kecil ------------------------------------------------

const nav = $('[data-nav]');
const toggle = $('.menu-toggle');
function setMenu(open) {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
$('#menu').addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('pointerdown', (e) => !nav.contains(e.target) && setMenu(false));

// Menandai bagian yang sedang dibaca.
const spy = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const link = $(`.nav-links a[href="#${entry.target.id}"]`);
    if (!link) continue;
    if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}, { rootMargin: '-45% 0px -50% 0px' });
['rasa', 'tentang', 'ulasan', 'saran'].forEach((id) => spy.observe(document.getElementById(id)));

// ---- tiga detik ---------------------------------------------------------

const rasa = $('#rasa');
const steps = $$('.step');
const timer = $$('.timer button');
let active = 0;
function updateSteps() {
  const run = rasa.offsetHeight - window.innerHeight;
  const p = clamp01(-rasa.getBoundingClientRect().top / run);
  const i = Math.min(2, Math.floor(p * 3));
  timer.forEach((b, n) => b.style.setProperty('--p', clamp01(p * 3 - n).toFixed(3)));
  if (i === active) return;
  active = i;
  steps.forEach((s, n) => s.classList.toggle('is-active', n === i));
  timer.forEach((b, n) => b.setAttribute('aria-pressed', String(n === i)));
}
timer.forEach((b, n) => b.addEventListener('click', () => {
  const run = rasa.offsetHeight - window.innerHeight;
  const top = rasa.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + run * ((n + 0.5) / 3), behavior: reduced ? 'auto' : 'smooth' });
}));
window.addEventListener('scroll', updateSteps, { passive: true });
window.addEventListener('resize', updateSteps);
updateSteps();

// ---- ulasan -------------------------------------------------------------

const HEAT = ['Ringan', 'Hangat', 'Terasa', 'Pedas', 'Nendang'];
const reviews = data.reviews || [];
const list = $('[data-reviews]');
const heat = $('[data-heat]');
const heatStatus = $('[data-heat-status]');
const star = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.800l2.500 5.200 5.700.8-4.100 4 1 5.700L10 14.800l-5.100 2.700 1-5.700-4.100-4 5.700-.8z"/></svg>';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function renderReviews(filter) {
  const shown = reviews.filter((r) => !filter || r.heat === filter);
  list.replaceChildren(...shown.map((r) => {
    const item = el('figure', 'review glass');
    item.style.viewTransitionName = `ulasan-${reviews.indexOf(r)}`;
    item.dataset.size = r.text.length < 24 ? 'l' : r.text.length < 75 ? 'm' : 's';
    item.append(el('blockquote', '', r.text));
    const cap = el('figcaption');
    const who = el('span', 'who', `${r.name}, ${r.city}`);
    const stars = el('span', 'stars');
    stars.setAttribute('role', 'img');
    stars.setAttribute('aria-label', `Nilai ${r.rating} dari 5`);
    stars.innerHTML = star.repeat(5);
    [...stars.children].forEach((s, i) => s.classList.toggle('on', i < r.rating));
    cap.append(who, stars, el('span', 'heat-tag', `Pedasnya: ${HEAT[r.heat - 1].toLowerCase()}`));
    item.append(cap);
    return item;
  }));
  heatStatus.textContent = filter
    ? `${shown.length} orang bilang ${HEAT[filter - 1].toLowerCase()}. Ketuk gelasnya lagi untuk melihat semua.`
    : 'Ketuk satu gelas untuk membaca ulasan dengan tingkat pedas itu.';
}

if (reviews.length) {
  const counts = HEAT.map((_, i) => reviews.filter((r) => r.heat === i + 1).length);
  const max = Math.max(...counts);
  let filter = 0;
  const buttons = HEAT.map((name, i) => {
    const b = el('button', 'heat-glass');
    b.type = 'button';
    b.disabled = counts[i] === 0;
    b.setAttribute('aria-pressed', 'false');
    b.style.setProperty('--fill', (0.88 * counts[i]) / max);
    b.style.setProperty('--i', i);
    const tube = el('span', 'tube');
    tube.append(el('span', 'tube-juice'), el('span', 'tube-count', counts[i]));
    b.append(tube, el('span', 'heat-name', name));
    b.setAttribute('aria-label', `${name}, ${counts[i]} ulasan`);
    b.addEventListener('click', () => {
      filter = filter === i + 1 ? 0 : i + 1;
      buttons.forEach((x, n) => x.setAttribute('aria-pressed', String(filter === n + 1)));
      const draw = () => renderReviews(filter);
      if (document.startViewTransition && !reduced) document.startViewTransition(draw);
      else draw();
    });
    return b;
  });
  heat.append(...buttons);
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  $('[data-score]').textContent = `Nilai rata-rata ${avg.toFixed(1).replace('.', ',')} dari 5, dari ${reviews.length} ulasan.`;
  $('[data-sample]').hidden = !data.sampleReviews;
  renderReviews(0);
  new IntersectionObserver((entries, io) => {
    if (!entries[0].isIntersecting) return;
    heat.classList.add('is-poured');
    io.disconnect();
  }, { threshold: 0.4 }).observe(heat);
}

// ---- formulir saran -----------------------------------------------------

const form = $('#saran');
const formStatus = $('[data-form-status]');
const RULES = {
  name: (v) => (v.trim() ? '' : 'Isi namamu supaya kami tahu menyapa siapa.'),
  email: (v) => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Alamat email ini belum lengkap. Contoh: nama@email.com'),
  message: (v) => (v.trim().length >= 5 ? '' : 'Tulis pesanmu, minimal beberapa kata.'),
};
function check(field) {
  const message = RULES[field.name](field.value);
  field.setAttribute('aria-invalid', String(!!message));
  document.getElementById(`${field.id}-e`).textContent = message;
  return !message;
}
const fields = Object.keys(RULES).map((n) => form.elements[n]);
fields.forEach((f) => {
  f.addEventListener('blur', () => f.value && check(f));
  f.addEventListener('input', () => f.getAttribute('aria-invalid') === 'true' && check(f));
});
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  formStatus.textContent = '';
  const bad = fields.filter((f) => !check(f));
  if (bad.length) return bad[0].focus();

  const body = Object.fromEntries(new FormData(form));
  const button = $('button[type=submit]', form);
  if (data.feedbackEndpoint) {
    button.disabled = true;
    formStatus.textContent = 'Mengirim…';
    try {
      const res = await fetch(data.feedbackEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      formStatus.textContent = 'Terkirim. Terima kasih sudah menulis.';
    } catch {
      formStatus.textContent = 'Belum terkirim. Periksa koneksimu, lalu tekan Kirim saran lagi. Tulisanmu masih ada.';
    }
    button.disabled = false;
  } else if (data.links?.email) {
    const subject = encodeURIComponent(`${body.kind} dari ${body.name}`);
    const text = encodeURIComponent(`${body.message}\n\n${body.name}${body.email ? `\n${body.email}` : ''}`);
    window.location.href = `mailto:${data.links.email}?subject=${subject}&body=${text}`;
    formStatus.textContent = 'Aplikasi emailmu terbuka. Tekan kirim di sana.';
  } else {
    formStatus.textContent = 'Formulir belum terhubung. Isi feedbackEndpoint atau links.email di site/content.js.';
  }
});

// ---- panggung 3D --------------------------------------------------------

// Memberi browser kesempatan menggambar teks sebelum pekerjaan berat dimulai.
const nextPaint = () => new Promise((done) => requestAnimationFrame(() => setTimeout(done, 0)));

async function startScene() {
  await nextPaint();
  await document.fonts.load('700 100px "Geologica Sharp"', 'biwell');
  try {
    const stage = await createScene({
      nextPaint,
      canvas: $('#panggung'),
      reduced,
    });
    await Promise.race([stage.warmUp(), new Promise((done) => setTimeout(done, 4000))]);
    stage.start();
    root.classList.add('gl');
    $('#panggung').addEventListener('webglcontextlost', () => root.classList.replace('gl', 'no-gl'));
    const refill = $('[data-refill]');
    for (const on of ['pointerenter', 'focus']) refill.addEventListener(on, () => stage.setRefill(true));
    for (const off of ['pointerleave', 'blur']) refill.addEventListener(off, () => stage.setRefill(false));
  } catch {
    // WebGL tidak tersedia. Halaman tetap lengkap dengan gambar botol.
    root.classList.add('no-gl');
  }
}
startScene();
