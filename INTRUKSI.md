Project: Jisoi Official Store — Mobile-First Pouch Custom Logo Landing Page
Stack: Astro 5 + TypeScript + Tailwind CSS v4 + CSS Native Animation + Cloudflare Pages
Agent: Cursor / Windsurf / Copilot

## 1. PROJECT BRIEF

Bangun landing page mobile-first untuk bisnis pouch custom logo:

Brand:
- Nama bisnis: Jisoi Official Store
- Nama perusahaan: PT. Redone Berkah Mandiri Utama
- Website: www.jisoi.net
- Email: info@jisoi.net
- WhatsApp: 6285156196907
- Alamat: Jl. Raya Cileungsi-Jonggol Km. 10, Cipeucang, Cileungsi, Bogor, Jawa Barat 16820

Produk:
- Pouch custom logo
- Material: dinir 300 / D300
- Ukuran: 22 x 12,5 x 6,5 cm
- Ruang utama
- Kantong depan dengan resleting
- Ready warna hitam
- Warna lain PO minimal 30 pcs
- Free desain mockup
- Desain full color
- Harga kompetitif
- Garansi retur
- Proses cepat
- Kapasitas produksi 30.000 pcs / bulan
- Tanpa minimal order

Harga:
- Order di bawah 10 pcs: Rp25.000 / pcs
- Order minimal 10 pcs: Rp20.000 / pcs

Tujuan utama landing page:
- Mendorong pengunjung mobile untuk klik WhatsApp.
- Mendorong request free mockup.
- Membuat calon pembeli cepat paham harga, spesifikasi, dan cara order.

Target utama:
- Brand / UMKM yang butuh pouch custom untuk packaging atau merchandise.
- Event organizer yang butuh souvenir custom.
- Kantor / instansi yang butuh pouch promosi.
- Komunitas / sekolah / kampus.
- Reseller atau buyer grosir.

Core value proposition:
“Pouch custom logo tanpa minimal order, free desain mockup, desain full color, dan harga mulai Rp20.000/pcs untuk order minimal 10 pcs.”

Mobile-first priority:
Landing page HARUS dirancang dari layar mobile 375px terlebih dahulu. Pengguna dominan mobile, jadi semua keputusan layout, CTA, ukuran tombol, spacing, gambar, dan performa harus memprioritaskan pengalaman mobile. Desktop hanya perlu menjadi versi yang diperluas, bukan desain utama.

Primary CTA:
“Request Free Mockup”

Secondary CTA:
“Cek Estimasi Harga”

WhatsApp prefilled message default:
“Halo Jisoi, saya ingin request free mockup pouch custom logo. Mohon info detail pemesanan.”

## 2. TECH STACK & SETUP

Gunakan stack berikut:

- Framework: Astro 5
- Language: TypeScript
- Styling: Tailwind CSS v4
- Animation: CSS native animation only
- Deployment target: Cloudflare Pages
- Package manager: pnpm
- Analytics optional: Plausible / Umami / Google Analytics, siapkan placeholder tanpa mengaktifkan tracking palsu

Alasan stack:
- Landing page ini content-driven dan butuh SEO.
- Astro menghasilkan halaman sangat ringan karena zero-JS by default.
- Kalkulator harga bisa dibuat sebagai island component kecil, tidak perlu seluruh halaman menjadi SPA.
- CSS native animation cukup untuk micro-interaction ringan.
- Cloudflare Pages cocok untuk hosting cepat, murah, dan performa global.

Jangan gunakan:
- Next.js kecuali benar-benar perlu SSR app logic.
- Supabase karena tidak ada kebutuhan database/auth.
- Full React SPA karena SEO dan performa mobile lebih penting.
- Heavy animation library.
- Client-side JavaScript berlebihan.

Setup commands:

