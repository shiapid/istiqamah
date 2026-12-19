# Istiqamah · Jurnal Ibadah

Aplikasi web progresif (PWA) untuk mencatat salat, amalan sunah, zikir, tilawah Al-Qur'an, arah kiblat, dan jurnal harian. Semua data tersimpan di perangkat pengguna (localStorage), tanpa akun dan tanpa server.

## Deploy ke Cloudflare Pages

Situs ini statis dan tidak perlu proses build.

- **Framework preset:** None
- **Build command:** *(kosongkan)*
- **Build output directory:** `/`

File `_headers` mengatur cache agar pembaruan `index.html` dan `sw.js` langsung diterima pengguna.

## Pembaruan versi

Berkas di repo ini dihasilkan oleh `pack-v4.py` dari sumber aplikasi. Setiap versi memakai nama cache service worker baru (`istiqamah-pwa-<versi>`), sehingga pengguna PWA mendapat versi terbaru setelah membuka ulang aplikasi.

APK Android dibagikan lewat GitHub Releases, bukan disimpan di repo.

## Lisensi dan sumber data

GPL-3.0 (lihat `LICENSE`). Teks Al-Qur'an, terjemahan, dan doa berasal dari EQuran.id. Indeks halaman Madani berasal dari Quran for Android (GPLv3). Rekaman azan oleh Aishatu98 (CC0).
