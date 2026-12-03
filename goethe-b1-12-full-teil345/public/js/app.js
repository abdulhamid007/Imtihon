window.AppMain = {
  init() {
    const S = window.AppState;
    S.initTelegram();
    const sel = document.getElementById('einheitSelect');
    window.EXAM_DATA.einheiten.sort((a,b)=>a.id-b.id).forEach(e => { const o = document.createElement('option'); o.value = e.id; o.textContent = `${e.title} — ${e.topic}`; sel.appendChild(o); });
    sel.addEventListener('change', (ev) => { S.currentEinheitId = Number(ev.target.value); this.render(); });
    document.getElementById('timerBtn').addEventListener('click', () => S.toggleTimer());
    document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => this.switchTab(b.getAttribute('data-tab'))));
    const c = document.getElementById('appContainer');
    c.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-action]'); if (!btn) return;
      const a = btn.getAttribute('data-action');
      if (a==='set-lesen-teil') { S.currentLesenTeil = btn.getAttribute('data-teil'); this.render(); }
      else if (a==='set-hoeren-teil') { S.currentHoerenTeil = btn.getAttribute('data-teil'); this.render(); }
      else if (a==='answer') { S.userAnswers[btn.getAttribute('data-key')] = btn.getAttribute('data-val'); this.render(); }
      else if (a==='check') { S.checkedState[btn.getAttribute('data-sec')] = true; this.render(); }
      else if (a==='toggle-check') { const k = btn.getAttribute('data-sec'); S.checkedState[k] = !S.checkedState[k]; this.render(); }
      else if (a==='reset') { const k = btn.getAttribute('data-sec'), p = btn.getAttribute('data-prefix'); S.checkedState[k] = false; Object.keys(S.userAnswers).forEach(x => { if (x.startsWith(p)) delete S.userAnswers[x]; }); this.render(); }
      else if (a==='speak') S.speakGerman(btn.getAttribute('data-text'));
    });
    c.addEventListener('input', (ev) => {
      const t = ev.target;
      if (t.hasAttribute('data-schreiben-key')) { const k = t.getAttribute('data-schreiben-key'), g = Number(t.getAttribute('data-target')); S.userAnswers[k] = t.value; const w = t.value.trim()?t.value.trim().split(/\s+/).length:0; const b = document.getElementById(`badge_${k}`); if (b) b.textContent = `${w} / ~${g} so'z`; }
      else if (t.id === 'vocabSearchInput') { S.userAnswers['vocab_search'] = t.value; const grid = document.getElementById('vocabGrid'); if (grid) grid.innerHTML = window.VocabModule.renderCards(t.value); }
    });
    c.addEventListener('submit', (ev) => { if (ev.target && ev.target.id === 'adminUploadForm') { ev.preventDefault(); window.AdminModule.handleUpload(); } });
    S.fetchAudioManifest().finally(() => this.switchTab(S.currentTab));
  },
  switchTab(tab) {
    const S = window.AppState; S.currentTab = tab;
    document.querySelectorAll('.tab-btn').forEach(b => { b.classList.remove('bg-blue-600','text-white'); if (b.getAttribute('data-tab')!=='admin') b.classList.add('text-slate-300'); });
    const ab = document.querySelector(`.tab-btn[data-tab="${tab}"]`); if (ab) { ab.classList.add('bg-blue-600','text-white'); ab.classList.remove('text-slate-300'); }
    S.setTimerForTab(tab); this.render();
  },
  render() {
    const tab = window.AppState.currentTab, c = document.getElementById('appContainer');
    if (tab==='lesen') c.innerHTML = window.LesenModule.render();
    else if (tab==='hoeren') c.innerHTML = window.HoerenModule.render();
    else if (tab==='schreiben') c.innerHTML = window.SchreibenModule.render();
    else if (tab==='sprechen') c.innerHTML = window.SprechenModule.render();
    else if (tab==='vocab') c.innerHTML = window.VocabModule.render();
    else if (tab==='admin') c.innerHTML = window.AdminModule.render();
  }
};
document.addEventListener('DOMContentLoaded', () => window.AppMain.init());