```bash
pnpm create astro@latest jisoi-landing-page
cd jisoi-landing-page
pnpm install
pnpm astro add tailwind
pnpm run dev
````

Pastikan:

* TypeScript aktif.
* Tailwind CSS v4 digunakan dengan konfigurasi yang sesuai Astro.
* Tidak mencampur instruksi Tailwind v3 dan v4.
* Semua dependency dipakai seperlunya.

## 3. FOLDER STRUCTURE

Gunakan struktur berikut:

```text
src/
  assets/
    images/
      pouch-hero.webp
      pouch-detail.webp
      pouch-mockup.webp
      og-image.webp
  components/
    layout/
      Header.astro
      Footer.astro
      MobileStickyCTA.astro
    sections/
      Hero.astro
      TrustBar.astro
      ProblemSection.astro
      ProductSpecs.astro
      PricingCalculator.astro
      WhyChooseJisoi.astro
      HowToOrder.astro
      UseCases.astro
      FAQ.astro
      FinalCTA.astro
    ui/
      Button.astro
      Container.astro
      Section.astro
      Badge.astro
      PriceCard.astro
      SpecItem.astro
      FAQItem.astro
  data/
    faq.ts
    product.ts
  pages/
    index.astro
  styles/
    global.css
public/
  favicon.svg
  robots.txt
  sitemap.xml
```

Rules:

* Komponen section harus kecil, jelas, dan reusable.
* Komponen UI primitif seperti Button, Container, Section dibuat sebelum coding section.
* Jangan langsung membuat semua markup di `index.astro`.
* Data FAQ dan produk dipisah agar mudah diedit.
* Semua gambar harus menggunakan WebP / AVIF dan memiliki alt text deskriptif.

## 4. DESIGN SYSTEM

### 4.1 Color Tokens

Definisikan token warna di Tailwind / CSS variables.

```css
:root {
  --color-background: #F8F6F1;
  --color-surface: #FFFFFF;
  --color-surface-muted: #EFEAE1;

  --color-text-primary: #171717;
  --color-text-secondary: #5F5F5F;
  --color-text-inverse: #FFFFFF;

  --color-primary: #123047;
  --color-primary-muted: #DCE6EC;

  --color-secondary: #5B6770;

  --color-cta: #18A558;
  --color-cta-hover: #128548;
  --color-cta-soft: #E7F7EE;

  --color-accent: #F59E0B;
  --color-accent-soft: #FFF4D8;

  --color-border: #E5E1DA;
  --color-danger: #DC2626;
  --color-success: #16A34A;
}
```

Color usage ratio:

* 70% warm neutral background
* 20% navy / slate for trust and structure
* 10% WhatsApp green CTA + amber price accent

Rules:

* CTA utama harus selalu hijau WhatsApp `#18A558`.
* Jangan gunakan green CTA untuk dekorasi berlebihan agar tombol tetap dominan.
* Navy digunakan untuk headline, section emphasis, dan trust block.
* Amber hanya untuk highlight harga / promo / “mulai Rp20.000”.
* Pastikan contrast teks minimal WCAG AA.

### 4.2 Typography

Gunakan:

* Display font: Plus Jakarta Sans
* Body font: DM Sans

Font loading:

* Gunakan `font-display: swap`.
* Preconnect ke Google Fonts jika memakai Google Fonts.
* Hindari layout shift akibat font.

Typography scale mobile-first:

```text
Display / Hero headline:
- Mobile: 36px / line-height 1.05 / weight 800
- Tablet: 48px
- Desktop: 64px max

Section title:
- Mobile: 28px / line-height 1.12 / weight 750
- Desktop: 42px max

Body:
- Mobile: 16px / line-height 1.65
- Desktop: 18px max for large paragraph

Small text:
- 14px / line-height 1.45

Badge:
- 12–13px / uppercase optional / weight 700
```

Rules:

* Jangan gunakan Inter, Roboto, atau Arial sebagai display utama.
* Pastikan headline mobile tidak lebih dari 5 baris di 375px.
* Body text harus mudah dibaca di mobile.
* Jangan pakai paragraf panjang; pecah menjadi blok pendek.

### 4.3 Spacing

Gunakan spacing mobile-first:

