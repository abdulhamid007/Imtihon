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
    const einheit = String(req.body.einheit || '1').replace(/[^0-9]/g, '');
    const teil = String(req.body.teil || '1').replace(/[^0-9]/g, '');
    const ext = path.extname(file.originalname) || '.mp3';
    cb(null, `e${einheit}_t${teil}_${Date.now()}${ext}`);
  }
});
const upload = multer({ storage, limits: { fileSize: 60 * 1024 * 1024 } });

app.get('/health', (req, res) => {
  res.status(200).json({ ok: true });
});

app.get('/api/audio-manifest', (req, res) => {
  try {
    const manifest = JSON.parse(fs.readFileSync(META_FILE, 'utf8'));
    res.json({ ok: true, manifest });
  } catch (e) {
    res.json({ ok: true, manifest: {} });
  }
});

app.post('/api/admin/upload-audio', upload.single('audio'), (req, res) => {
  const { pin, einheit, teil } = req.body;
  if (pin !== ADMIN_PIN) {
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    return res.status(403).json({ ok: false, error: "Noto'g'ri Admin PIN kodi!" });
  }
  if (!req.file || !einheit || !teil) {
    return res.status(400).json({ ok: false, error: "Fayl, Einheit yoki Teil tanlanmagan!" });
  }

  const manifest = JSON.parse(fs.readFileSync(META_FILE, 'utf8'));
  const key = `e${einheit}_t${teil}`;
  if (manifest[key]) {
    const oldPath = path.join(__dirname, 'public', manifest[key].url);
    if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
  }

  manifest[key] = {
    url: `/audio/${req.file.filename}`,
    filename: req.file.originalname,
    updatedAt: new Date().toISOString()
  };
  fs.writeFileSync(META_FILE, JSON.stringify(manifest, null, 2));
  res.json({ ok: true, key, entry: manifest[key] });
});

app.post('/api/admin/delete-audio', (req, res) => {
  const { pin, einheit, teil } = req.body;
  if (pin !== ADMIN_PIN) {
    return res.status(403).json({ ok: false, error: "Noto'g'ri Admin PIN kodi!" });
  }
  const manifest = JSON.parse(fs.readFileSync(META_FILE, 'utf8'));
  const key = `e${einheit}_t${teil}`;
  if (manifest[key]) {
    const filePath = path.join(__dirname, 'public', manifest[key].url);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    delete manifest[key];
    fs.writeFileSync(META_FILE, JSON.stringify(manifest, null, 2));
  }
  res.json({ ok: true });
});

initTelegramBot(BOT_TOKEN, WEBAPP_URL);

process.on('uncaughtException', (err) => console.error('Uncaught:', err));
process.on('unhandledRejection', (err) => console.error('Unhandled:', err));

app.listen(PORT, () => {
  console.log(`Server ishlamoqda: http://localhost:${PORT}`);
});
