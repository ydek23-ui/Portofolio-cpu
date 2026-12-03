# Portofolio — Adit

Satu halaman statis. Tanpa build step, tanpa framework.

## Menjalankan

**Lewat XAMPP**
1. Pastikan Apache jalan.
2. Buka `http://localhost/portfolio-adit/`

**Tanpa server**
Buka `index.html` langsung di browser.

## Yang perlu diganti

| Apa | Di mana | Catatan |
|---|---|---|
| **Foto profil** | `assets/img/profil.jpg` | Timpa file ini. Rasio 4:5 (mis. 800×1000). Tidak perlu ubah kode. |
| **Foto proyek** | `assets/img/proyek-flappy.jpg`, `assets/img/proyek-brilio.jpg`, `assets/img/proyek-caca.jpg` | Tiga proyek memakai foto. Timpa file-nya, rasio tampil 16:9 (gambar dipotong `object-fit: cover`). Saat difoto diklik, lightbox menampilkan versi utuh: `proyek-brilio-full.jpg` dan `proyek-caca-full.jpg` (Flappy memakai file yang sama). Portofolio ini tampil tanpa foto. |
| Nama | `index.html` — `.hero__name`, `.mark`, `<title>` | Cari `Adit` |
| Peran | `.hero__role` | Sekarang `Web developer` |
| Email | `#kontak` | `adit@example.com` |
| WhatsApp | `#kontak` | `https://wa.me/628000000000` |
| GitHub | `#kontak` | `https://github.com/adit` |
| Status | `.facts` | Sekarang `Terbuka untuk peluang` |

Semua teks ada di `index.html`. Tidak ada teks yang disembunyikan di JavaScript.

## Ganti warna

Semua warna diatur di `assets/css/style.css`, blok `:root`:

| Token | Fungsi |
|---|---|
| `--paper` | Background utama |
| `--paper-2` | Panel, hover, diagram |
| `--ink` | Teks utama |
| `--ink-2` | Teks sekunder |
| `--muted` | Label dan catatan |
| `--accent` | Aksen terakota |
| `--accent-bright` | Aksen di atas latar gelap |
| `--shade-1` | Latar bagian Cara kerja |
| `--shade-2` | Latar bagian Kontak |
| `--shade-3` | Latar footer |

Palet sekarang: mode gelap `#111110`, krem `#F2EEE6`, terakota `#E2704F`.

## Struktur

```
index.html
assets/
  css/style.css
  js/main.js
  img/profil.jpg
  img/proyek-brilio.jpg
  img/proyek-caca.jpg
  img/proyek-flappy.jpg
```

## Isi proyek

Empat entri di bagian **Karya**. Flappy Bird, Brilio, dan Fotfolio memakai foto; Portofolio tampil sebagai teks.

- **Portofolio ini** — tanpa foto
- **Flappy Bird** — tangkapan layar dari `localhost:50000`
- **Brilio** — mockup landing page studio kreatif (`assets/img/proyek-brilio.jpg`, dipotong dari gambar kiriman)
- **Fotfolio** — tangkapan layar halaman depan portofolio fotografi (`assets/img/proyek-caca.jpg`, dipotong dari gambar kiriman)

Mau menambah foto di proyek lain? Salin blok `<figure class="work__media">` milik Flappy Bird ke dalam `<article class="work">` yang dituju.

Kalau salah satu bukan karya kamu, hapus `<article class="work">` yang bersangkutan.

## Catatan teknis

- Font: IBM Plex Sans (display dan teks) dan IBM Plex Mono (label), Google Fonts. Kalau ingin offline, unduh font dan ganti `<link>` dengan `@font-face`.
- Interaksi: accordion karya, marquee, tombol magnetik, progress bar baca, dan reveal saat scroll. Semua menghormati `prefers-reduced-motion`.
- Tanpa JavaScript: seluruh konten tetap terbaca. Accordion memakai `<details>` native.
- Aksesibilitas: skip link, fokus terlihat, target sentuh 44px, kontras teks di atas 4.5:1.
