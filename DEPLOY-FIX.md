# Perbaikan deployment — 8 Desember 2026

Deploy sukses: https://3887bf59.tanur-ops.pages.dev
Produksi: https://tanur-ops.pages.dev

Penyebab Error 8000022: ID namespace KV masih placeholder.
wrangler.toml sekarang memakai proyek tanur-ops, output dist, binding TANUR_KV dengan namespace existing 67ece39bb207460b9892cf7911eb63f4.
Function dipindahkan dari functions/state.js ke functions/api/state.js.
Frontend terbaru disalin ke dist/index.html.

Verifikasi: Function berhasil dikompilasi dan dipublikasikan. GET produksi /api/state?room=tanur-pusat-2026 memberi HTTP 200 application/json dengan state null. Belum ada data pada room ini; tidak melakukan push, reset atau penggantian data cloud saat verifikasi.

Folder ini bukan checkout Git. Agar deployment otomatis Git tidak mengulang error, perubahan wrangler.toml dan lokasi Function harus diterapkan pada repository yang terhubung. Repository tersebut belum teridentifikasi dalam pemeriksaan ini.

Autentikasi server dan perlindungan konflik masih merupakan pekerjaan terpisah; keberhasilan publikasi Function tidak menyelesaikan keduanya.
