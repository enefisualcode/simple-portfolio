# Portfolio Nabil Falah

Portfolio personal untuk Nabil Falah, dibuat dengan React/Vinext dan Tailwind CSS.

## Menjalankan secara lokal

1. Pastikan Node.js versi 22 atau lebih baru tersedia.
2. Jalankan `npm install` bila folder `node_modules` belum tersedia.
3. Jalankan `npm run dev`.
4. Buka alamat lokal yang ditampilkan di terminal (biasanya `http://localhost:5173`).

## Mengubah isi portfolio

Semua data project ada di `lib/projects.ts`. Halaman utama, halaman detail, dan sitemap membaca dari file itu, jadi menambah project cukup dengan menambah satu entri.

Simpan gambar di `public/images/` (format `.webp`, lebar maksimal 1600px) lalu tulis path-nya di entri project.

Foto profil opsional: `public/images/nabil.jpg`. Jika tidak ada, yang tampil inisial "NF".
