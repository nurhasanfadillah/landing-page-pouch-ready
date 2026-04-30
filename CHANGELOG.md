# CHANGELOG.md — Log Perubahan Otonom Agent

> Semua perubahan yang dilakukan agent secara otonom pada file sistem dicatat di sini.
> Ini adalah audit trail — bisa digunakan untuk rollback atau review.

---

## Format Entry

```markdown
## [YYYY-MM-DD HH:MM] — [Jenis: Update/Create/Delete/Refactor]

**File:** [nama file yang diubah]
**Alasan:** [mengapa perubahan ini perlu dilakukan]
**Perubahan:** [apa yang berubah dari sebelumnya]
**Dipicu oleh:** [error / temuan / instruksi pengguna / self-improvement]
```

---

## [Inisialisasi]

**File:** AGENTS.md, MEMORY.md, LESSONS.md, TOOLBOX.md, CHANGELOG.md
**Alasan:** Setup awal sistem file agent
**Perubahan:** Semua file dibuat dari template
**Dipicu oleh:** Setup proyek

## [2026-04-29 17:00] — Create

**File:** Seluruh proyek (Fase 1-8)
**Alasan:** Development landing page Jisoi Official Store dari awal
**Perubahan:**
- Setup Astro 5 + TypeScript + Tailwind CSS v4
- 7 komponen primitif UI (Button, Container, Section, Badge, PriceCard, SpecItem, FAQItem)
- 3 layout komponen (Header, Footer, MobileStickyCTA)
- 10 section konten (Hero, TrustBar, Problem, ProductSpecs, PricingCalculator, WhyChoose, HowToOrder, UseCases, FAQ, FinalCTA)
- Pricing calculator client-side dengan 3 states
- WhatsApp URL generator utility
- Data layer (product.ts, faq.ts)
- Global CSS tokens + animasi + prefers-reduced-motion
- Aksesibilitas: skip link, focus ring, semantic HTML, heading hierarchy
- Cloudflare Pages: _headers, _redirects
**Dipicu oleh:** Instruksi pengguna
