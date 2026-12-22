# PIM Cargo Website — PT Permata Indika Mandiri

Website resmi **PT Permata Indika Mandiri (PIM Cargo)** — perusahaan kargo darat & logistik terpercaya di seluruh Indonesia. Dibangun menggunakan **Next.js 16 (App Router, TypeScript)** dengan **26 halaman statis (SSG)**, dukungan dwibahasa **EN ↔ ID**, serta integrasi form pemesanan langsung ke WhatsApp.

> Design by [JauharianDev](https://jauhariandev.my.id)

---

## Preview Tampilan

| Hero, Quick Estimate & About | Services, Why Choose PIM & How It Works | Tracking & Testimonials |
| :---: | :---: | :---: |
| ![Hero, Quick Estimate, Client Strip, About & Stats](images/Screenshot_20261221-212658.jpg) | ![Services Pager, Why Choose PIM & How It Works](images/Screenshot_20261221-212706.jpg) | ![How It Works, Tracking & Testimonials](images/Screenshot_20261221-212714.jpg) |

| FAQ, Quote Form & Guides | Guides, News & Footer | Navigation Drawer | About Page (`/about`) |
| :---: | :---: | :---: | :---: |
| ![FAQ, Quote Form & Guides/News](images/Screenshot_20261221-212719.jpg) | ![Quote Form, Guides/News & Footer](images/Screenshot_20261221-212729.jpg) | ![Navigation Drawer Menu](images/Screenshot_20261221-212737.jpg) | ![About Page](images/Screenshot_20261221-212749.jpg) |

---

## Fitur Utama

- **26 Halaman Statis (SSG)** — cepat, SEO-friendly, dan siap deploy ke Vercel tanpa konfigurasi tambahan.
- **Dwibahasa EN ↔ ID** — toggle bahasa di header dengan persistensi `localStorage` lintas halaman (`751` entri kamus di `src/data/lang-dict.ts`).
- **Form Terintegrasi WhatsApp** — Quick Estimate di Hero, Quote Form di Home, B2B Cargo Enrollment, dan Contact Form mengarah langsung ke WhatsApp (`0811-1192-7989`).
- **Services Pager & Stats Counter** — grid layanan berhalaman responsif (3 desktop / 6 tablet / 2 mobile) dan animasi angka count-up.
- **Katalog Berita & Panduan** — filter kategori berbasis chips dan pencarian artikel secara real-time di `/news`.
- **Navigasi Drawer & Responsif** — menu drawer slide-in dengan tombol `Escape` dan layout responsif desktop, tablet, serta mobile.
- **Redirect URL Legacy** — seluruh URL lama `/*.html` diarahkan permanen (`308`) ke clean URL di `next.config.ts`.

---

## Struktur Proyek

```text
pim-cargo/
├── next.config.ts              # Konfigurasi Next.js & redirect /*.html -> /*
├── package.json
├── tsconfig.json
├── public/
│   └── images/                 # 32 aset gambar lokal
├── images/                     # Screenshot preview untuk README.md
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout (Inter, Poppins, Header, Footer, Drawer, LangProvider)
│   │   ├── globals.css         # Stylesheet utama
│   │   ├── icon.jpg            # Favicon
│   │   ├── page.tsx            # / (Beranda)
│   │   ├── about/              # /about
│   │   ├── services/           # /services
│   │   ├── b2b-cargo/          # /b2b-cargo
│   │   ├── contact/            # /contact
│   │   ├── terms/              # /terms
│   │   ├── (news)/             # Route group dengan news.css terisolasi
│   │   │   ├── layout.tsx
│   │   │   ├── news.css
│   │   │   ├── news/           # /news
│   │   │   └── article-*/      # 10 halaman artikel panduan
│   │   └── <9 layanan>/        # /dump-truck-rental, /box-rental, dst.
│   ├── components/             # Header, Footer, NavDrawer, LangProvider, Forms, NewsCatalog, dll.
│   ├── data/
│   │   ├── site.ts             # Data brand, kontak, daftar 9 layanan, dan link perusahaan
│   │   └── lang-dict.ts        # Kamus dwibahasa EN -> ID (751 entri)
│   └── lib/
│       └── whatsapp.ts         # Helper waSend() untuk membuka tautan WhatsApp
└── html/                       # Arsip versi HTML statis asli (tetap utuh sebagai referensi)
```

---

## Daftar Halaman

| Kategori | Route |
|---|---|
| Utama | `/`, `/about`, `/services`, `/b2b-cargo`, `/contact`, `/terms` |
| Layanan (9) | `/dump-truck-rental`, `/box-rental`, `/refrigerated-rental`, `/relocation-service`, `/warehouse-service`, `/lubricant-sales-agent`, `/cargo`, `/project-cargo`, `/special-handling-cargo` |
| Berita & Artikel (11) | `/news`, `/article-box-rental`, `/article-cargo-tracking`, `/article-cdd-vs-cdl`, `/article-fcl-vs-lcl`, `/article-lubricant`, `/article-office-relocation`, `/article-project-cargo`, `/article-refrigerated-rental`, `/article-special-handling`, `/article-warehouse-storage` |

---

## Menjalankan Secara Lokal

### Prasyarat
- Node.js 18+ (disarankan Node.js 20+)
- npm

### Instalasi & Development

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Type Check & Production Build

```bash
# Cek TypeScript
npm run typecheck

# Build produksi
npm run build

# Jalankan hasil build produksi
npm run start
```

---

## Deploy ke Vercel

1. Push repository ini ke GitHub/GitLab/Bitbucket.
2. Buka [Vercel](https://vercel.com) → **Add New Project** → pilih repository `pim-cargo-website`.
3. Biarkan pengaturan default:
   - **Framework Preset:** Next.js
   - **Root Directory:** `.`
   - **Build Command:** `next build`
   - **Environment Variables:** tidak diperlukan
4. Klik **Deploy**.

---

## Kredit

- © 2026 **PT Permata Indika Mandiri**
- Design by **[JauharianDev](https://jauhariandev.my.id)**
