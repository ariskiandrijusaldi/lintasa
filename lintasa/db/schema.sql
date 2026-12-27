CREATE DATABASE IF NOT EXISTS lintasa
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE lintasa;

CREATE TABLE IF NOT EXISTS pengguna (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS tempat (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(180) NOT NULL,
  kategori ENUM('wisata', 'makan', 'menginap') NOT NULL,
  deskripsi VARCHAR(500) NOT NULL,
  latitude DECIMAL(10, 7) NOT NULL,
  longitude DECIMAL(10, 7) NOT NULL,
  level_harga TINYINT UNSIGNED NOT NULL DEFAULT 2,
  google_place_id VARCHAR(255) NULL UNIQUE,
  rating_contoh DECIMAL(2, 1) NULL,
  ulasan_contoh INT NULL,
  is_mitra BOOLEAN NOT NULL DEFAULT FALSE,
  dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_tempat_kategori (kategori),
  INDEX idx_tempat_koordinat (latitude, longitude)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS ulasan (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  tempat_id INT NOT NULL,
  pengguna_id INT NULL,
  bintang TINYINT UNSIGNED NOT NULL,
  komentar TEXT NULL,
  dibuat TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_ulasan_rating CHECK (bintang >= 1 AND bintang <= 5),
  CONSTRAINT fk_ulasan_tempat FOREIGN KEY (tempat_id) REFERENCES tempat(id) ON DELETE CASCADE,
  CONSTRAINT fk_ulasan_pengguna FOREIGN KEY (pengguna_id) REFERENCES pengguna(id) ON DELETE SET NULL,
  INDEX idx_ulasan_tempat (tempat_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS interaksi (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  pengguna_id INT NOT NULL,
  tempat_id INT NOT NULL,
  aksi ENUM('lihat', 'simpan', 'kunjungi') NOT NULL,
  dibuat_pada TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_interaksi_pengguna FOREIGN KEY (pengguna_id) REFERENCES pengguna(id) ON DELETE CASCADE,
  CONSTRAINT fk_interaksi_tempat FOREIGN KEY (tempat_id) REFERENCES tempat(id) ON DELETE CASCADE,
  INDEX idx_interaksi_pengguna_aksi (pengguna_id, aksi),
  INDEX idx_interaksi_pengguna_tempat (pengguna_id, tempat_id),
  INDEX idx_interaksi_dibuat (dibuat_pada)
) ENGINE=InnoDB;
