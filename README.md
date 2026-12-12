# Product Service

Microservice produk (NestJS), berjalan di port 3002.

## Menjalankan
npm install
npm run start:dev

## Endpoint
| Method | Path | Keterangan |
|---|---|---|
| GET | /products | Daftar produk, filter ?category dan ?minPrice |
| GET | /products/:id | Detail produk |
| POST | /products | Tambah produk (opsional header x-user-id) |
| PUT | /products/:id | Ubah produk |
| DELETE | /products/:id | Hapus produk (header x-user-role: admin) |