# Lean Website Blueprint — **Loogoh**

## 1. Objective & Ukuran Keberhasilan

### Objective

Membangun website pembelajaran bahasa Arab yang membantu pengguna belajar secara fleksibel, efisien, dan menyenangkan melalui materi bertingkat, ilustrasi menarik, serta latihan kosakata dan percakapan sehari-hari.

### Ukuran Keberhasilan (Success Metrics)

* Pengguna berhasil membuat akun dan login.
* Pengguna memilih salah satu kelas (Pemula, Menengah, Lanjutan).
* Pengguna menyelesaikan minimal satu materi pembelajaran.
* Pengguna menghafal kosakata melalui latihan yang tersedia.
* Pengguna mempelajari minimal satu percakapan harian.
* Pengguna kembali menggunakan website untuk melanjutkan pembelajaran.

---

# 2. Audience, Problem, Asumsi, dan User Story

## Target Audience

* Pelajar yang ingin belajar bahasa Arab dari nol.
* Mahasiswa atau santri yang ingin menambah kemampuan bahasa Arab.
* Pekerja yang memiliki waktu belajar terbatas.
* Siapa saja yang ingin belajar secara mandiri melalui internet.

---

## Problem

Calon pembelajar bahasa Arab mengalami beberapa kendala:

* Sulit meluangkan waktu mengikuti kursus.
* Terbatas oleh lokasi belajar.
* Materi sering terasa membosankan.
* Sulit menghafal kosakata secara konsisten.
* Tidak memiliki media belajar yang sederhana dan mudah dipahami.

---

## Asumsi

* Pengguna lebih nyaman belajar melalui browser.
* Pengguna menyukai tampilan visual yang menarik.
* Pengguna lebih mudah memahami materi yang disusun bertahap.
* Ilustrasi membantu proses mengingat kosakata.
* Materi singkat lebih mudah dipelajari dibanding materi panjang.

---

## User Story

> Sebagai seseorang yang ingin belajar bahasa Arab, saya ingin memilih kelas sesuai kemampuan saya agar materi yang saya pelajari sesuai dengan tingkat pemahaman saya.

> Sebagai pengguna, saya ingin menghafal kosakata dengan ilustrasi sehingga lebih mudah mengingatnya.

> Sebagai pengguna, saya ingin belajar percakapan sehari-hari sehingga dapat langsung mempraktikkannya.

---

# 3. Kemampuan Inti MVP (Maksimal 3)

## 1. Sistem Login

Pengguna dapat:

* Login
* Masuk ke akun
* Mengakses materi belajar

---

## 2. Pembelajaran Bertingkat

Terdapat tiga level pembelajaran:

* Pemula
* Menengah
* Lanjutan

Setiap level berisi:

* Kosakata
* Percakapan
* Materi singkat

---

## 3. Modul Belajar Interaktif

Setiap materi menampilkan:

* Ilustrasi
* Kosakata
* Arti
* Contoh penggunaan
* Percakapan sederhana

---

# 4. Struktur Website

## Hierarki Konten

```
Home
│
├── Hero
│
├── Tentang Loogoh
│
├── Keunggulan
│
├── Pilihan Kelas
│
│    ├── Pemula
│    ├── Menengah
│    └── Lanjutan
│
├── Preview Materi
│
├── Cara Belajar
│
├── Login
│
└── Footer
```

---

## Section

### Hero

Berisi:

* Judul utama
* Penjelasan singkat
* Tombol Mulai Belajar

**CTA Utama**

> Mulai Belajar

---

### Tentang Loogoh

Menjelaskan bahwa website membantu belajar bahasa Arab:

* kapan saja
* di mana saja
* mudah dipahami
* efisien

---

### Keunggulan

Contoh poin:

* Belajar fleksibel
* Materi bertingkat
* Ilustrasi menarik
* Mudah dipahami
* Gratis memulai

---

### Pilihan Kelas

Tiga kartu:

* Pemula
* Menengah
* Lanjutan

Setiap kartu memiliki tombol:

> Mulai Kelas

---

### Preview Materi

