# TOOLBOX.md — Inventaris Tools Agent

> Agent wajib baca file ini sebelum memilih atau menginstal tools baru.
> Perbarui setiap kali menginstal, menemukan cara pakai baru, atau menemukan limitasi penting.

---

## Tools Aktif

| Tool | Versi | Tujuan | Install Command | Rating | Catatan |
|------|-------|--------|----------------|--------|---------|
| — | — | — | — | — | — |

---

## Panduan Instalasi per Environment

### Node.js / JavaScript
```bash
npm install <package>          # lokal ke proyek
npm install -g <package>       # global
npx <package>                  # jalankan tanpa install permanen
```

### Python
```bash
pip install <package>
uv add <package>               # jika pakai uv (lebih cepat)
```

### System (Linux/Mac)
```bash
apt-get install <package>      # Debian/Ubuntu
brew install <package>         # macOS
```

---

## Tools yang Pernah Dicoba tapi Tidak Dipakai

| Tool | Alasan Tidak Dipakai | Alternatif yang Dipilih |
|------|---------------------|------------------------|
| — | — | — |

---

## Tools yang Perlu Dieksplorasi

- [ ] [nama tool] — [mengapa perlu dieksplorasi]

---

## Protokol Evaluasi Tool Baru

Sebelum menambahkan tool baru ke proyek, jawab:
1. Apakah tool ini menyelesaikan masalah nyata yang ada sekarang?
2. Apakah sudah ada tool aktif yang bisa melakukan hal serupa?
3. Apakah maintainability-nya baik? (stars, update terakhir, issues terbuka)
4. Apakah ada security advisory terbaru untuk tool ini?

Jika semua terjawab positif → install dan catat di tabel Tools Aktif.
