# Database Risol Yummy untuk XAMPP

Database baru bernama `risol_yummy_web` dibuat terpisah dari database lama `risol_yummy`.
Untuk web ini, gunakan `risol_yummy_web.sql`; `risol_yummy.sql` adalah skema lama.

## Menjalankan web

1. Import `risol_yummy_web.sql` melalui phpMyAdmin (**Import**). Script tidak menghapus database lama.
2. Salin isi folder `www` ke folder baru, misalnya `C:\xampp\htdocs\risol-yummy-app`.
3. Jalankan **Apache** dan **MySQL** dari XAMPP Control Panel.
4. Buka `http://localhost/risol-yummy-app/`.
5. Masuk dengan akun awal **admin / admin123**, lalu ganti password dari halaman **Menu**.

Jika MySQL XAMPP memakai kata sandi root, sesuaikan `DB_USER` dan `DB_PASS` di `www/api/config.php`.

Web harus dibuka lewat alamat `http://localhost/...`, bukan dengan membuka `index.html` langsung. Login, pendaftaran, menu, pesanan, status dapur, transaksi, dan nomor WhatsApp disimpan melalui API PHP ke database MySQL.

## Isi database

- `users`: akun dengan password yang disimpan sebagai hash.
- `products`: menu dan harga.
- `orders`: pesanan, DP, tanggal ambil, dan status dapur.
- `transactions`: pemasukan dan pengeluaran.
- `settings`: pengaturan toko, termasuk nomor WhatsApp.
