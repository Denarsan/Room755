---
name: reels-peta-fb
description: Preset baku untuk membuat video Facebook Reels / YouTube Shorts bergaya "peta perjalanan" (tema Karl Bushby) - riset fakta, naskah narator "mimin", suara TTS Indonesia, globe + rute berjalan, sampul interaktif, caption FB, ekspor HD. Pakai setiap kali user minta video Reels/Shorts baru, kisah nyata, perjalanan, fakta, atau konten peta.
---

# Preset Reels Peta (tema "Karl Bushby")

Aturan baku dari user. Ikuti semuanya kecuali user meminta lain untuk video tertentu.
Template kode ada di repo `Denarsan/Room755`, folder `video-presets/reels-peta-fb/template/` (proyek Remotion lengkap dari video Karl Bushby). Kalau belum ada di sesi ini: `git clone --depth 1 https://github.com/Denarsan/Room755 ~/room755`, lalu salin `~/room755/video-presets/reels-peta-fb/template`.
Contoh hasil (sampul, end-card, caption) ada di folder `contoh/` di sebelahnya.

## 1. Alur kerja
1. Kalau topik belum ditentukan: beri **5 opsi singkat** (kisah nyata/fakta yang punya rute atau lokasi di peta), beri rekomendasi, **jangan langsung membuat video**.
2. **Verifikasi fakta** dari minimal 2 sumber (Wikipedia + media). Catat angka, tanggal, dan rute. Kalau sumber berbeda, pakai angka yang aman ("±") dan sebutkan.
3. Salin `template/` (lihat lokasi di atas) ke folder proyek baru, `npm install`, lalu jalankan `NODE_USE_ENV_PROXY=1 npx remotion browser ensure` di cloud.
4. Tulis naskah, buat suara (`scripts/make_vo.py`), lalu isi waypoint rute, negara, dan kartu fakta di `src/Bushby.tsx`.
5. Cek hasil dengan still frame di awal, tengah, dan akhir, lalu perbaiki sendiri bila ada yang bertabrakan atau terpotong.
6. Render dengan `bash scripts/export_hd.sh NamaVideo` (video HD + 2 sampul).
7. Serahkan: video HD-upload, sampul FB dan YT, caption FB + judul YT Shorts (bagian 8), saran posting (bagian 9), dan 1–2 saran pertumbuhan yang paling relevan (bagian 10).

## 2. Format video
- 1080×1920, 30 fps, H.264 High, durasi **±45–50 detik** + end-card 2,3 detik, tanpa musik latar.
- File final **selalu versi HD-upload** (lihat `scripts/export_hd.sh`): penajaman ringan, CRF 16, maxrate 12M, tag BT.709, faststart, audio AAC 192k, loudnorm -14 LUFS.
- Render harus ringan (MacBook-friendly): SVG/CSS saja, tanpa WebGL/shader, tanpa aset remote saat render (font, foto, dan audio disimpan lokal di `public/`).

## 3. Naskah & narator
- Gaya: narator santai yang memakai kata "mimin", **jelas, sopan, komedi ringan**, tidak heboh. Lelucon tidak boleh merendahkan daerah atau orang.
- Struktur (~100–110 kata):
  1. **Hook ≤3 detik**: pertanyaan atau fakta mengejutkan ("Jalan kaki pulang ke rumah… butuh 28 tahun!").
  2. Perkenalan tokoh: nama, siapa dia, kapan mulai.
  3. Perjalanan per tahap: sebut negara atau tempat berurutan.
  4. 2–4 momen menegangkan (bahaya, rekor, kejadian unik).
  5. Penutup: tanggal selesai + statistik (tahun, km, negara).
  6. **Punchline lucu dan sopan** di akhir ("Mimin? Ke warung aja naik motor.").
- Satu file audio per kalimat, supaya jeda dan nadanya bisa diatur.

