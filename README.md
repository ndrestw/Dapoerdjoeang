# Dapoer Djoeang — Wedding Landing Page 2026

Landing page paket pernikahan Dapoer Djoeang (Sukmajaya & Margonda, Depok).

- `index.html` — halaman yang tayang di https://dapoerdjoeang.com (GitHub Pages). **Jangan diedit langsung**; dibuat dari template dengan `node build.js`.
- `source-template.html` — versi sumber; gambar dirujuk sebagai `{{nama}}`. Meta SEO, Open Graph dan schema JSON-LD ada di `<head>` file ini.
- `build.js` — mengganti `{{nama}}` menjadi `assets/nama.webp` dan menambahkan lazy-load untuk gambar di bawah layar pertama.
- `assets/` — logo dan foto dari katalog All Inclusive Package 2026. File `.jpg`/`.png` adalah aslinya; `.webp` adalah versi terkompres yang dipakai halaman.
- `og-image.jpg`, `favicon*.png`, `apple-touch-icon.png` — gambar preview saat link dibagikan dan ikon tab.
- `robots.txt`, `sitemap.xml` — untuk Google. Perbarui `<lastmod>` di sitemap setiap kali konten berubah.
- `CNAME` — domain custom untuk GitHub Pages. Jangan dihapus.
- `preview.jpg` — tangkapan layar satu halaman penuh (lebar 1200px).

Menambah foto baru: simpan di `assets/`, buat versi `.webp`-nya, rujuk sebagai `{{nama}}` di template, lalu jalankan `node build.js`.

Font: Playfair Display (judul) dan Montserrat (teks), dari Google Fonts.
