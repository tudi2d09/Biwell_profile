// Komposisi tiap bagian halaman. x dan y dinormalkan ke setengah lebar/tinggi
// layar (-1 kiri/bawah, 1 kanan/atas) supaya ikut menyesuaikan ukuran layar.
//
// bottle: [x, y, skala, miring, putar]
// buah:   [x, y, z, skala, rotX, rotY, rotZ]

const OUT = {
  orangeHalf: [1.6, -1.5, 0, 1, 0.4, 0.6, 1],
  orangeSlice: [-1.5, 1.6, 0, 0.8, 1.2, 0.4, 1],
  lemonHalf: [-1.6, -1.5, 0, 0.8, 0.6, -0.8, 0],
  lemonSlice: [1.5, 1.6, 0, 0.7, 1, -0.6, 2],
  ginger: [-1.5, -1.7, 0, 1, 0, 0.4, 1],
  gingerSmall: [1.5, 1.7, 0, 0.6, 1, 0, 2],
};

const desktop = {
  hero: {
    bottle: [0.56, -0.04, 1.98, -0.2, -0.2],
    level: 0.95,
    disc: 0,
    orangeHalf: [0.91, -0.66, 0.6, 1.25, -0.25, -0.5, 0.4],
    orangeSlice: [0.28, 0.72, -0.8, 0.92, 0.5, 0.55, 0.3],
    lemonHalf: [0.2, -0.66, 0.9, 0.82, -0.3, 0.45, 1.2],
    lemonSlice: [0.93, 0.5, -1.1, 0.82, -0.35, -0.55, 0.8],
    ginger: [0.66, -0.98, 1.8, 0.92, 0.15, 0.3, 0.25],
  },
  lemon: {
    bottle: [0, -0.04, 1.72, 0.12, -0.15],
    level: 0.74,
    disc: 3.75,
    color: '#ffdf1f',
    lemonHalf: [0.235, -0.5, 1.9, 1.35, -0.3, -0.42, 0.5],
    lemonSlice: [-0.225, 0.5, 0.9, 1.02, 0.3, 0.5, 0.2],
  },
  orange: {
    bottle: [0, -0.04, 1.72, -0.1, 0.12],
    level: 0.52,
    disc: 3.75,
    color: '#ff9a1c',
    orangeHalf: [-0.235, -0.48, 1.9, 1.45, -0.3, 0.42, 0.2],
    orangeSlice: [0.23, 0.48, 0.9, 1.15, 0.25, -0.5, 0.6],
  },
  ginger: {
    bottle: [0, -0.04, 1.72, 0.07, -0.1],
    level: 0.3,
    disc: 3.75,
    color: '#f4b04a',
    ginger: [0.25, -0.46, 1.9, 1.35, 0.1, 0.75, 0.3],
    gingerSmall: [-0.23, 0.5, 0.9, 0.78, 0.3, 0.5, 2.3],
  },
  about: {
    bottle: [0.66, 0, 1.8, 0.2, 0.2],
    level: 0.24,
    disc: 0,
    ginger: [0.94, -0.8, 0.9, 0.95, 0.15, 0.7, 0.5],
    orangeSlice: [0.97, 0.66, -0.6, 1.0, 0.3, -0.5, 1.2],
    lemonHalf: [-1.07, -0.5, 0.2, 0.95, -0.2, 0.6, 0.8],
  },
  reviews: {
    bottle: [0.97, 0.06, 1.7, -0.28, -0.2],
    level: 0.13,
    disc: 0,
    lemonSlice: [-0.84, -1.06, -0.3, 1.1, 0.25, 0.5, 2.0],
    orangeHalf: [0.3, -0.95, -0.4, 1.0, -0.4, -0.2, 1.0],
  },
  order: {
    bottle: [0, -0.02, 2.0, 0.05, 0],
    level: 0,
    disc: 0,
  },
  end: {
    bottle: [0, 2.4, 2.0, 0.2, 0.3],
    level: 0,
    disc: 0,
    orangeSlice: [0.98, 0.42, 0, 1.35, 0.2, -0.45, 0.9],
    lemonHalf: [0.06, -0.52, 0.4, 1.1, -0.25, 0.5, 0.7],
    ginger: [0.9, -0.82, 0.8, 1.05, 0.1, 0.6, 0.4],
  },
};

const mobile = {
  hero: {
    bottle: [0.38, -0.76, 1.62, -0.22, 0.06],
    level: 0.95,
    disc: 0,
    orangeHalf: [0.98, -0.83, 0.6, 0.85, -0.25, -0.5, 0.4],
    orangeSlice: [1.0, -0.16, -0.8, 0.55, 0.4, -0.45, 0.3],
    lemonHalf: [-0.6, -0.74, 0.9, 0.72, -0.3, 0.45, 1.2],
    ginger: [-0.95, -0.42, -0.2, 0.5, 0.15, 0.3, 0.9],
  },
  lemon: {
    bottle: [0, 0.2, 1.16, 0.12, -0.15],
    level: 0.74,
    disc: 2.0,
    color: '#ffdf1f',
    lemonHalf: [0.56, -0.04, 1.4, 0.72, -0.3, -0.42, 0.5],
    lemonSlice: [-0.58, 0.5, 0.6, 0.56, 0.3, 0.5, 0.2],
  },
  orange: {
    bottle: [0, 0.2, 1.16, -0.1, 0.12],
    level: 0.52,
    disc: 2.0,
    color: '#ff9a1c',
    orangeHalf: [-0.56, -0.02, 1.4, 0.8, -0.3, 0.42, 0.2],
    orangeSlice: [0.58, 0.48, 0.6, 0.62, 0.25, -0.5, 0.6],
  },
  ginger: {
    bottle: [0, 0.2, 1.16, 0.07, -0.1],
    level: 0.3,
    disc: 2.0,
    color: '#f4b04a',
    ginger: [0.54, -0.02, 1.4, 0.74, 0.1, 0.75, 0.3],
    gingerSmall: [-0.58, 0.5, 0.6, 0.44, 0.3, 0.5, 2.3],
  },
  about: {
    bottle: [1.1, 0.06, 1.3, -0.2, 0.2],
    level: 0.24,
    disc: 0,
    orangeSlice: [-0.95, -0.6, -0.6, 0.75, 0.3, 0.5, 1.2],
  },
  reviews: {
    bottle: [1.52, -0.1, 1.3, -0.1, -0.2],
    level: 0.13,
    disc: 0,
    lemonSlice: [-0.98, -0.6, -0.3, 0.75, 0.25, 0.5, 2.0],
  },
  order: {
    bottle: [0.4, 0.08, 1.06, -0.12, 0],
    level: 0,
    disc: 0,
  },
  end: {
    bottle: [0.4, 2.5, 1.06, 0.1, 0.3],
    level: 0,
    disc: 0,
    orangeSlice: [0.98, 0.5, 0, 0.85, 0.2, -0.45, 0.9],
    lemonHalf: [-0.95, -0.4, 0.4, 0.75, -0.25, 0.5, 0.7],
  },
};

export const FRUITS = Object.keys(OUT);

function complete(table) {
  let color = '#ffdf1f';
  const out = {};
  for (const [name, pose] of Object.entries(table)) {
    color = pose.color || color;
    out[name] = { ...OUT, ...pose, color };
  }
  return out;
}

export const POSES = { desktop: complete(desktop), mobile: complete(mobile) };
