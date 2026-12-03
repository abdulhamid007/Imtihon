require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { initTelegramBot } = require('./bot/telegram');

const app = express();
const PORT = process.env.PORT || 3000;
const ADMIN_PIN = process.env.ADMIN_PIN || '1234';
const BOT_TOKEN = process.env.BOT_TOKEN || '';
const WEBAPP_URL = process.env.WEBAPP_URL || `http://localhost:${PORT}`;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const AUDIO_DIR = path.join(__dirname, 'public', 'audio');
const META_FILE = path.join(__dirname, 'data', 'audio_manifest.json');
if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });
if (!fs.existsSync(path.dirname(META_FILE))) fs.mkdirSync(path.dirname(META_FILE), { recursive: true });
if (!fs.existsSync(META_FILE)) fs.writeFileSync(META_FILE, JSON.stringify({}, null, 2));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, AUDIO_DIR),
  filename: (req, file, cb) => {
    const e = String(req.body.einheit || '1').replace(/[^0-9]/g, '');
    const t = String(req.body.teil || '1').replace(/[^0-9]/g, '');
    cb(null, `e${e}_t${t}_${Date.now()}${path.extname(file.originalname) || '.mp3'}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 60 * 1024 * 1024 } });

app.get('/health', (req, res) => res.status(200).json({ ok: true }));
app.get('/api/audio-manifest', (req, res) => {
  try { res.json({ ok: true, manifest: JSON.parse(fs.readFileSync(META_FILE, 'utf8')) }); }
  catch (e) { res.json({ ok: true, manifest: {} }); }
});
app.post('/api/admin/upload-audio', upload.single('audio'), (req, res) => {
  const { pin, einheit, teil } = req.body;
  if (pin !== ADMIN_PIN) {
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    return res.status(403).json({ ok: false, error: "Noto'g'ri PIN!" });
  }
  const manifest = JSON.parse(fs.readFileSync(META_FILE, 'utf8'));
  const key = `e${einheit}_t${teil}`;
  manifest[key] = { url: `/audio/${req.file.filename}`, filename: req.file.originalname };
  fs.writeFileSync(META_FILE, JSON.stringify(manifest, null, 2));
  res.json({ ok: true });
});
app.post('/api/admin/delete-audio', (req, res) => {
  if (req.body.pin !== ADMIN_PIN) return res.status(403).json({ ok: false, error: "Noto'g'ri PIN!" });
  const manifest = JSON.parse(fs.readFileSync(META_FILE, 'utf8'));
  delete manifest[`e${req.body.einheit}_t${req.body.teil}`];
  fs.writeFileSync(META_FILE, JSON.stringify(manifest, null, 2));
  res.json({ ok: true });
});

initTelegramBot(BOT_TOKEN, WEBAPP_URL);
process.on('uncaughtException', (e) => console.error(e));
process.on('unhandledRejection', (e) => console.error(e));
app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));
