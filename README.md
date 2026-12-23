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

## Aktivasi Branch Ruleset di GitHub

Agar `.github/CODEOWNERS` benar-benar mengunci tombol Merge (dan mencegah self-merge), aktifkan **Branch Ruleset** di GitHub (**Settings → Rules → Rulesets → New ruleset → New branch ruleset**):

1. **Ruleset Name:** isi nama bebas, misal `Protect main (CODEOWNERS)`.
2. **Enforcement status:** ubah dari `Disabled` ke **`Active`**.
3. **Bypass list:** biarkan kosong agar tidak ada yang bisa bypass / self-merge.
4. **Target branches:** klik **Add target** → pilih **`Include default branch`** (`main`).
5. **Peer review:** centang **Require a pull request before merging**, lalu atur:
   - **Required approvals:** `1`
   - Centang **Require review from Code Owners**
   - Centang **Require approval of the most recent reviewable push**
6. Klik **Create**.

> **Catatan:** Pada akun GitHub Free, Ruleset & CODEOWNERS hanya aktif di repository **Public**.

## 2 Skenario Uji PR

1. **PR Area UI (`index.html` atau `components/`)**
   - Ubah teks, warna, atau layout di `index.html` / `components/` pada branch baru lalu buat PR.
   - Ekspektasi: `@iansquad22` **otomatis** diminta review (`@ronald-arie` tidak diminta).
2. **PR Kritikal (`data/members.js` atau `.github/CODEOWNERS`)**
   - Ubah atau tambahkan member di `data/members.js` pada branch baru lalu buat PR.
   - Ekspektasi: `@ronald-arie` **otomatis** diminta review dan tombol **Merge pull request** terkunci (*Merging is blocked — Waiting on code owner review from ronald-arie*).

   ![Contoh PR terblokir menunggu review CODEOWNER](./assets/codeowner-review-blocked.png)
