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

  initTelegram() {
    if (window.Telegram && window.Telegram.WebApp) {
      try {
        window.Telegram.WebApp.ready();
        window.Telegram.WebApp.expand();
      } catch (e) {}
    }
  },

  getUnit() {
    return window.EXAM_DATA.einheiten.find(e => e.id === this.currentEinheitId) || window.EXAM_DATA.einheiten[0];
  },

  async fetchAudioManifest() {
    try {
      const res = await fetch('/api/audio-manifest');
      const data = await res.json();
      if (data.ok) this.audioManifest = data.manifest || {};
    } catch (e) {
      // Offline / static rejimda xato bermasligi uchun
    }
  },

  setTimerForTab(tab) {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
    const btn = document.getElementById('timerBtn');
    if (btn) btn.textContent = '▶ Taymer';

    const map = { lesen: 65 * 60, hoeren: 40 * 60, schreiben: 60 * 60, sprechen: 15 * 60 };
    this.timerSeconds = map[tab] || 0;
    this.updateTimerDisplay();
  },

  updateTimerDisplay() {
    const el = document.getElementById('timerDisplay');
    if (!el) return;
    const m = String(Math.floor(this.timerSeconds / 60)).padStart(2, '0');
    const s = String(this.timerSeconds % 60).padStart(2, '0');
    el.textContent = `${m}:${s}`;
  },

  toggleTimer() {
    const btn = document.getElementById('timerBtn');
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
      if (btn) btn.textContent = '▶ Davom etish';
    } else {
      if (btn) btn.textContent = '⏸ Pauza';
      this.timerInterval = setInterval(() => {
        if (this.timerSeconds > 0) {
          this.timerSeconds--;
          this.updateTimerDisplay();
        } else {
          clearInterval(this.timerInterval);
          this.timerInterval = null;
          alert('⏰ Imtihon vaqti tugadi! Javoblaringizni tekshiring.');
        }
      }, 1000);
    }
  },

  speakGerman(encodedText) {
    const text = decodeURIComponent(encodedText);
    if (!('speechSynthesis' in window)) {
      alert('Brauzeringiz ovozli o‘qishni qo‘llab-quvvatlamaydi.');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'de-DE';
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  }
};