```text
Page horizontal padding:
- Mobile: 20px
- Tablet: 32px
- Desktop: 48px

Section vertical padding:
- Mobile: 56px
- Tablet: 72px
- Desktop: 96px

Card padding:
- Mobile: 20px
- Desktop: 28px

Gap antar elemen:
- Small: 8px
- Medium: 16px
- Large: 24px
- Section internal: 32px
```

Rules:

* Mobile tidak boleh terasa penuh.
* Setiap section harus punya satu tujuan komunikasi.
* CTA harus terlihat tanpa harus mencari.
* Touch target minimal 44px.

### 4.4 Radius, Border, Shadow

```text
radius-sm: 8px
radius-md: 14px
radius-lg: 22px
radius-xl: 28px
radius-pill: 999px

border: 1px solid #E5E1DA

shadow-soft:
0 12px 40px rgba(18, 48, 71, 0.08)

shadow-cta:
0 10px 24px rgba(24, 165, 88, 0.24)
```

Rules:

* Gunakan border dan background contrast lebih sering daripada shadow besar.
* Shadow hanya untuk CTA, pricing card, dan hero visual.
* Hindari efek glassmorphism.

### 4.5 Component Variants

Button:

* `primary`: green CTA, white text, large tap target
* `secondary`: white/transparent, navy border, navy text
* `ghost`: text-only untuk nav
* `whatsapp`: green with WhatsApp label

Button sizing:

* Mobile primary CTA: min-height 52px, full width in hero
* Desktop: width auto
* Border radius: pill
* Font weight: 800

Container:

* Max width: 1120px
* Mobile padding: 20px
* Desktop padding: 48px

Section:

* Always include eyebrow optional, title, supporting text, and content grid.
* Section IDs:

  * `harga`
  * `spesifikasi`
  * `cara-order`
  * `faq`
  * `kontak`

Card:

* Background white
* Border `#E5E1DA`
* Radius 22px
* Padding 20–28px
* No generic 3-column-only layout. Use varied layouts: stacked, split, horizontal scroll chips, feature rows, visual callouts.

## 5. SECTION SPECIFICATIONS

### 5.1 Header

Mobile:

* Sticky top header.
* Height around 64px.
* Left: “Jisoi Official Store”
* Right: compact WhatsApp button “Chat”
* Optional hamburger if adding nav links.
* Background: warm white with subtle border-bottom.
* Add backdrop blur only if light and performance-safe.

Desktop:

* Brand left.
* Nav links center/right:

  * Produk
  * Harga
  * Cara Order
  * FAQ
* CTA right: “Request Mockup”

Acceptance:

* Header usable at 375px.
* Button tap target ≥ 44px.
* No horizontal overflow.

### 5.2 Hero Section

Goal:
Immediately communicate offer within 5 seconds on mobile.

Mobile layout:

* Single column.
* Eyebrow badge at top:
  “Pouch Custom Logo • Tanpa Minimal Order”
* Headline:
  “Pouch Custom Logo Tanpa Minimal Order”
* Subheadline:
  “Buat pouch promosi, event, komunitas, atau merchandise brand dengan free desain mockup, desain full color, dan harga mulai Rp20.000/pcs.”
* CTA stack:

  * Primary full width: “Request Free Mockup”
  * Secondary full width or text link: “Cek Estimasi Harga”
* Price highlight chip:
  “Mulai Rp20.000/pcs untuk order ≥10 pcs”
* Visual below text:
  Product mockup pouch, not stock photo.

Desktop layout:

* Split 58/42.
* Left: copy + CTA.
* Right: hero product visual card with specification callouts.

Hero visual:

* Use pouch image/mockup on clean background.
* Add small callouts:

  * “Free Mockup”
  * “Full Color”
  * “Ready Hitam”
  * “30.000 pcs/bulan”

Image rules:

* Use WebP/AVIF.
* Reserve dimensions to prevent CLS.
* Hero image should not exceed mobile LCP budget.
* Preload hero image.

CTA WhatsApp URL:
Use:
`https://wa.me/6285156196907?text=Halo%20Jisoi%2C%20saya%20ingin%20request%20free%20mockup%20pouch%20custom%20logo.%20Mohon%20info%20detail%20pemesanan.`

