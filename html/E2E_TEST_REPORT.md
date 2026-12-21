# E2E Test Report — `jauhariandev.my.canva.site` (PT Permata Indika Mandiri / PIM Cargo)

**Tanggal:** 2026-12-21  
**Tool:** Playwright Chromium 161.0.8219.4 (headless)

---

## 1. Setup Command

| Command | Status | Catatan |
|---|---|---|
| `npx playwright install --with-deps chromium` | ⚠️ Partial | `sudo` membutuhkan password sehingga `--with-deps` tidak dijalankan. Sebagai gantinya `npx --yes playwright install chromium` berhasil mengunduh Chromium v1260 (`161.0.8219.4`) dan **berjalan normal tanpa error** karena library sistem sudah tersedia. |
| `claude mcp add playwright -- npx @playwright/mcp@latest --headless --browser chromium` | ❌ Dilewati | CLI `claude` belum terinstal di environment ini (`~/.claude` tidak ditemukan). |

---

## 2. Hasil E2E Test Website Asli (`https://jauhariandev.my.canva.site`)

| Test Case | Hasil | Detail |
|---|---|---|
| Initial Page Load | ✅ PASS | HTTP 200, Title wrapper: `Logistra – Freight Website`, Title iframe: `PIM Cargo - a sturdy, trusted land freight company` |
| Struktur Multi-Halaman | ✅ PASS | 26 halaman ditemukan & di-crawl (Home, About, Services, 9 layanan, B2B Cargo, News, 10 artikel, Contact, Terms & Conditions) |
| Gambar (Homepage iframe) | ✅ PASS | 12/12 loaded (10 unik), 4 gambar testimoni memiliki `alt=""` |
| Console / Page Errors | ✅ PASS | 0 console errors, 0 JS page errors, 0 failed requests (1 console warning dari wrapper Canva: `"Embed fetcher is not set"`) |
| External Links (Canva footer) | ✅ PASS | 4/4 HTTP 200 |
| Language Toggle EN ↔ ID | ✅ PASS | Seluruh teks berubah mulus dari English ke Bahasa Indonesia dan kembali |
| Quick Estimate Form Submit | ✅ PASS | Menampilkan pesan WhatsApp dan memicu `waSend(...)` |
| Services Carousel Pager Dots | ✅ PASS | 3 titik pagination berfungsi di desktop (3 kartu/halaman) |
| FAQ Accordion | ✅ PASS | 5 `<details>` accordion berfungsi (buka/tutup) |
| Hamburger Menu Drawer | ✅ PASS | Drawer terbuka (`body.open`, `aria-expanded="true"`, 18 link) dan navigasi ke `/page-3` (Services) berjalan |
| Bottom Quote Form | ✅ PASS | 3 input (`What are you sending?`, `Destination`, `Shipping date`) dapat diisi |
| Responsivitas (Wrapper & Iframe) | ✅ PASS | Desktop `1440×900`, Tablet `768×1024`, Mobile `390×844` — `overflowX: false` |

### Catatan Temuan Minor pada Website Asli
- Wrapper Canva memuat konten di dalam `<iframe>` dari domain `*.canvacode.com`.
- `title` halaman luar masih default template (`Logistra – Freight Website`), berbeda dengan konten asli (`PIM Cargo`).
- Pada 8 halaman (`news.html`, `cargo.html`, `relocation-service.html`, dan beberapa artikel), `lang.js` asli dapat memicu `NotFoundError` pada `insertBefore` ketika `<button class="burger">` belum berada di dalam `.navr`. Bug ini **sudah diperbaiki** di versi HTML hasil recreate.
- 4 gambar testimoni di homepage memiliki `alt=""`.
- Form penawaran di bagian bawah masih berlabel `(Demo form — no data was sent.)` meskipun juga memicu `wa.me`.

---

## 3. Hasil Verifikasi Website Hasil Recreate (`html/`)

Seluruh **26 halaman** di-serve secara lokal dan diuji ulang dengan Playwright:

- **Page Audit:** `26/26` PASS
- **Broken Internal Links:** `0`
- **Broken Images:** `0` (seluruh 32 gambar — logo, favicon, hero bg, dan semua foto Pexels — tersimpan lokal di `assets/images/`)
- **JS Page Errors:** `0`
- **Console Errors:** `0`
- **Failed Network Requests:** `0`
- **Sisa Referensi Canva (`#page-*`, `data-canva-text`, SDK):** `0`
- **Interactive E2E Tests:**
  - ✅ Home Services Pager (Page 1 → Page 2, kartu 04 tampil)
  - ✅ Quick Estimate Submit + WhatsApp link (`Bandung`, `2500 kg`)
  - ✅ FAQ Accordion Toggle
  - ✅ EN → ID Toggle & persistensi lintas halaman (`localStorage`)
  - ✅ ID → EN Toggle Restore
  - ✅ Hamburger Drawer Open & Escape Close
  - ✅ News Search Filter (`10` artikel → filter `"gold"` → `1` artikel)
  - ✅ Mobile `390×844` tanpa horizontal overflow

---

## 4. Struktur File (`html/`)

- `index.html` — Beranda
- `about.html` — Tentang PIM
- `services.html` — Daftar Semua Layanan
- `dump-truck-rental.html`, `box-rental.html`, `refrigerated-rental.html`, `relocation-service.html`, `warehouse-service.html`, `lubricant-sales-agent.html`, `cargo.html`, `project-cargo.html`, `special-handling-cargo.html` — 9 halaman detail layanan
- `b2b-cargo.html` — B2B Cargo
- `news.html` — Berita & Panduan (filter kategori + pencarian)
- `article-*.html` — 10 halaman artikel
- `contact.html` — Kontak
- `terms.html` — Syarat & Ketentuan
- `assets/css/style.css` — Stylesheet utama (gabungan bersih seluruh halaman)
- `assets/css/news.css` — Override tipografi halaman berita & artikel
- `assets/js/app.js` — Drawer menu, services pager, stats count-up, back-to-top, WhatsApp helper
- `assets/js/lang.js` — Kamus gabungan 751 entri EN ↔ ID (sudah diperbaiki bug `insertBefore`)
- `assets/images/` — 32 aset gambar lokal (offline-ready)
