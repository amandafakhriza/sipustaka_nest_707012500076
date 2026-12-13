# SiPustaka NestJS API

Backend REST API NestJS + TypeORM + MySQL untuk menggantikan API Laravel SiPustaka Modul 11.

## Persiapan
1. Install Node.js 24 LTS dan XAMPP.
2. Jalankan MySQL dari XAMPP.
3. Buat database `sipustaka_nest` di phpMyAdmin.
4. Salin `.env.example` menjadi `.env`, lalu sesuaikan password MySQL.

## Menjalankan
```bash
npm install
npm run start:dev
```
API: `http://localhost:3000/api`

## Endpoint
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me` (Bearer token)
- POST `/api/auth/logout` (Bearer token)
- GET `/api/books`
- GET `/api/books/:id`
- GET `/api/books/:id/cover`
- POST `/api/books` (Bearer token, multipart `cover`)
- PUT/PATCH `/api/books/:id` (Bearer token, multipart `cover`)
- DELETE `/api/books/:id` (Bearer token)
- GET `/api/loans` (Bearer token)
- POST `/api/loans` (Bearer token)
- PATCH `/api/loans/:id` (Bearer token; status Dikembalikan)
- DELETE `/api/loans/:id` (Bearer token)

## Catatan
- Field buku: `judul`, `penulis`, `penerbit`, `tahun_terbit`, `stok`, `cover`.
- Field pinjaman: `book_id`, `user_id`, `tanggal_pinjam`, `tanggal_kembali`, `status`.
- Tabel dibuat otomatis oleh TypeORM (`synchronize: true`) untuk praktikum.
- Jangan commit `.env`, `uploads`, atau `node_modules`.
- Respons error validasi menggunakan HTTP 422.
