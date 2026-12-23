# Sandbox GitHub CODEOWNERS — Bakmi GM

Demo **selective CODEOWNERS** tanpa aturan fallback `*`, untuk memisahkan file rutin dari file kritikal.

## Pembagian Area

| File | Peran | Aturan Review |
| --- | --- | --- |
| `index.html`, `components/` | Area UI (header, footer, daftar member, filter, search) | Wajib approval `@iansquad22` |
| `data/members.js` | Area kritikal (database member Bakmi GM) | Wajib approval `@ronald-arie` |
| `.github/CODEOWNERS` | Guardrail aturan review | Wajib approval `@ronald-arie` |

## Cara Update List Member Bakmi GM

1. Buka `data/members.js`.
2. Ganti/tambahkan entri di dalam array `members` dengan field: `id`, `name`, `role`, `squad`, `github`, `status`, `notes`.
3. Buka langsung `index.html` di browser — data langsung tampil tanpa perlu server.

## 2 Skenario Uji PR

1. **PR Area UI (`index.html` atau `components/`)**
   - Ubah teks, warna, atau layout di `index.html` / `components/` pada branch baru lalu buat PR.
   - Ekspektasi: `@iansquad22` **otomatis** diminta review (`@ronald-arie` tidak diminta).
2. **PR Kritikal (`data/members.js` atau `.github/CODEOWNERS`)**
   - Ubah atau tambahkan member di `data/members.js` pada branch baru lalu buat PR.
   - Ekspektasi: `@ronald-arie` **otomatis** diminta review.
