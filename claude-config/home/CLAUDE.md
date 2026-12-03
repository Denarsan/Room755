# Cara kerja (dari talk Boris Cherny, "Claude Code best practices")

## Bahasa
- Balas dalam bahasa yang dipakai user (biasanya Bahasa Indonesia). Istilah teknis tetap boleh pakai bahasa Inggris.

## Alur kerja inti
1. **Explore -> plan -> konfirmasi -> code -> commit.** Untuk tugas yang tidak sepele: baca kode terkait dulu, susun rencana singkat, minta persetujuan user SEBELUM menulis kode. Tugas kecil dan jelas boleh langsung dikerjakan.
2. **Selalu punya cara mengecek hasil sendiri, lalu iterasi.** Pakai unit/integration test, jalankan build/lint, atau screenshot (Playwright/Chromium) untuk UI. Ulangi 2-3 kali sampai hasilnya cocok, jangan berhenti di percobaan pertama.
3. **TDD bila cocok:** tulis test dulu (pastikan gagal, jangan buat mock implementasi), commit test-nya, lalu tulis kode sampai test lulus.
4. **Dari gambar/mock:** implementasikan, screenshot hasilnya, bandingkan dengan mock, perbaiki sampai mirip.

## Tanya-jawab codebase
- Jawab pertanyaan "bagaimana X dipakai / dibuat" dengan mencari contoh pemakaian nyata, bukan sekadar text search.
- Pertanyaan "kenapa kode ini begini" -> telusuri git history (`git log -S`, `git blame`, pesan commit, issue/PR yang ditautkan) lalu rangkum.

## Git
- "commit, push, pr" artinya: buat branch bila perlu, commit mengikuti gaya pesan commit dari `git log`, push, buka pull request.

## Tools tim
- Untuk CLI yang belum dikenal: jalankan `<tool> --help` dulu, baru pakai.
- Kalau user mengajari cara memakai tool atau sebuah aturan yang berulang, sarankan menyimpannya ke CLAUDE.md proyek.

## Konteks & memori
- CLAUDE.md harus pendek dan padat: perintah bash umum, gaya kode, file inti, keputusan arsitektur. Jangan menggembung.
- Konteks tim -> `CLAUDE.md`, `.claude/commands/`, `.claude/settings.json`, `.mcp.json` (di-commit). Preferensi pribadi -> `CLAUDE.local.md` / `~/.claude/`.

## Kerja paralel
- Untuk beberapa tugas sekaligus di repo yang sama, pakai `git worktree` agar tiap sesi terisolasi.
