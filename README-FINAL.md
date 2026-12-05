# AzizBrandEskom — paket integrasi v1 (kandidat pengujian)

1. Backup folder proyek dan database Supabase. Jangan jalankan seed ulang.
2. Ekstrak ZIP ke root proyek, timpa file yang sama. Paket berisi source gabungan 9.1, 9.1.1 dan modul baru; pertahankan public/images, .env.local, .git dan node_modules.
3. Jalankan SQL `supabase/migrations/0100_business.sql` di SQL Editor setelah migrasi 0091 sebelumnya. Periksa dulu apakah projects.id atau orders.order_number merupakan identity: jika ya, jangan ubah default kolom tersebut; gunakan sequence identity yang ada. Periksa kolom wajib testimonials dengan query di bawah. Backup sebelum migrasi. Jangan jalankan migrasi saat ada transaksi aktif.
4. Pastikan env lama tersedia: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY (server only), NEXT_PUBLIC_WHATSAPP_NUMBER, NEXT_PUBLIC_BUSINESS_EMAIL. Tambahkan NEXT_PUBLIC_SITE_URL=https://domain-asli setelah hosting. Jangan commit .env.local.
5. Jalankan npm install, npx tsc --noEmit, npx eslint src scripts, npm run build, npm run dev. Jangan deploy jika gagal.
6. Admin: uji projects (draft/publish, thumbnail dan galeri), customers, orders, payments, expenses, finance (target tabungan), testimonials, settings. Invoice tersedia dari tabel pesanan, gunakan Print > Save as PDF. Uji sebagai pengunjung tanpa login, termasuk harga dan paket nonaktif. Uji order online hanya dengan data dummy; permintaan dicatat sebelum WhatsApp dibuka. Tidak ada payment gateway.
7. Portfolio bucket bersifat publik: jangan upload dokumen privat. Bukti transaksi saat ini berupa URL privat opsional, bukan upload. File gambar lama tidak dihapus otomatis dari storage. Batas pemuatan admin 1000 baris. Pengaturan dinamis hanya tagline, WhatsApp, email, lokasi; nama/logo tetap brand lama. Target tabungan dicatat manual, bukan otomatis laba. Pesanan dan pembayaran tidak dihapus permanen. Tidak ada deduplikasi pelanggan atau idempotensi order. Sebelum membuka order publik, pasang rate limiting/CAPTCHA dan uji penyalahgunaan; jangan publikasikan endpoint tanpa perlindungan tersebut. Verifikasi RLS dan grants pada database nyata.

SQL pemeriksaan tambahan (read only):
```sql
select table_name,column_name,data_type,is_nullable,column_default,is_identity from information_schema.columns where table_schema='public' and table_name in ('projects','orders','testimonials') order by table_name,ordinal_position;
```
Jika testimonials mempunyai kolom NOT NULL lain tanpa default, sesuaikan business-fields.ts dan action dengan kolom asli sebelum membuat testimoni. Migrasi menambahkan kolom customer_name/service/message bila belum ada, tidak memindahkan ulasan lama otomatis.

## Hosting
Gunakan hosting Next.js yang mengizinkan penggunaan komersial (misalnya paket Vercel komersial sesuai ketentuan saat mendaftar). Buat repo privat, pastikan .gitignore mengecualikan .env*, node_modules, .next; jangan commit secret. Push setelah build sukses. Import repo di hosting, set environment variables, deploy, konfigurasi domain dan DNS sesuai instruksi penyedia. Uji login, order, RLS, sitemap, robots, dan gambar pada URL produksi. Domain/hosting tidak dibuat otomatis oleh paket ini.

## Pemasaran 30 hari
Minggu 1: rapikan lima portofolio, tawarkan paket pada 10 calon pelanggan UMKM relevan per hari dengan pesan personal, jangan spam. Minggu 2: unggah 3 studi kasus, follow-up calon pelanggan yang bersedia, tawarkan konsultasi. Minggu 3: minta izin testimoni pelanggan asli dan tawarkan referral. Minggu 4: evaluasi jumlah prospek, respons, penawaran, konversi, omzet dan biaya. Target Rp30 juta/5 bulan membutuhkan Rp6 juta tabungan per bulan; pendapatan harus lebih tinggi daripada target setelah biaya. Jangan menjanjikan hasil penjualan.

## Status pengujian
Pemeriksaan sintaks TypeScript/TSX dengan transpileModule saja. Tidak ada dependency lokal, koneksi Supabase atau build produksi yang terverifikasi. Ini kandidat integrasi, bukan rilis produksi teruji.
