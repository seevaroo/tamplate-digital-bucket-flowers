# 💐 Buket Cinta Digital — Untuk [Nama Kekasih]
Website romantis satu halaman yang menampilkan buket bunga interaktif, surat rahasia, penghitungan waktu hubungan, musik latar, galeri foto Polaroid, serta efek animasi kelopak yang jatuh.

## ✨ Fitur

- **Intro pembuka** dengan animasi bunga blooming dan teks sambutan.
- **Pemutar musik** `Sempurna (Acoustic Version)` dengan kontrol piringan hitam.
- **Buket bunga SVG interaktif** dengan lima bunga:
  - Pink Rose
  - Gold Tulip
  - White Daisy
  - Lavender
  - Peach Blossom
- **Pesan romantis** untuk setiap bunga, dilengkapi efek typewriter dan ledakan hati.
- **Surat cinta rahasia** dalam bentuk amplop yang dapat dibuka dan ditutup.
- **Penghitung hubungan** berdasarkan tahun, bulan, hari, jam, menit, dan detik.
- **Pengaturan tanggal jadian** yang tersimpan di `localStorage` browser.
- **Galeri Polaroid** dengan tampilan lightbox.
- **Animasi kelopak bunga** menggunakan HTML Canvas.
- Tampilan responsif dan kompatibel dengan browser modern.

## 🧭 Alur Penggunaan

```mermaid
flowchart TD
    A[Pengguna Membuka Website] --> B[Intro Overlay Ditampilkan]
    B --> C{Pengguna Ketuk Layar}
    C -->|Ya| D[Overlay Ditutup]
    D --> E[Musik Dimulai]
    D --> F[Konten Utama Ditampilkan]
    D --> G[Kelopak Bunga Mulai Jatuh]

    F --> H{Pilih Interaksi}

    H --> I[Ketuk Bunga]
    I --> J[Tandai Bunga Aktif]
    J --> K[Tampilkan Pesan dengan Efek Mengetik]
    K --> L[Munculkan Efek Hati dan Bintang]

    H --> M[Ketuk Buka Pesan Rahasia]
    M --> N[Tampilkan Amplop]
    N --> O{Ketuk Amplop}
    O -->|Ya| P[Buka Surat Cinta]
    P --> Q{Ketuk Tombol Tutup}
    Q -->|Ya| R[Lipat Kembali Surat]

    H --> S[Atur Tanggal Jadian]
    S --> T[Simpan Tanggal ke localStorage]
    T --> U[Perbarui Penghitung Hubungan]

    H --> V[Ketuk Foto Polaroid]
    V --> W[Buka Lightbox]
    W --> X{Ketuk Area Luar}
    X -->|Ya| Y[Tutup Lightbox]

    H --> Z[Ketuk Pemutar Musik]
    Z --> AA{Status Musik}
    AA -->|Sedang Berjalan| AB[Jeda Musik]
    AA -->|Sedang Dijeda| AC[Lanjutkan Musik]

    F --> AD[Scroll Halaman]
    AD --> AE[Elemen Muncul dengan Animasi Fade-in]
```

## 🗂️ Struktur Folder

File media berikut disimpan secara lokal dan tidak dilacak oleh Git. Letakkan file
dengan nama yang sesuai di folder proyek agar favicon dan musik latar berfungsi;
foto Polaroid bersifat opsional.

```text
.
├── index.html                         # Struktur dan konten utama website
├── styles.css                         # Tema, layout, dan animasi CSS
├── script.js                          # Interaksi, musik, countdown, dan canvas
├── .gitignore                         # Mengecualikan file media lokal
└── readme.md                          # Dokumentasi proyek
```

Nama file media lokal yang digunakan: `image.png`, `polaroid1.jpg`,
`polaroid2.jpeg`, `polaroid3.jpg`, dan `Sempurna (Acoustic Version).mp3`.

## 🚀 Cara Menjalankan

### Opsi 1 — Membuka langsung

Buka file `index.html` menggunakan browser modern.

### Opsi 2 — Menjalankan melalui server lokal

Di terminal PowerShell, masuk ke folder proyek lalu jalankan:

```powershell
python -m http.server 8000
```

Kemudian buka:

```text
http://localhost:8000
```

## ⚙️ Konfigurasi

Tanggal jadian default pada `script.js` adalah:

```javascript
const DEFAULT_DATE = "2025-12-2";
```

Pengguna dapat mengubah tanggal melalui tombol pengaturan pada bagian penghitung. Tanggal baru otomatis disimpan pada `localStorage` browser.

## 🛠️ Teknologi

- HTML5
- CSS3
- JavaScript (Vanilla)
- HTML Canvas
- SVG
- Mermaid
- Google Fonts

## 📝 Lisensi

Proyek ini dibuat sebagai halaman kejutan pribadi. Asset foto, teks, dan audio dapat disesuaikan atau diganti sesuai kebutuhan.
