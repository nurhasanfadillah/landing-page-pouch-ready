# LESSONS.md — Database Pelajaran Agent

> **Entry terbaru selalu di PALING ATAS.**
> Agent wajib baca ini di awal sesi. Agent wajib tambah entry setiap terjadi error, temuan, atau best practice baru.

---

## Cara Menambah Entry

```markdown
## [YYYY-MM-DD] — [Judul Singkat yang Deskriptif]

**Tipe:** `#error` | `#best-practice` | `#tool` | `#pattern` | `#security` | `#performance`
**Konteks:** Apa yang sedang dikerjakan saat ini terjadi.
**Kejadian:** Apa yang terjadi secara konkret.
**Akar Masalah:** Mengapa ini bisa terjadi (bukan hanya gejala).
**Solusi:** Langkah konkret yang menyelesaikan masalah.
**Pelajaran:** Aturan atau pola baru — ditulis sebagai kalimat yang bisa langsung diterapkan.
**Diterapkan di:** [file, modul, atau area kode yang relevan]
```

---

## Arsip Pelajaran

## 2026-04-29 — Import COMPANY dari file yang salah

**Tipe:** `#error`
**Konteks:** Membuat Footer.astro, mengimpor konstanta COMPANY.
**Kejadian:** Build gagal dengan error "COMPANY is not exported by src/utils/whatsapp.ts".
**Akar Masalah:** COMPANY didefinisikan di `src/data/product.ts` tapi diimpor dari `src/utils/whatsapp.ts`.
**Solusi:** Ubah import Footer.astro dari `@/utils/whatsapp` menjadi `@/data/product`.
**Pelajaran:** Selalu verifikasi lokasi ekspor sebelum impor. Jika data dan utility dipisah, pastikan impor dari file yang benar.
**Diterapkan di:** `src/components/layout/Footer.astro`

## 2026-04-29 — Logic pricing calculator terbalik

**Tipe:** `#error`
**Konteks:** Membuat pricing calculator di index.astro dengan client-side script.
**Kejadian:** Logic `qty >= 10 ? 25000 : qty >= 1 ? 20000 : 0` menghasilkan harga terbalik.
**Akar Masalah:** Conditional operator salah urut — qty >= 10 harusnya Rp20.000, bukan Rp25.000.
**Solusi:** Ubah menjadi `qty >= 10 ? 20000 : 25000`.
**Pelajaran:** Saat menulis logic harga dengan conditional, tulis dulu komentar atau pseudo-code: "< 10 = 25000, >= 10 = 20000" lalu konversi ke kode. Jangan tulis langsung.
**Diterapkan di:** `src/pages/index.astro` (script kalkulator)