### 5.3 Trust Bar

Goal:
Build confidence quickly below hero.

Mobile:

* Horizontal scroll chips or 2x2 grid.
* Items:

  * Tanpa Minimal Order
  * Free Desain Mockup
  * Garansi Retur
  * Produksi 30.000 pcs/bulan

Desktop:

* Four inline trust items.

Visual:

* Use compact icons or text badges.
* Avoid generic icon-only features.
* Each item must include a short benefit phrase.

Example:

* “Tanpa Minimal Order — bisa mulai dari 1 pcs”
* “Free Mockup — lihat desain sebelum produksi”
* “Garansi Retur — lebih aman saat order”
* “30.000 pcs/bulan — siap untuk kebutuhan besar”

### 5.4 Problem Section

Goal:
Validate buyer pain.

Layout:

* Warm muted background.
* Title:
  “Sulit cari vendor pouch custom yang bisa order kecil?”
* Copy:
  “Banyak vendor mensyaratkan minimal order tinggi, desain belum jelas sebelum produksi, dan harga baru diketahui setelah chat panjang. Jisoi membuat prosesnya lebih sederhana: harga jelas, mockup gratis, dan bisa order tanpa minimum.”
* Include 3 friction cards:

  1. Minimum order tinggi
  2. Desain belum terlihat sebelum produksi
  3. Harga dan proses tidak transparan

Mobile:

* Stacked cards.
* Each card max 2 lines title + 1 short explanation.

### 5.5 Product Specs Section

Goal:
Explain product clearly.

Title:
“Spesifikasi Pouch Custom Jisoi”

Use layout:

* Mobile: product image first, then specs list.
* Desktop: split 50/50.

Specs:

* Material: dinir 300 / D300
* Ukuran: 22 x 12,5 x 6,5 cm
* Kompartemen: ruang utama
* Kantong depan: dengan resleting
* Warna ready: hitam
* Warna lain: PO minimal 30 pcs
* Desain: full color custom logo

Add note:
“Cocok untuk souvenir, merchandise brand, pouch event, packaging produk, dan kebutuhan promosi.”

Do not overclaim waterproof, premium, atau durability jika tidak diberikan dalam brief.

### 5.6 Pricing + Calculator Section

Goal:
Make price transparent and convert to WhatsApp.

Section ID:
`harga`

Title:
“Harga Jelas, Bisa Mulai Tanpa Minimal Order”

Pricing cards:

1. Order di bawah 10 pcs

   * Rp25.000 / pcs
   * Cocok untuk sample, personal, atau order kecil
2. Order minimal 10 pcs

   * Rp20.000 / pcs
   * Cocok untuk event, komunitas, reseller, atau kebutuhan promosi

Calculator behavior:

* Input type number.
* Label: “Masukkan jumlah pouch”
* Minimum accepted input: 1
* If quantity < 10:

  * pricePerItem = 25000
* If quantity >= 10:

  * pricePerItem = 20000
* total = quantity * pricePerItem
* Show:

  * Jumlah: [x] pcs
  * Harga per pcs: Rp[x]
  * Estimasi total: Rp[x]
* Show note:
  “Estimasi belum termasuk ongkir dan detail custom. Chat WhatsApp untuk konfirmasi final.”

CTA after calculator:
“Chat WhatsApp dengan Jumlah Ini”

Generated WhatsApp message:
“Halo Jisoi, saya ingin request free mockup pouch custom logo. Estimasi jumlah order: [quantity] pcs. Mohon info detail pemesanan.”

Implementation:

* Use small Astro island or vanilla JS.
* Keep JS minimal.
* Calculator must work on mobile.
* Use accessible label, error state, and clear output area.
* If empty or invalid input, show helper text:
  “Masukkan jumlah minimal 1 pcs.”

### 5.7 Why Choose Jisoi

Goal:
Convert features into buying reasons.

Title:
“Kenapa Order Pouch Custom di Jisoi?”

Use varied layout:

* Mobile: stacked benefit rows.
* Desktop: alternating feature rows or 2-column layout.
* Do not make generic 3-column icon cards as the only layout.

