# Panduan Claude Code (dari video Boris Cherny, pembuat Claude Code)

## Yang sudah saya pasang
| File | Fungsi |
|---|---|
| `~/.claude/CLAUDE.md` | "Otak" global: alur explore→plan→konfirmasi→code, verifikasi dan iterasi, TDD, git history, aturan konteks |
| `~/.claude/settings.json` | Izin otomatis untuk perintah aman (git status/diff/log, test, lint, build); blokir baca `.env` |
| `~/.claude/commands/` | Slash command: `/plan`, `/tdd`, `/iterate-ui`, `/why`, `/shipped`, `/commit-push-pr`, `/onboard` |

## Yang harus Anda lakukan sendiri di komputer Anda
1. Install: `npm install -g @anthropic-ai/claude-code`
2. `/terminal-setup` → Shift+Enter untuk baris baru
3. `/theme` → mode terang/gelap
4. `/install-github-app` → bisa mention @claude di issue/PR GitHub
5. `/permissions` (di CLI lokal) → tambah perintah yang sering Anda setujui
6. macOS: System Settings → Keyboard → Dictation, aktifkan. Tekan tombol dikte 2x untuk mengucapkan prompt.
7. Salin isi folder ini ke `~/.claude/` di komputer Anda (CLAUDE.md, settings.json, commands/).

## Urutan belajar menurut video
1. Mulai dari **tanya-jawab codebase** (jangan langsung edit kode). Contoh: "Bagaimana X dipakai?", "Kenapa fungsi ini punya 15 argumen? Lihat git history", "Apa yang saya ship minggu ini?"
2. Lalu **edit kode**: minta Claude brainstorm dan membuat rencana dulu sebelum menulis kode.
3. **Ajari Claude tools tim**: "pakai CLI X, jalankan --help dulu", atau tambah MCP: `claude mcp add nama -- perintah`
4. **Beri cara mengecek hasil** (test, screenshot) supaya Claude bisa iterasi sendiri.
5. **Atur konteks**: CLAUDE.md proyek (di-commit), CLAUDE.local.md (pribadi), CLAUDE.md di subfolder (dimuat saat dibutuhkan), `.mcp.json` dibagikan ke tim.
6. **SDK**: `claude -p "prompt" --output-format json`, bisa di-pipe. Contoh: `git status | claude -p "jelaskan perubahan ini"`
7. **Paralel**: beberapa checkout atau `git worktree`, tmux/SSH, GitHub Actions.

## Shortcut keyboard
| Tombol | Fungsi |
|---|---|
| Shift+Tab | Mode auto-accept edit |
| `#` | Simpan sesuatu ke memori (CLAUDE.md) |
| `!` | Mode bash: output perintah masuk ke konteks |
| `@` | Tambahkan file/folder ke konteks |
| Esc | Hentikan Claude (aman, sesi tidak rusak) |
| Esc 2x | Lompat kembali ke riwayat sebelumnya |
| `claude --resume` / `--continue` | Lanjutkan sesi lama |
| Ctrl+R | Lihat output lengkap |
| Gambar | Drag & drop, paste, atau beri path file |

## 7 tips utama
1. Gunakan tanya-jawab codebase untuk mulai mengenal Claude Code
2. Latih cara memberi prompt; pahami mana yang bisa sekali jalan dan mana yang butuh instruksi spesifik
3. Ajari Claude memakai tools Anda
4. Sesuaikan alur kerja dengan tugasnya
5. Makin banyak konteks, makin pintar Claude
6. Luangkan waktu untuk menyetel konteks (untuk siapa? dimuat otomatis atau saat dibutuhkan?)
7. Atur CLAUDE.md, MCP, izin, dan slash command untuk tim, lalu commit ke git
