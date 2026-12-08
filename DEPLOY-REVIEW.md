# Pemeriksaan Tanur Ops — 8 Desember 2026

Frontend dipublikasikan ke proyek Cloudflare Pages tanur-ops, branch main. Script injeksi editor dibersihkan; header nosniff, referrer-policy dan frame protection ditambahkan. Pemeriksaan sintaks script inline lulus.

## Belum selesai

1. Kritis: manifest memuat identitas jamaah dalam HTML publik tanpa login. Perlu memindahkan data ke backend terautentikasi dan membersihkan seed publik.
2. Kritis: pilihan akun/peran hanya mengganti identitas di browser, bukan autentikasi server.
3. API /api/state mengembalikan HTML, bukan JSON. state.js berada di root; Pages membutuhkan functions/api/state.js. ID KV di wrangler.toml masih placeholder.
4. Handler API yang tersedia belum memeriksa autentikasi, peran, ukuran atau struktur payload. Jangan aktifkan apa adanya.
5. Sinkronisasi mengirim seluruh appState; belum ada pemeriksaan versi/konflik sehingga pembaruan perangkat lain berisiko tertimpa.
6. Backup server, audit terautentikasi dan pemulihan belum terbukti tersedia.
7. Data manifest perlu verifikasi: satu jamaah masih NIK, dua tanggal penerbitan paspor bertahun 1978, serta tanggal penerbitan setelah keberangkatan Agustus 2026.

Pemeriksaan ini mencakup halaman manifest, konfigurasi cloud, kode penyimpanan dan akses. Alur ekspor PDF/Excel, kamera QR, roomlist dan operasi multiuser belum diuji menyeluruh. Deploy frontend bukan tanda siap produksi multiuser.
