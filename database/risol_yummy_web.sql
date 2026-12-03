CREATE DATABASE IF NOT EXISTS risol_yummy_web
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE risol_yummy_web;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  wa VARCHAR(30) NOT NULL DEFAULT '',
  role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS products (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  price INT UNSIGNED NOT NULL,
  category VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_products_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS orders (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT UNSIGNED DEFAULT NULL,
  product_id INT UNSIGNED DEFAULT NULL,
  customer_name VARCHAR(100) NOT NULL,
  customer_phone VARCHAR(30) NOT NULL,
  product_name VARCHAR(100) NOT NULL,
  quantity INT UNSIGNED NOT NULL,
  pickup_date DATE NOT NULL,
  total_amount INT UNSIGNED NOT NULL,
  dp_amount INT UNSIGNED NOT NULL,
  dp_paid TINYINT(1) NOT NULL DEFAULT 0,
  production_status ENUM('Menunggu', 'Diproses', 'Siap')
    NOT NULL DEFAULT 'Menunggu',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_orders_user (user_id),
  KEY idx_orders_pickup (pickup_date, production_status),
  CONSTRAINT fk_web_orders_user
    FOREIGN KEY (user_id) REFERENCES users (id)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT fk_web_orders_product
    FOREIGN KEY (product_id) REFERENCES products (id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS transactions (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  order_id INT UNSIGNED DEFAULT NULL,
  type ENUM('Pemasukan', 'Pengeluaran') NOT NULL,
  amount INT UNSIGNED NOT NULL,
  description VARCHAR(255) NOT NULL,
  transaction_date DATE NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_transactions_date (transaction_date, type),
  CONSTRAINT fk_web_transactions_order
    FOREIGN KEY (order_id) REFERENCES orders (id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS settings (
  setting_key VARCHAR(60) NOT NULL,
  setting_value VARCHAR(255) NOT NULL,
  PRIMARY KEY (setting_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO users (username, password_hash, name, wa, role)
VALUES (
  'admin',
  '$2y$10$uqlR4qRRic4mw/MmRVJUJOAcfr9NYkxbb3n1MrZfAIXgf1bdC6oTC',
  'Admin Risol Yummy',
  '',
  'admin'
);

INSERT IGNORE INTO products (id, name, price, category, description) VALUES
  (1, 'Risol Mayo', 3500, 'Favorit',
   'Isi smoked beef, telur, dan mayones. Kulitnya renyah.'),
  (2, 'Risol Ragout', 4000, 'Favorit',
   'Isi ayam, wortel, dan kentang dalam saus krim.'),
  (3, 'Risol Sayur', 3000, 'Ringan',
   'Isi sayur segar berbumbu, gurih dan tidak berminyak.'),
  (4, 'Risol Frozen isi 10', 30000, 'Frozen',
   'Siap goreng, awet di freezer.');

INSERT IGNORE INTO settings (setting_key, setting_value)
VALUES ('whatsapp_toko', '6285882077754');
