# Preset Reels Peta (tema Karl Bushby)

Aturan baku + template untuk video Facebook Reels / YouTube Shorts bergaya peta perjalanan.

- `SKILL.md`: aturan lengkap (naskah, suara, tema, sampul, caption, ekspor HD, saran posting)
- `template/`: proyek Remotion siap pakai (contoh: video Karl Bushby)
- `Sampul-Facebook.png`, `Sampul-YouTube.png`, `contoh-caption-facebook.txt`: contoh hasil

## Pakai di Mac
```bash
cd template
npm install
npm run studio            # pratinjau & edit
npm run vo                # buat ulang suara narator (butuh: pip install edge-tts, ffmpeg)
npm run export -- Judul   # video HD-upload + 2 sampul di folder out/
```

## Pakai dengan Claude
Mulai sesi baru dengan repo ini, lalu minta: "Buat video Reels baru pakai preset reels-peta-fb, topik: ...".