## 4. Suara (edge-tts)
- Suara: `id-ID-ArdiNeural`, terdengar seperti pria **25–30 tahun**, tidak cempreng.
- Rate +14% s/d +20%. Pitch **mendekati natural: −2 s/d +6 Hz** (jangan lebih tinggi, nanti cempreng). Kalimat semangat sedikit naik, kalimat sedih atau tenang sedikit turun.
- EQ: `equalizer=f=140:t=q:w=1:g=2.5,equalizer=f=4800:t=q:w=1.5:g=-3`. Potong hening di akhir tiap file.
- Simpan timing per kata (WordBoundary) untuk caption karaoke.
- Jangan mengkloning suara orang atau kreator lain.

## 5. Tema visual (tetap)
- Latar: radial navy `#1E3556 → #0E1B30`. Globe orthographic, laut `#35587F → #24426A`, graticule tipis.
- Daratan: palet pastel lembut `#EBD7A8 #BEDDC6 #E9C2AE #C3CDE6 #E3C9D8 #D3E2B4 #E8DCAE #BBD8E0 #D5CCE6`, garis batas ink `#14213D`.
- Negara yang dilewati menyala **kuning `#FFC93C`** satu per satu, dengan chip nama negara (Indonesia, huruf besar) dan suara "tik" halus.
- Rute: garis **pink `#FF6B81`** bergaris tepi ink yang berjalan mengikuti narasi. Renang memakai garis putus-putus `#7FE3F0`, es memakai garis putus-putus `#DDF3FF`.
- Penanda posisi: **foto wajah tokoh dalam lingkaran** dengan border putih dan ujung pin, sedikit bergoyang.
- Kamera: mengikuti kepala rute dengan smoothing, zoom memakai keyframe log, zoom-in di momen dramatis, lalu di akhir berpindah ke **peta datar (Natural Earth)** dengan rute penuh.
- Caption karaoke di atas: Montserrat 900, putih, outline ink tebal, kata aktif kuning.
- Kartu gaya neo-brutal: putih, border ink 6px, bayangan keras. Ada **badge TAHUN** yang berjalan, kartu fakta di momen penting, 3 kotak statistik di akhir, dan stiker punchline pink.
- Baris kecil di atas: "Rute disederhanakan • Foto: <kredit>".
- **End-card IKUTI (wajib, sudah ada di template)**: setelah punchline, layar meredup, muncul "KISAH NYATA BERIKUTNYA / jangan sampai ketinggalan!", tombol merah IKUTI + lonceng diklik kursor lalu menjadi DIIKUTI, dan ajakan "Tulis di komentar: kisah siapa yang mau dibahas?". Teks diatur di `END_CTA`. Untuk versi YouTube ganti tombol jadi SUBSCRIBE. Maksimal 2,5 detik supaya retensi tidak turun. Contoh: `contoh/contoh-endcard.png`.
- Efek suara minimal: whoosh saat kamera pindah jauh, tik saat negara menyala (vol 0.12), splash untuk renang/laut, ding di statistik akhir.

## 6. Foto tokoh
- Hanya foto berlisensi bebas (Wikimedia Commons CC BY / CC BY-SA / PD). Cantumkan kredit di video, sampul, dan caption.
- Pastikan foto wajar dan aman sensor. Kalau tidak ada foto bebas: pakai avatar ilustrasi, jangan foto berhak cipta.

## 7. Sampul interaktif (selalu 2 versi)
- `CoverFB` (tombol **IKUTI**) dan `CoverYT` (tombol **SUBSCRIBE**), 1080×1920. Semua info penting di zona tengah (aman crop 4:5 dan 1:1).
- Isi: label seri "KISAH NYATA • EPS. N", judul 2 baris + subjudul penasaran, foto tokoh berbingkai + nama, 3–4 stiker fakta, pita "TONTON SAMPAI HABIS!", tombol ikuti dengan lonceng + kursor, ikon SUKA/KOMENTAR/BAGIKAN, kredit foto.
- Jangan memakai logo resmi platform.

## 8. Caption Facebook (rekomendasikan setiap video)
Rumus:
```
<Hook 1 kalimat + 1–2 emoji>

<2–3 kalimat cerita: siapa, dari mana ke mana, kapan, 1–2 fakta paling gila>

<Pertanyaan ajakan komentar> 👇

#Tokoh #Topik #FaktaUnik #KisahNyata #Petualangan #Reels   (5–7 hashtag, satu baris)

Sumber: <sumber>. Rute di video disederhanakan.
Foto: <kredit + lisensi>
```
Berikan juga 2 alternatif hook caption.

