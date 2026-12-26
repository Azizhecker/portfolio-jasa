# Revisi pemesanan otomatis
1. Jalankan supabase/migrations/20261226_order_whatsapp.sql di SQL Editor Supabase.
2. Hubungkan perangkat pengirim di Fonnte. Gunakan nomor pengirim berbeda dari nomor admin penerima.
3. Tambahkan FONNTE_TOKEN dan WHATSAPP_ADMIN_NUMBER (format 628...) ke .env.local dan Vercel Environment Variables (Production). Jangan gunakan prefix NEXT_PUBLIC_. Pertahankan variabel Supabase yang sudah ada.
4. npm ci, npm run build, npm run dev. Uji dengan akun pelanggan dan pesanan uji. Redeploy Vercel setelah konfigurasi.
5. Pastikan pesanan muncul di dashboard admin, WhatsApp diterima, tidak ada tab baru, dan pelanggan kembali ke / setelah 4 detik.

Status accepted berarti API menerima permintaan, bukan bukti pesan sampai. Jika gagal, pesanan tetap tersimpan. Tabel order_whatsapp_notifications mencatat sending/accepted/failed. Tidak ada retry otomatis untuk menghindari duplikasi pada timeout; admin dapat memeriksa dashboard dan log Fonnte. Jangan hapus catatan sebelum memastikan pesan belum terkirim. Pastikan kebijakan privasi mencakup pengiriman data pesanan melalui penyedia pihak ketiga.

ZIP sumber tidak berisi dependensi, konfigurasi rahasia, maupun definisi RPC Supabase; pengujian build dan integrasi langsung harus dilakukan di lingkungan pengguna.
