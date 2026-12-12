# Hasil Pengujian Product Service

| No | Pengujian | Hasil |
|---|---|---|
| 1 | GET /products | 200 |
| 2 | POST /products valid | 201 |
| 3 | GET /products?category&minPrice | 200 |
| 4 | POST /products data tidak valid | 400 |
| 5 | GET /products/999 | 404 |
| 6 | POST slug duplikat | 409 |
| 7 | POST dengan x-user-id valid | 201 |
| 8 | POST dengan x-user-id tidak ada | 400 |
