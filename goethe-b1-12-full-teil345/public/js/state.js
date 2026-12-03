window.AppState = {
  currentEinheitId: 1,
  currentTab: new URLSearchParams(window.location.search).get('tab') || 'lesen',
  currentLesenTeil: 'teil1',
  currentHoerenTeil: 'teil1',
  userAnswers: {},
  checkedState: {},
  audioManifest: {},
  timerSeconds: 65 * 60,
  timerInterval: null,
  initTelegram() { if (window.Telegram && window.Telegram.WebApp) { try { window.Telegram.WebApp.ready(); window.Telegram.WebApp.expand(); } catch (e) {} } },
  getUnit() { return window.EXAM_DATA.einheiten.find(e => e.id === this.currentEinheitId) || window.EXAM_DATA.einheiten[0]; },
  async fetchAudioManifest() { try { const r = await fetch('/api/audio-manifest'); const d = await r.json(); if (d.ok) this.audioManifest = d.manifest || {}; } catch (e) {} },
  setTimerForTab(tab) { if (this.timerInterval) { clearInterval(this.timerInterval); this.timerInterval = null; } const map = { lesen: 65*60, hoeren: 40*60, schreiben: 60*60, sprechen: 15*60 }; this.timerSeconds = map[tab] || 0; this.updateTimerDisplay(); },
  updateTimerDisplay() { const el = document.getElementById('timerDisplay'); if (!el) return; el.textContent = `${String(Math.floor(this.timerSeconds/60)).padStart(2,'0')}:${String(this.timerSeconds%60).padStart(2,'0')}`; },
  toggleTimer() { const btn = document.getElementById('timerBtn'); if (this.timerInterval) { clearInterval(this.timerInterval); this.timerInterval = null; if (btn) btn.textContent = '▶ Taymer'; } else { if (btn) btn.textContent = '⏸ Pauza'; this.timerInterval = setInterval(() => { if (this.timerSeconds > 0) { this.timerSeconds--; this.updateTimerDisplay(); } else { clearInterval(this.timerInterval); this.timerInterval = null; } }, 1000); } },
  speakGerman(enc) { if (!('speechSynthesis' in window)) return; window.speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(decodeURIComponent(enc)); u.lang = 'de-DE'; u.rate = 0.92; window.speechSynthesis.speak(u); }
};