Contoh isi:

* Kosakata
* Ilustrasi
* Percakapan
* Latihan sederhana

---

### Cara Belajar

Langkah:

1. Login
2. Pilih kelas
3. Pelajari kosakata
4. Pelajari percakapan
5. Ulangi materi

---

### Footer

Berisi:

* Tentang
* Kontak
* Hak cipta

---

## Alur Pengunjung

```
Landing Page

↓

Melihat manfaat

↓

Klik Mulai Belajar

↓

Login

↓

Memilih level

↓

Masuk kelas

↓

Belajar kosakata

↓

Belajar percakapan

↓

Mengulang materi
```

---

# 5. Gaya Visual & Aset

## Gaya Visual

Konsep:

* Modern
* Bersih
* Minimalis
* Friendly
* Edukatif

---

## Warna

* Hijau sebagai warna utama
* Putih sebagai latar
* Abu muda untuk pemisah section
* Aksen kuning atau oranye untuk tombol CTA

---

## Tipografi

* Mudah dibaca
* Mendukung huruf Arab dan Latin
* Kontras yang baik

---

## Ilustrasi

Menggunakan ilustrasi bergaya flat atau semi-flat untuk:

* Belajar
* Buku
* Percakapan
* Kosakata
* Siswa

---

## Ikon

Ikon sederhana untuk:

* Login
* Kelas
* Kosakata
* Percakapan
* Progress

---

# 6. Constraints / Dependencies

## Teknologi

* HTML murni
* CSS murni
* JavaScript murni

---

## Batasan MVP

* Fokus pada web, bukan aplikasi mobile native.
* Tidak memerlukan backend kompleks pada tahap awal.
* Materi disusun secara statis terlebih dahulu sebelum dikembangkan menjadi dinamis.
* Sistem autentikasi dapat dimulai dari implementasi sederhana dan ditingkatkan pada iterasi berikutnya.

---

## Dependency

Diperlukan:

* Materi bahasa Arab
* Ilustrasi
* Ikon
* Logo Loogoh
* Struktur kelas
* Daftar kosakata
* Percakapan harian

---

# 7. Acceptance Criteria (Testable)

## Home

* Landing page tampil tanpa error.
* Semua section dapat diakses.
* Tombol CTA berfungsi.

---

## Login

* Pengguna dapat membuka halaman login.
* Validasi input berjalan sesuai aturan yang ditentukan.
* Pengguna yang berhasil login diarahkan ke halaman kelas.

---

## Kelas

* Tiga level pembelajaran tampil.
* Pengguna dapat memilih salah satu level.
* Halaman materi terbuka sesuai level yang dipilih.

---

## Materi

* Setiap materi menampilkan kosakata.
* Setiap kosakata memiliki arti.
* Setiap materi memiliki ilustrasi.
* Setiap materi memuat contoh percakapan sederhana.

---

## Navigasi

* Menu dapat diakses dari setiap halaman.
* Tombol kembali dan navigasi antarhalaman berfungsi.

---

## Responsivitas

* Website tetap nyaman digunakan pada desktop, tablet, dan perangkat seluler.
* Tata letak dan ukuran teks menyesuaikan ukuran layar tanpa mengganggu keterbacaan.

---

# 8. Open Questions

1. Apakah setiap level memiliki jumlah materi yang sama?
2. Apakah pengguna dapat menyimpan progres belajar?
3. Apakah akan tersedia fitur pencarian kosakata?
4. Apakah akan ada kuis atau evaluasi setelah menyelesaikan materi?
5. Apakah materi percakapan dilengkapi audio pelafalan?
6. Apakah tersedia sertifikat setelah menyelesaikan seluruh level?
7. Apakah akan ada dashboard pengguna yang menampilkan progres dan statistik belajar?
8. Apakah website akan mendukung mode gelap (dark mode) pada versi berikutnya?
9. Apakah akan tersedia fitur bookmark untuk menyimpan kosakata favorit?
10. Apakah konten akan dikelola melalui panel admin atau diperbarui langsung pada berkas HTML di tahap awal?
