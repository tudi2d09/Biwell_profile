# Biwell Shot

Website profil perusahaan. Folder `site/` siap diunggah ke hosting mana pun, atau dibuka langsung lewat `site/index.html`.

## Mengubah isi

- `site/content.js`: tautan web pemesanan, WhatsApp, Instagram, email, penerima formulir, dan daftar ulasan.
- `site/index.html`: teks halaman (cerita, cara membuat, visi, misi, tanya jawab).
- `site/style.css`: warna dan ukuran, di bagian `:root`.

Ketiganya tidak perlu proses build.

## Mengubah animasi 3D

```
npm install
npm run dev      # http://localhost:5173
npm run build    # menulis ulang site/main.js
```

- `src/scene/poses.js`: posisi botol dan buah di tiap bagian halaman, untuk desktop dan ponsel.
- `src/scene/bottle.js`: bentuk botol, cairan, dan label.

Huruf: Geologica, lisensi OFL (`site/fonts/OFL.txt`).
