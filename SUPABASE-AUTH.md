# Autentikasi siswa KimyLab

Supabase Auth menangani akun siswa baru, kata sandi, reset, dan token sekali pakai. Payload tetap menangani login CMS secara terpisah. Akun dan kata sandi lama di Payload tidak disalin otomatis.

## Pengaturan Supabase

1. Aktifkan provider **Email**. Di **Authentication → URL Configuration**, atur **Site URL** ke domain KimyLab yang diterbitkan. Daftarkan URL tepat `/dashboard/reset-kata-sandi` pada domain produksi dan domain preview yang dipakai.
2. Di **Authentication → Email Templates → Magic Link**, sertakan `{{ .Token }}` agar tombol **Kirim token ke email** mengirim kode angka yang bisa dimasukkan ke Dashboard.
3. Alur reset standar menggunakan tautan PKCE dan dibuka di browser yang meminta reset. Untuk tautan yang bisa dibuka di browser lain, arahkan tautan pada template **Reset Password** ke `{{ .RedirectTo }}?token_hash={{ .TokenHash }}`. Gunakan SMTP sendiri untuk mengirim email ke pengguna umum sesuai batasan pengiriman Supabase.
4. Akun pelanggan harus sudah ada di **Supabase Auth**. Lewat operasi Admin Supabase yang tepercaya, tetapkan `app_metadata.subscription_active` ke `true`; gunakan `app_metadata.subscriber_name` untuk nama pelanggan, atau pastikan profilnya memiliki `user_metadata.name`. Jangan memakai `user_metadata` sebagai sumber status langganan. Tidak ada pembuatan langganan atau pembayaran otomatis di alur ini.
