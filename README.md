# Inventory Barang

Website sederhana untuk menyimpan data nama barang, harga, dan satuan barang, dengan URL foto, lokasi, dan stok sebagai field tambahan. Guest bisa melihat katalog table/card, search, dan filter. Admin bisa login untuk input, edit, update, hapus barang, dan mengatur default tampilan katalog.

## Stack

- Next.js App Router
- Supabase Auth + Database
- Deploy siap ke Vercel

## Setup Supabase

1. Buat project baru di Supabase.
2. Buka `SQL Editor`, jalankan isi file `supabase/schema.sql`.
3. Kalau ingin isi data awal, jalankan isi file `supabase/seed.sql`.
4. Buka `Authentication > Users`, buat 1 user admin dengan email dan password.
5. Ambil `Project URL` dan `anon public key` dari `Project Settings > API`.

Kalau tabel `items` sudah dibuat dari versi sebelumnya yang belum punya kolom satuan, jalankan `supabase/migration-add-unit.sql`. Untuk menambahkan pengaturan default tampilan katalog pada database lama, jalankan `supabase/migration-add-app-settings.sql`. Setelah itu boleh jalankan `supabase/seed.sql`.

## Setup lokal

```bash
npm install
cp .env.example .env.local
npm run dev
```

Isi `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Halaman:

- `/` katalog guest
- `/login` login admin
- `/admin` dashboard CRUD admin

## Deploy Vercel

1. Push project ini ke GitHub.
2. Import repo di Vercel.
3. Tambahkan environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy.

## Catatan role

Versi ini memakai 1 admin melalui Supabase Auth. Semua user yang login dianggap admin. Untuk fase berikutnya, bisa ditambah tabel `profiles` dengan kolom `role` seperti `super_admin`, `admin`, dan `viewer`, lalu policy Supabase dibuat lebih ketat berdasarkan role tersebut.
