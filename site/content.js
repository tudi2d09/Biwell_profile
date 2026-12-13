// Isi yang paling sering berubah ada di sini. Ubah, simpan, lalu muat ulang halaman.
window.BIWELL = {
  // Tautan. Biarkan '' kalau belum ada, nanti tombolnya memberi tahu apa yang kurang.
  links: {
    order: 'https://my-biwell.vercel.app/', // alamat web pemesanan
    whatsapp: '',   // contoh: 'https://wa.me/62812xxxxxxx'
    instagram: '',  // contoh: 'https://instagram.com/akunkamu'
    email: '',      // contoh: 'halo@domainkamu.com'
  },

  // Alamat penerima formulir saran (POST JSON), misalnya dari Formspree.
  // Kalau kosong, formulir membuka aplikasi email ke links.email.
  feedbackEndpoint: '',

  // true  = label "Contoh tampilan" muncul di bagian ulasan.
  // Ganti daftar di bawah dengan ulasan asli, lalu ubah jadi false.
  sampleReviews: true,

  // rating 1 sampai 5. heat (tingkat pedas) 1 sampai 5.
  reviews: [
    { name: 'Rani', city: 'Bandung', rating: 5, heat: 4, text: 'Pedasnya kaget, terus hilang. Sekarang gantian sama kopi pagi.' },
    { name: 'Dimas', city: 'Jakarta', rating: 4, heat: 5, text: 'Teguk pertama langsung merem. Teguk kedua baru kerasa jeruknya. Saran saya jangan diseruput pelan, sekali minum saja sampai habis.' },
    { name: 'Laras', city: 'Yogyakarta', rating: 5, heat: 3, text: 'Asamnya pas.' },
    { name: 'Yoga', city: 'Surabaya', rating: 3, heat: 5, text: 'Buat saya terlalu pedas kalau perut kosong. Setelah makan lebih enak, dan dicampur air hangat juga masih kerasa jahenya.' },
    { name: 'Mita', city: 'Semarang', rating: 5, heat: 3, text: 'Botolnya kecil, muat di tas kerja. Saya simpan dua di kulkas kantor.' },
    { name: 'Fajar', city: 'Denpasar', rating: 4, heat: 4, text: 'Hangatnya sampai dada. Enak habis lari.' },
    { name: 'Sinta', city: 'Malang', rating: 4, heat: 2, text: 'Saya sudah biasa minum jahe, jadi ini tergolong ringan. Yang saya suka, rasanya tidak manis buatan.' },
  ],
};
