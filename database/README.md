# Database Risol Yummy

Database baru bernama `risol_yummy_web` dibuat terpisah dari database lama `risol_yummy`.
Untuk web ini, gunakan `risol_yummy_web.sql`; `risol_yummy.sql` adalah skema lama.

## Menjalankan lokal dengan XAMPP

1. Import `risol_yummy_web.sql` melalui phpMyAdmin (**Import**). Script tidak menghapus database lama.
2. Salin isi folder `www` ke folder baru, misalnya `C:\xampp\htdocs\risol-yummy-app`.
3. Jalankan **Apache** dan **MySQL** dari XAMPP Control Panel.
4. Buka `http://localhost/risol-yummy-app/`.
5. Masuk dengan akun awal **admin / admin123**, lalu ganti password dari halaman **Menu**.

Jika MySQL XAMPP memakai kata sandi root, sesuaikan `DB_USER` dan `DB_PASS` di `www/api/config.php`.

Web harus dibuka lewat alamat `http://localhost/...`, bukan dengan membuka `index.html` langsung.

## Hosting PHP dan MySQL

Vercel tidak menjalankan file PHP ini sebagai backend. Untuk memakai aplikasi tanpa migrasi backend, gunakan hosting yang menyediakan PHP 8.1+ dan MySQL, lalu:

1. Buat database MySQL di panel hosting dan import `risol_yummy_web.sql`.
2. Unggah **isi folder `www`** ke document root situs (misalnya `public_html`), agar `index.html` dan folder `api` berada di sana.
3. Atur environment variable `DB_HOST`, `DB_NAME`, `DB_USER`, dan `DB_PASS` di konfigurasi PHP hosting sesuai kredensial database yang diberikan provider. Jangan memakai `127.0.0.1` kecuali provider menyatakan database tersedia di host tersebut.
4. Buka domain situs. API harus bisa diakses melalui `/api/index.php`; jangan membuka file HTML secara lokal atau hanya mengunggah frontend ke Vercel.

Nilai default koneksi di `www/api/config.php` hanya untuk XAMPP lokal. Jika provider tidak mendukung environment variable PHP, sesuaikan nilai default di file tersebut sebelum mengunggah, dan jangan commit kredensial database ke repository.

Login, pendaftaran, menu, pesanan, status dapur, transaksi, dan nomor WhatsApp disimpan melalui API PHP ke database MySQL.

## Isi database

- `users`: akun dengan password yang disimpan sebagai hash.
- `products`: menu dan harga.
- `orders`: pesanan, DP, tanggal ambil, dan status dapur.
- `transactions`: pemasukan dan pengeluaran.
- `settings`: pengaturan toko, termasuk nomor WhatsApp.