Benefits:

1. Free desain mockup

   * “Lihat gambaran desain sebelum lanjut produksi.”
2. Tanpa minimal order

   * “Bisa mulai dari order kecil tanpa harus ambil puluhan pcs.”
3. Desain full color

   * “Logo dan visual brand bisa tampil lebih hidup.”
4. Harga kompetitif

   * “Mulai Rp20.000/pcs untuk order minimal 10 pcs.”
5. Garansi retur

   * “Order lebih tenang jika ada kendala produk.”
6. Proses cepat

   * “Alur order dibuat praktis lewat WhatsApp.”
7. Kapasitas produksi 30.000 pcs/bulan

   * “Siap mendukung kebutuhan promosi dan repeat order skala besar.”

### 5.8 How To Order

Goal:
Reduce friction.

Title:
“Cara Order Mudah Lewat WhatsApp”

Steps:

1. Chat WhatsApp

   * “Klik tombol Request Free Mockup.”
2. Kirim logo / brief

   * “Sampaikan kebutuhan jumlah, warna, dan deadline.”
3. Terima mockup

   * “Tim Jisoi bantu siapkan preview desain.”
4. Konfirmasi produksi

   * “Setelah desain dan detail cocok, pesanan diproses.”
5. Pesanan dikirim

   * “Produk dikirim sesuai kesepakatan.”

Mobile:

* Vertical timeline.
* CTA button after step 3 or 5.

### 5.9 Use Cases Section

Goal:
Help different audiences see relevance.

Title:
“Cocok untuk Banyak Kebutuhan Promosi”

Use cases:

* Merchandise brand
* Souvenir event
* Pouch komunitas
* Pouch kantor / instansi
* Packaging produk UMKM
* Reseller custom pouch

Mobile:

* Use horizontal scroll cards or compact stacked cards.
* Each card has practical example, not generic copy.

Example:
“Event & komunitas — buat pouch seragam dengan logo acara, komunitas, atau sponsor.”

### 5.10 FAQ Section

Goal:
Handle objections before WhatsApp.

FAQ items:

1. Apakah bisa order 1 pcs?

   * “Bisa. Jisoi menerima order tanpa minimal order. Untuk order di bawah 10 pcs, harga Rp25.000/pcs.”
2. Kalau order 10 pcs harganya berapa?

   * “Untuk order minimal 10 pcs, harga Rp20.000/pcs.”
3. Apakah mockup desain gratis?

   * “Ya, Jisoi menyediakan free desain mockup agar Anda bisa melihat gambaran desain sebelum produksi.”
4. Warna apa yang ready?

   * “Warna ready adalah hitam. Untuk warna lain, PO minimal 30 pcs.”
5. Apakah bisa desain full color?

   * “Bisa. Pouch dapat dibuat dengan desain full color sesuai kebutuhan logo atau brand.”
6. Apakah ada garansi?

   * “Ada garansi retur sesuai ketentuan jika ada kendala pada produk.”
7. Bagaimana cara order?

   * “Klik tombol WhatsApp, kirim kebutuhan jumlah dan logo, lalu tim Jisoi akan membantu proses mockup dan detail order.”

Implementation:

* Use accessible accordion.
* Keyboard navigable.
* `aria-expanded` and `aria-controls` if using JS.
* If no JS, use `<details><summary>` with proper styling.

### 5.11 Final CTA

Goal:
Close conversion.

Layout:

* Strong navy section.
* White text.
* Green CTA.
* Highlight:
  “Mulai dari 1 pcs. Free mockup sebelum produksi.”

Headline:
“Siap Buat Pouch Custom Logo untuk Brand atau Event Anda?”

Subheadline:
“Chat Jisoi sekarang untuk request free mockup dan estimasi harga sesuai jumlah order.”

CTA:
“Request Free Mockup via WhatsApp”

Secondary reassurance:
“Tanpa minimal order • Harga mulai Rp20.000/pcs • Garansi retur”

### 5.12 Footer

Content:

