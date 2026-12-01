# Formulir Pendaftaran → Google Drive (Google Sheet)

Formulir di `/register` (dan `/en/register`) mengirim data ke Google Apps Script.
Script menyimpan tiap pendaftar sebagai satu baris di Google Sheet milik akun
panitia PMB, sehingga data tersimpan langsung di Google Drive akun tersebut.

## Pemasangan (sekali saja, ±10 menit)

Lakukan saat **login sebagai akun pemilik data PMB** (akun Google Drive tujuan).

1. Buka <https://sheets.new>, beri nama mis. **"Pendaftar PMB STMIK Tazkia"**.
   File ini otomatis tersimpan di Google Drive akun tersebut.
2. Menu **Ekstensi → Apps Script**. Hapus isi `Code.gs`, tempel isi file
   [`Code.gs`](./Code.gs) dari folder ini, lalu **Simpan**.
3. Pilih fungsi **`setup`** di toolbar → **Jalankan** → izinkan akses
   (Review permissions → pilih akun → Allow). Sheet "Pendaftar" beserta judul
   kolom akan dibuat.
4. **Terapkan (Deploy) → Deployment baru** → jenis **Aplikasi web**:
   - Jalankan sebagai: **Saya** (akun pemilik)
   - Yang memiliki akses: **Siapa saja** (Anyone)
   - Klik **Deploy**, salin **URL aplikasi web** (berakhiran `/exec`).
5. Pasang URL tersebut sebagai variabel lingkungan
   `PUBLIC_REGISTRATION_ENDPOINT`:
   - **Cloudflare Pages** → project → Settings → Environment variables →
     tambahkan untuk *Production* (dan *Preview* bila perlu) → deploy ulang.
   - **Lokal**: salin `frontend/.env.example` menjadi `frontend/.env` dan isi URL-nya.

> "Siapa saja" hanya berarti URL bisa *menerima kiriman* formulir.
> Isi Google Sheet tetap privat dan hanya bisa dibuka pemilik Drive
> (dan orang yang dibagikan secara manual).

## Mengubah script

Setelah mengedit `Code.gs` di Apps Script: **Terapkan → Kelola deployment →
ikon pensil → Versi: Versi baru → Terapkan**. URL tetap sama.

## Kolom di Google Sheet

Waktu Daftar, Nama, Tempat Lahir, Tanggal Lahir, Jenis Kelamin, Nama Ibu, Agama,
Kewarganegaraan, NIK, NISN, HP, Email, Jalan, RT, RW, Kelurahan, Kecamatan,
Kode Pos, Bahasa Form.

## Keamanan

- Validasi ulang di server (wajib isi, NIK 16 digit, NISN 10 digit, HP `08…`, email).
- Kolom honeypot tersembunyi untuk menyaring bot.
- Semua nilai disimpan sebagai teks (mencegah *formula injection* dan menjaga angka 0 di depan).
- Data berisi NIK & nama ibu: **jangan** bagikan sheet ke publik.
