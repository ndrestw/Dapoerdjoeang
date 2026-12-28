# Dapoer Djoeang — Wedding Landing Page 2026

Landing page paket pernikahan Dapoer Djoeang (Sukmajaya & Margonda, Depok).

- `index.html` dan `<halaman>/index.html` — halaman yang tayang di https://dapoerdjoeang.com (GitHub Pages). **Jangan diedit langsung**; dibuat dengan `node build.js`.
- `source-template.html` — sumber halaman utama. Meta SEO, Open Graph dan schema JSON-LD ada di `<head>` file ini.
- `pages/` — sumber halaman lain. `pages/paket-lamaran-depok.html` menjadi `/paket-lamaran-depok/`. Saat ini 27 halaman: arisan (contoh pesanan memakai harga menu), meeting & acara kantor (ruang meeting Kopi Djoe, harga lewat WhatsApp), makan keluarga (contoh pesanan memakai harga menu), paket wedding, paket 200–400 pax (harga lewat WhatsApp), halal bihalal & gathering, menu restoran (harga ada di daftar dan di JSON-LD), bukber, venue dekat Cibubur, harga paket pernikahan, paket sesuai budget, akad, resepsi, 100 pax, pendopo, intimate wedding, paket lamaran, venue, cabang Sukmajaya & Margonda, sewa gedung, catering, galeri, tentang kami, testimoni, FAQ, kontak.
- `partials/` — bagian yang dipakai semua halaman: `style.css`, `head.html`, `header.html` (menu), `footer.html`, `locations.html` (kartu dua cabang), `packages.html` (kartu harga paket), `cta.html`. Ubah di sini sekali, berlaku di semua halaman. Disisipkan dengan `{{> nama}}`.
- `build.js` — menyisipkan partials, mengganti `{{nama}}` gambar menjadi `/assets/nama.webp`, menambahkan lazy-load, dan memeriksa schema JSON-LD.
- Halaman baru: buat `pages/<slug>.html`, jalankan `node build.js`, tambahkan URL-nya ke `sitemap.xml`.
- `assets/` — logo dan foto dari katalog All Inclusive Package 2026. File `.jpg`/`.png` adalah aslinya; `.webp` adalah versi terkompres yang dipakai halaman.
- `og-image.jpg`, `favicon*.png`, `apple-touch-icon.png` — gambar preview saat link dibagikan dan ikon tab.
- `robots.txt`, `sitemap.xml` — untuk Google. Perbarui `<lastmod>` di sitemap setiap kali konten berubah.
- `llms.txt` — ringkasan harga, cabang dan halaman untuk asisten AI. **Ubah juga di sini kalau harga berubah**, begitu pula `offers` di JSON-LD halaman paket.
- `167910a66cea2009256cb97c8905033e.txt` — kunci IndexNow, untuk memberi tahu Bing saat halaman berubah. Jangan dihapus.
- Jam buka ada di `partials/footer.html`, `llms.txt`, halaman kontak, menu, makan keluarga, arisan, meeting, bukber dan kedua cabang, serta `openingHoursSpecification` di JSON-LD. Ubah semuanya kalau jamnya berganti.
- `CNAME` — domain custom untuk GitHub Pages. Jangan dihapus.
- `preview.jpg` — tangkapan layar satu halaman penuh (lebar 1200px).

Menambah foto baru: simpan di `assets/`, buat versi `.webp`-nya, rujuk sebagai `{{nama}}` di template, lalu jalankan `node build.js`.

Font: Montserrat, dari Google Fonts. `home.css` hanya dipakai di Beranda.
