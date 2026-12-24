# Kopi Pole — Landing Page

Landing page statis untuk **Kopi Pole**, diimplementasikan mengikuti desain
**“Landing Page Kopi Pole — Clean Modern”** dari Google Stitch.

## Menjalankan secara lokal

```bash
# opsi 1: server statis bawaan Python
python3 -m http.server 8080
# lalu buka http://localhost:8080

# opsi 2: via npm
npm start
```

## Struktur

```
index.html                  Markup halaman (semantik, siap aksesibilitas)
assets/css/styles.css       Tailwind CSS hasil kompilasi (sudah diminifikasi)
assets/js/main.js           Menu seluler, tab zona, salin alamat, scroll-spy
assets/fonts/               Font self-hosted: Instrument Serif, Inter, Space Mono
assets/images/              Logo, favicon, dan gambar (WebP + fallback JPG)
src/input.css               Sumber CSS: @font-face, Tailwind directives, komponen
tailwind.config.js          Token desain Stitch (warna, tipografi, spacing, radius)
```

Halaman ini tidak membutuhkan framework atau CDN saat runtime—semua aset
disajikan secara lokal.

## Fitur & interaksi

- Navigasi sticky dengan state elevasi saat halaman digulir.
- Menu seluler (tombol hamburger) dengan dukungan keyboard `Escape`.
- Tab **Zona Ruang** (Kerja, Nongkrong, Roastery, Cepat Saji) yang dapat
  dioperasikan dengan klik maupun keyboard (`←`, `→`, `Home`, `End`).
- Tombol **Salin Alamat** dengan umpan balik visual dan status untuk pembaca layar.
- Tautan **Buka Google Maps**, jam buka, daftar menu, dan peta ilustratif SVG.
- Scroll-spy pada navigasi desktop, skip link, focus ring, serta dukungan
  `prefers-reduced-motion`.
- Responsif dari lebar 320px hingga desktop; gambar memakai WebP dengan fallback JPG.

## Mengubah konten

- **Teks, menu, harga, alamat, jam buka:** edit `index.html` (bagian menu saat ini
  berupa placeholder “segera hadir” sampai daftar menu resmi tersedia).
- **Warna, font, spacing, radius:** edit token di `tailwind.config.js`.
- **Gambar:** semua foto suasana sudah memakai foto asli Kopi Pole dari folder
  proyek (`WhatsApp Image ...`), dikonversi ke WebP + fallback JPG:
  - `hero-cafe-bar.*` & panel Nongkrong ← `10.35.32.jpeg`
  - `space-workspace.*` & panel Cepat Saji ← `11.04.32.jpeg`
  - `space-roastery.*` ← `11.04.33.jpeg`
  Ganti file di `assets/images/` dengan nama yang sama (atau perbarui
  `src`/`srcset` di `index.html`) jika ingin memakai foto lain.

## Build ulang CSS (opsional)

CSS sudah dikompilasi. Jika mengubah kelas Tailwind di `index.html` atau
`assets/js/main.js`:

```bash
npm install
npm run build:css
# atau saat mengembangkan:
npm run watch:css
```
