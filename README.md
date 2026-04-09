# Pengingat Sholat 🕌

Aplikasi pengingat waktu sholat berbasis PWA (Progressive Web App) dengan React + Vite.

## Fitur
- Hitung waktu sholat otomatis berdasarkan GPS
- Ringtone kustom — upload file audio sendiri (MP3, WAV, dll)
- 4 pilihan melodi bawaan
- Toggle on/off per waktu sholat
- Bisa di-install ke home screen HP (PWA)
- Notifikasi browser

## Cara Jalankan di Laptop

### Syarat
- Node.js versi 18 ke atas (download di https://nodejs.org)

### Langkah

```bash
# 1. Masuk ke folder project
cd sholat-reminder

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev

# Buka browser ke http://localhost:5173
```

## Cara Deploy ke Vercel (Gratis)

### Opsi A — Via GitHub (Rekomendasi)

1. Upload folder ini ke GitHub (buat repo baru)
2. Daftar/login ke https://vercel.com
3. Klik "Add New Project" → Import repo GitHub lo
4. Klik Deploy — selesai!
5. Lo dapat URL gratis seperti: `https://sholat-reminder-lo.vercel.app`

### Opsi B — Via Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy dari folder project
vercel

# Ikuti instruksinya, selesai!
```

## Cara Install ke Home Screen HP

### Android (Chrome)
1. Buka URL app di Chrome
2. Ketuk titik tiga (⋮) → "Tambahkan ke layar utama"
3. Ketuk "Tambahkan"

### iPhone (Safari)
1. Buka URL app di Safari
2. Ketuk ikon Share (kotak + panah)
3. Scroll → "Tambahkan ke Layar Utama"
4. Ketuk "Tambahkan"

## Struktur Project

```
sholat-reminder/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── NextPrayerCard.jsx   # Card sholat berikutnya
│   │   ├── PrayerList.jsx       # Daftar waktu sholat
│   │   └── RingtoneSettings.jsx # Pengaturan ringtone
│   ├── hooks/
│   │   ├── useAlarm.js          # Logic alarm/ringtone
│   │   ├── useLocation.js       # GPS & nama kota
│   │   └── usePrayerTimes.js    # Hitung waktu sholat
│   ├── utils/
│   │   ├── audio.js             # Web Audio API
│   │   └── prayerTimes.js       # Algoritma waktu sholat
│   ├── App.jsx                  # Main component
│   ├── index.css                # Global styles
│   └── main.jsx                 # Entry point
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Pengembangan Selanjutnya

- [ ] Notifikasi background (butuh Service Worker advanced)
- [ ] Convert ke APK Android dengan Capacitor
- [ ] Tema terang/gelap
- [ ] Metode hitung waktu sholat yang bisa dipilih
- [ ] Backup/sync settings

## Tech Stack
- **React 18** — UI
- **Vite 5** — Build tool
- **vite-plugin-pwa** — PWA support
- **Web Audio API** — Ringtone playback (no library needed)