* Jisoi Official Store
* PT. Redone Berkah Mandiri Utama
* Alamat:
  Jl. Raya Cileungsi-Jonggol Km. 10, Cipeucang, Cileungsi, Bogor, Jawa Barat 16820
* Website: [www.jisoi.net](http://www.jisoi.net)
* Email: [info@jisoi.net](mailto:info@jisoi.net)
* WhatsApp: 6285156196907

Footer layout:

* Mobile: stacked.
* Desktop: 2–3 columns.
* Include legal/company identity.
* Include CTA small “Chat WhatsApp”.

### 5.13 Mobile Sticky CTA

Requirement:

* On mobile only, show sticky bottom CTA bar.
* Must not cover content permanently; add bottom padding to page.
* Contains:

  * Small text: “Free mockup pouch custom”
  * Button: “Chat WhatsApp”
* Height: 72–84px.
* Safe area support:
  `padding-bottom: env(safe-area-inset-bottom);`
* Hide or reduce after footer if needed.

## 6. COPYWRITING GUIDE

Use Indonesian language.

Voice:

* Clear
* Trustworthy
* Practical
* Direct
* Supplier/manufacturer-friendly
* Not too playful
* Not luxury exaggeration

Core message:
“Jisoi membantu bisnis, event, komunitas, dan reseller membuat pouch custom logo dengan proses mudah, free mockup, tanpa minimal order, dan harga jelas.”

Copy framework:
Use PAS + AIDA:

* Problem: sulit cari pouch custom yang bisa order kecil
* Agitation: vendor sering minimum tinggi, harga tidak jelas, desain belum terlihat
* Solution: Jisoi punya pouch custom logo tanpa minimum order, free mockup, full color
* Interest: spesifikasi produk dan harga transparan
* Desire: garansi retur, proses cepat, kapasitas besar
* Action: chat WhatsApp

Headline bank:

* “Pouch Custom Logo Tanpa Minimal Order”
* “Buat Pouch Promosi dengan Free Desain Mockup”
* “Pouch Custom Full Color Mulai Rp20.000/pcs”
* “Order Kecil Bisa, Produksi Besar Siap”
* “Pouch Custom untuk Brand, Event, Komunitas, dan Reseller”

CTA bank:

* “Request Free Mockup”
* “Chat WhatsApp Sekarang”
* “Cek Estimasi Harga”
* “Konsultasi Jumlah Order”
* “Minta Preview Desain”

Avoid:

* “Get Started”
* “Learn More”
* “Solusi terbaik nomor satu”
* Klaim kualitas yang tidak bisa dibuktikan
* Bahasa terlalu panjang dan bertele-tele

## 7. DEVELOPMENT PHASES

### FASE 1 — FONDASI [HARD GATE: selesaikan sebelum fase lain]

Tasks:

* Setup Astro 5 + TypeScript.
* Setup Tailwind CSS v4.
* Buat global CSS tokens.
* Import font Plus Jakarta Sans dan DM Sans.
* Buat komponen primitif:

  * Button
  * Container
  * Section
  * Badge
  * PriceCard
  * SpecItem
  * FAQItem
* Buat helper WhatsApp URL generator.
* Pastikan semua primitive responsive.

Hard gate:

* Semua token warna, spacing, radius, typography terdefinisi.
* Komponen primitif render benar.
* Tidak ada placeholder styling acak.
* Tidak ada coding section sebelum fondasi selesai.

### FASE 2 — STRUKTUR & NAVIGASI

Tasks:

* Buat `index.astro`.
* Buat Header sticky.
* Buat Footer.
* Buat MobileStickyCTA.
* Tambahkan anchor scroll:

  * `#harga`
  * `#spesifikasi`
  * `#cara-order`
  * `#faq`
  * `#kontak`
* Tambahkan metadata:

  * title
  * description
  * canonical
  * OG tags
  * og:image
  * favicon
  * robots
  * sitemap

Recommended SEO title:
“Jisoi Official Store | Pouch Custom Logo Tanpa Minimal Order”

Recommended meta description:
“Buat pouch custom logo dengan free desain mockup, desain full color, tanpa minimal order, dan harga mulai Rp20.000/pcs untuk order minimal 10 pcs. Chat Jisoi via WhatsApp.”

Hard gate:

* Navigasi berfungsi di semua device.
* Header tidak menyebabkan horizontal overflow.
* Mobile sticky CTA tidak menutup konten penting.
* Meta lengkap.

### FASE 3 — ABOVE THE FOLD [PRIORITAS TERTINGGI]

Tasks:

* Build Hero section.
* Add strong mobile headline.
* Add CTA WhatsApp.
* Add price highlight.
* Add product visual.
* Add trust badges near hero.
* Optimize image LCP:

  * WebP/AVIF
  * explicit width/height
  * preload hero image
  * avoid oversized assets

Hard gate:

* Value proposition jelas tanpa scroll pada mobile.
* CTA terlihat langsung di 375px.
* LCP target < 2.5s.
* Tidak ada layout shift pada hero.

### FASE 4 — SECTION KONTEN [IKUTI URUTAN FUNNEL]

Build sections in this order:

1. TrustBar
2. ProblemSection
3. ProductSpecs
4. PricingCalculator
5. WhyChooseJisoi
6. HowToOrder
7. UseCases
8. FAQ
9. FinalCTA

Rules:

* Tiap section menjawab satu keberatan spesifik.
* Jangan membuat semua section berupa grid card 3 kolom.
* Gunakan variasi layout:

  * stacked mobile
  * split desktop
  * timeline
  * price card
  * spec list
  * accordion
  * sticky CTA

Hard gate:

* Flow logis: problem → solution → proof → price → process → action.
* Semua section readable di 375px.
* Tidak ada teks terlalu panjang di mobile.

### FASE 5 — CTA & KONVERSI

Tasks:

* Implement WhatsApp CTA generator.
* Implement pricing calculator.
* CTA WhatsApp harus membawa prefilled message.
* Calculator CTA harus memasukkan jumlah pcs ke pesan WhatsApp.
* Tambahkan state:

  * empty input
  * invalid input
  * valid result
* Tambahkan `aria-live="polite"` pada output estimasi jika memakai JS.

WhatsApp calculator message:
“Halo Jisoi, saya ingin request free mockup pouch custom logo. Estimasi jumlah order: [quantity] pcs. Mohon info detail pemesanan.”

Hard gate:

* Semua tombol WhatsApp membuka URL benar.
* Calculator akurat:

  * 1–9 pcs = Rp25.000/pcs
  * 10+ pcs = Rp20.000/pcs
* Semua states ter-handle.
* CTA dominan dan konsisten.

### FASE 6 — ANIMASI & POLISH

Motion principles:

* Gunakan motion hanya untuk memperjelas interaksi.
* Tidak memakai animasi fade-in generik tanpa tujuan.
* Prefer:

  * button press feedback
  * subtle card lift on hover desktop
  * accordion open/close
  * trust chip micro-transition
  * sticky CTA entrance
* Respect `prefers-reduced-motion`.

CSS example behavior:

* duration: 180–260ms
* easing: `cubic-bezier(0.22, 1, 0.36, 1)`

Hard gate:

* Tidak ada elemen loncat.
* Semua hover/focus responsif.
* Animasi tidak mengganggu readability.
* Reduced motion supported.

### FASE 7 — RESPONSIF & AKSESIBILITAS

Breakpoints to test:

* 375px
* 414px
* 768px
* 1024px
* 1440px

Accessibility requirements:

* Semantic HTML.
* One H1 only.
* Heading hierarchy valid.
* Alt text descriptive.
* Buttons and links have accessible names.
* Focus ring visible.
* Keyboard navigation works.
* Touch targets ≥ 44px.
* Color contrast ≥ 4.5:1 for body text.
* FAQ accordion accessible.
* Calculator input has label and helper/error text.
* Sticky CTA does not trap focus or cover important content.

Hard gate:

* Lighthouse Accessibility ≥ 90.
* No horizontal overflow on mobile.
* Text readable at 375px.
* All CTA reachable by keyboard.

### FASE 8 — PERFORMA & DEPLOY

Performance targets:

* Lighthouse Performance ≥ 90
* Lighthouse SEO = 100
* LCP ≤ 2.5s
* INP ≤ 200ms
* CLS ≤ 0.1

Optimization tasks:

* Use optimized WebP/AVIF images.
* Lazy load below-the-fold images.
* Preload hero image.
* Minimize JS.
* Inline critical CSS if needed.
* Avoid heavy third-party scripts.
* Use font-display swap.
* Test slow 3G / throttled mobile.

Deploy:

* Build with:

  ```bash
  pnpm build
  ```
* Preview:

  ```bash
  pnpm preview
  ```
* Deploy to Cloudflare Pages.
* Set proper cache headers for assets.
* Validate live URL.

Hard gate:

* Build passes.
* No console errors.
* Core Web Vitals green.
* Page live.
* WhatsApp links work in production.

## 8. QUALITY CHECKLIST

Before final delivery, verify:

* [ ] Landing page designed mobile-first from 375px.
* [ ] Value proposition clear within 5 seconds.
* [ ] Hero CTA visible without scroll on mobile.
* [ ] One dominant CTA: “Request Free Mockup”.
* [ ] WhatsApp CTA repeated in hero, pricing, final CTA, and sticky mobile bar.
* [ ] Social/trust proof appears near hero.
* [ ] Pricing is clear:

  * [ ] <10 pcs = Rp25.000/pcs
  * [ ] ≥10 pcs = Rp20.000/pcs
* [ ] Calculator works correctly.
* [ ] WhatsApp prefilled message works correctly.
* [ ] Product specs complete.
* [ ] FAQ answers buyer objections.
* [ ] Footer includes company, address, website, email, and WhatsApp.
* [ ] Images are WebP/AVIF.
* [ ] Hero image has explicit dimensions.
* [ ] Below-the-fold images lazy loaded.
* [ ] No stock photo of smiling people with laptop.
* [ ] No purple gradient dominant.
* [ ] No Inter/Roboto/Arial as display font.
* [ ] No generic blue “Get Started” / “Learn More” CTA.
* [ ] No generic icon-title-one-sentence feature section.
* [ ] No overuse of symmetrical 3-column cards.
* [ ] No purposeless fade-in animation.
* [ ] No horizontal overflow on mobile.
* [ ] Touch targets ≥ 44px.
* [ ] Contrast ≥ 4.5:1.
* [ ] Focus states visible.
* [ ] Lighthouse Performance ≥ 90.
* [ ] Lighthouse Accessibility ≥ 90.
* [ ] Lighthouse SEO = 100.
* [ ] OG tags complete.
* [ ] Favicon exists.
* [ ] No placeholder text.
* [ ] No broken links.
* [ ] Build passes without warnings that affect production.

## 9. ANTI-PATTERN TO AVOID

Avoid these explicitly:

* Do not use Inter, Roboto, or Arial as the main display font.
* Do not use dominant purple gradient.
* Do not rely on generic 3-column card layout for every section.
* Do not use stock photos of people smiling at laptops.
* Do not use blue CTA labels like “Get Started” or “Learn More”.
* Do not create feature sections with only icon + title + one vague sentence.
* Do not use animation just because it looks modern.
* Do not skip design tokens and primitive components.
* Do not jump directly into building sections before completing FASE 1.
* Do not over-engineer with backend, auth, database, or full SPA state management.
* Do not make desktop the primary design and then shrink it to mobile.
* Do not hide pricing behind WhatsApp; pricing must be visible on page.
* Do not make CTA compete with too many decorative colors.

## 10. FINAL ACCEPTANCE CRITERIA

The landing page is considered complete only when:

1. Mobile experience at 375px is excellent.
2. User can understand the offer, price, and next action in under 5 seconds.
3. WhatsApp CTA works from all key sections.
4. Pricing calculator works and sends quantity to WhatsApp.
5. Page feels trustworthy, clean, and supplier-ready.
6. Performance remains high with minimal JavaScript.
7. Accessibility and SEO are validated.
8. No placeholder content remains.
9. The implementation follows the phase gates above.