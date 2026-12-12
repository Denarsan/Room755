# claude-config

Pengaturan Claude Code pribadi, berdasarkan talk Boris Cherny tentang best practice Claude Code.

- `home/` disalin ke `~/.claude/`: `CLAUDE.md` (cara kerja global), `settings.json` (izin), `commands/` (slash command), `skills/` (skill, mis. `reels-peta-fb` = preset video Reels)
- `PANDUAN.md`: ringkasan video, shortcut keyboard, dan langkah setup manual

## Pasang di komputer sendiri
```bash
git clone --depth 1 https://github.com/Denarsan/Room755 /tmp/room755 && cp -r /tmp/room755/claude-config/home/. ~/.claude/
```

Di cloud, file ini dipasang otomatis oleh setup script environment.
