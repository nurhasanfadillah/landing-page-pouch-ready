# MEMORY.md — Memori Proyek

> Dibaca agent di setiap awal sesi. Perbarui setiap ada perubahan signifikan.

---

## Konteks Proyek

- **Nama:** Jisoi Official Store — Landing Page
- **Tujuan:** Landing page mobile-first untuk bisnis pouch custom logo. Mendorong pengunjung mobile untuk klik WhatsApp dan request free mockup.
- **Tech Stack:** Astro 5 + TypeScript + Tailwind CSS v4 + CSS Native Animation + Cloudflare Pages
- **Package Manager:** pnpm 10.33.2
- **Font:** Plus Jakarta Sans (display) + DM Sans (body)
- **Environment:** Dev (localhost) → Production (Cloudflare Pages)
- **Terakhir diperbarui:** 2026-04-29

---

## Arsitektur

```
src/
  assets/images/     → WebP/AVIF images (hero, detail, mockup, og-image)
  components/
    layout/          → Header, Footer, MobileStickyCTA
    sections/        → Hero, TrustBar, ProblemSection, ProductSpecs, PricingCalculator, WhyChooseJisoi, HowToOrder, UseCases, FAQ, FinalCTA
    ui/              → Button, Container, Section, Badge, PriceCard, SpecItem, FAQItem
  data/              → faq.ts, product.ts (data terpisah dari markup)
  pages/             → index.astro (single page)
  styles/            → global.css (Tailwind v4 + custom tokens)
  utils/             → whatsapp.ts (helper WhatsApp URL generator)
public/              → favicon.svg, robots.txt, sitemap.xml
```

---

## Keputusan Teknis Penting

| Tanggal | Keputusan | Alasan | Alternatif yang Ditolak |
|---------|-----------|--------|------------------------|
| 2026-04-29 | Setup manual Astro 5 (tanpa create astro) | Direktori proyek sudah ada file sistem agent, create astro menolak direktori tidak kosong | — |
| 2026-04-29 | Tailwind CSS v4 via @tailwindcss/vite plugin | Tailwind v4 menggunakan CSS-first config, tanpa tailwind.config.js | Tailwind v3 dengan PostCSS |
| 2026-04-29 | Google Fonts via <link> di head | Sederhana, font-display swap, preconnect | @import di CSS (blocking) |
| 2026-04-29 | FAQItem menggunakan <details> native HTML | Zero JS, accessible by default, keyboard navigable | JS-based accordion |

---

## Referensi Penting

| Nama | URL / Path | Keterangan |
|------|-----------|------------|
| INSTRUKSI.md | /INSTRUKSI.md | Spesifikasi lengkap landing page (8 fase development) |
| Design Tokens | src/styles/global.css | Semua token warna, spacing, radius, typography |
| Data Produk | src/data/product.ts | Konstanta produk, harga, company, WhatsApp |
| Data FAQ | src/data/faq.ts | Daftar FAQ untuk komponen accordion |
| WhatsApp Helper | src/utils/whatsapp.ts | Generator URL WhatsApp dengan prefilled message |

---

## Status Saat Ini

- **Fase:** Development — Fase 1-8 ✅ Selesai
- **Prioritas saat ini:** — Deploy ke Cloudflare Pages
- **Blocker aktif:** — Perlu upload gambar asli WebP/AVIF (hero, detail, mockup) ke folder `public/`
