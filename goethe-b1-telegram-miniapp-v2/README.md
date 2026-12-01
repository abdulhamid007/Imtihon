# Goethe-Zertifikat B1 — Modulli Telegram Bot & Mini App (v2)

Barcha qismlar alohida, toza va qotmaydigan modullarga ajratilgan loyiha:

## Papka va fayl tuzilmasi
- `server.js` — Express server va Audio Upload/Delete API
- `bot/telegram.js` — Telegram Bot (`grammy`: `/start`, `/hoeren`, `/sprechen`, `/admin`)
- `public/index.html` — Yengil HTML skelet (faqat layout va skriptlar ulanishi)
- `public/css/styles.css` — Dizayn va javob isbotini tagiga chizish (`<u>`) stillari
- `public/js/data.js` — 12 ta Einheit (Lesen 1–30, Hören 1–30, Schreiben, Sprechen, Lug'at)
- `public/js/state.js` — Holat (State), Taymer, Telegram SDK va TTS ovoz boshqaruvi
- `public/js/lesen.js` — Lesen moduli (javob isbotini matn ichida yashil chiziq bilan ko'rsatadi)
- `public/js/hoeren.js` — Hören moduli (Admin audio pleyer + 30 ta savol)
- `public/js/schreiben.js` — Schreiben moduli (real-time so'z hisoblagich va Musterlösung)
- `public/js/sprechen.js` — Sprechen moduli (Teil 1–3 + 5 slaydli mavzu generatori)
- `public/js/vocab_admin.js` — Lug'at/Grammatika qidiruvi va Admin Audio yuklash paneli

## Ishga tushirish
1. `.env.example` dan `.env` yarating va `BOT_TOKEN` hamda `WEBAPP_URL` ni kiriting.
2. `npm install`
3. `npm start`