Untuk YouTube Shorts sertakan juga:
- Judul ≤60 karakter, angka + rasa penasaran (contoh: "Jalan Kaki 28 Tahun Cuma Buat Pulang ke Rumah?!").
- Deskripsi 2 kalimat + sumber + kredit foto + 3 hashtag (#shorts #kisahnyata #<tokoh>).

## 9. Saran posting (sertakan setiap kali)
- Upload versi **HD-upload** dari laptop atau Wi-Fi, jangan lewat WhatsApp. Aktifkan "Unggah HD" di aplikasi.
- Sampul: unggah `Sampul-Facebook.png`. Audio: jangan tambah musik. Audiens: Publik.
- Aktifkan **label konten AI** bila ditawarkan (narator TTS).
- Waktu terbaik (WIB): 19.00–21.00. Akhir pekan juga 09.00–12.00. Balas komentar di 1 jam pertama.

## 10. Strategi pertumbuhan channel (pegang untuk semua video)
**Identitas & seri**
- Satu ciri khas: peta + rute berjalan + narator "mimin" + sampul seri "KISAH NYATA • EPS. N". Jangan ganti gaya tiap video, karena penonton mengikuti karena kenal formatnya.
- 3–4 pilar konten bergantian:
  1. Perjalanan ekstrem (jalan kaki, sepeda, berlayar keliling dunia).
  2. Bertahan hidup & penyelamatan (hilang di hutan/laut, rute evakuasi).
  3. Peta fakta Indonesia (UMP, provinsi, data yang dekat dengan penonton).
  4. Sejarah & misteri rute (ekspedisi, kapal/pesawat hilang).

**Konsistensi**
- Minimal **3 video/minggu** dengan jadwal tetap (mis. Selasa, Kamis, Sabtu pukul 19.30 WIB). Lebih baik rutin 3 kali daripada 7 kali lalu berhenti.
- Produksi sekaligus: riset 3 topik dalam satu sesi, siapkan 1 video cadangan.

**Hook & retensi**
- Frame pertama sudah bergerak + teks hook tampil dalam 1 detik. Tanpa intro logo.
- Hook berisi angka besar atau pertanyaan ("28 tahun", "288 km berenang").
- Ada perubahan visual tiap 2–3 detik (zoom, negara menyala, kartu fakta).
- Simpan momen paling gila di tengah-akhir supaya orang menonton sampai habis.

**Interaksi**
- Akhiri caption dengan pertanyaan yang mudah dijawab.
- **Sematkan komentar sendiri** berisi sumber + pertanyaan.
- Balas komentar di jam pertama. Ambil usulan topik dari komentar, lalu sebut nama pengusulnya di video berikutnya ("request dari kak …").
- Seri bersambung untuk kisah panjang ("Bagian 2 besok jam 19.30").

**Sebar ke platform lain**
- Video yang sama diunggah langsung (native) ke YouTube Shorts, Instagram Reels, dan TikTok. Jangan unggah file yang ada watermark platform lain.
- Gunakan sampul versi platform masing-masing.

**Evaluasi (48 jam setelah posting)**
- Cek di Professional Dashboard / YouTube Studio: retensi 3 detik pertama, rata-rata durasi tonton, jangkauan, pengikut baru, dibagikan.
- Patokan kasar: kalau banyak penonton pergi di 3 detik pertama, perbaiki hook. Kalau turun di tengah, perpendek bagian itu.
- Catat topik terbaik, lalu buat lebih banyak topik dari pilar yang sama.

**Hindari**
- Musik/klip berhak cipta, mengunggah ulang konten orang lain (bisa dianggap konten tidak orisinal dan jangkauannya dibatasi), judul menipu, fakta yang belum dicek, dan foto tanpa lisensi.
- Jangan mengganti narator atau gaya visual secara drastis tanpa alasan.

**Monetisasi**
- Fokus dulu pada konsistensi dan pengikut. Cek syarat monetisasi terbaru langsung di Professional Dashboard (FB) dan YouTube Studio, karena syaratnya sering berubah.
