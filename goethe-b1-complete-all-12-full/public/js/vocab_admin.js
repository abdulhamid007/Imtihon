window.VocabModule = {
  render() {
    const search = (window.AppState.userAnswers['vocab_search'] || '');
    return `
      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <h2 class="font-extrabold text-base mb-2">📚 Lug'at & Grammatika</h2>
        <input id="vocabSearchInput" type="text" value="${search.replace(/"/g, '&quot;')}"
          placeholder="Qidirish..." class="w-full px-3 py-2 border rounded-xl text-sm mb-3" />
        <div id="vocabGrid" class="space-y-2.5">
          ${this.renderCards(search)}
        </div>
      </div>
    `;
  },

  renderCards(query) {
    const q = (query || '').toLowerCase();
    return window.EXAM_DATA.vocab
      .filter(v => v.word.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q))
      .map(v => `
        <div class="p-3 rounded-xl border bg-slate-50">
          <div class="flex justify-between items-center">
            <strong class="text-sm text-blue-700">${v.word}</strong>
            <button data-action="speak" data-text="${encodeURIComponent(v.example)}" class="text-xs bg-slate-900 text-white px-2.5 py-1 rounded">🔊</button>
          </div>
          <div class="text-xs font-bold mt-1">🇺🇿 ${v.meaning}</div>
          <div class="text-xs text-amber-800 mt-1">⚙️ ${v.grammar}</div>
          <div class="text-xs text-slate-600 mt-1 italic">„${v.example}“</div>
        </div>
      `).join('');
  }
};

window.AdminModule = {
  render() {
    const entries = Object.entries(window.AppState.audioManifest || {});
    return `
      <div class="max-w-xl mx-auto bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <h2 class="font-extrabold text-base mb-3">⚙️ Admin — Hören Audio Yuklash (Einheit 1–12)</h2>
        <form id="adminUploadForm" class="space-y-3">
          <input id="adminPinInput" type="password" value="1234" required class="w-full px-3 py-2 border rounded-xl text-sm" />
          <div class="grid grid-cols-2 gap-2">
            <select id="adminEinheit" class="px-3 py-2 border rounded-xl text-sm">
              ${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">Einheit ${i + 1}</option>`).join('')}
            </select>
            <select id="adminTeil" class="px-3 py-2 border rounded-xl text-sm">
              <option value="1">Teil 1 (1–10)</option>
              <option value="2">Teil 2 (11–15)</option>
              <option value="3">Teil 3 (16–22)</option>
              <option value="4">Teil 4 (23–30)</option>
            </select>
          </div>
          <input id="adminAudioFile" type="file" accept="audio/*" required class="w-full text-xs border p-2 rounded-xl" />
          <button type="submit" class="w-full bg-amber-500 text-slate-950 font-bold py-2.5 rounded-xl text-sm">⬆️ Yuklash</button>
        </form>
        <div class="mt-4 pt-3 border-t text-xs">
          <strong>Yuklangan audiolari (${entries.length}):</strong>
          <div class="mt-2 space-y-1">
            ${entries.map(([k, v]) => {
              const m = k.match(/e(\d+)_t(\d+)/);
              return `<div class="flex justify-between p-2 bg-slate-50 rounded border"><span>Einheit ${m[1]} — Teil ${m[2]} (${v.filename})</span><button data-action="delete-audio" data-e="${m[1]}" data-t="${m[2]}" class="text-rose-600 font-bold">O‘chirish</button></div>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  },

  async handleUpload() {
    const fd = new FormData();
    fd.append('pin', document.getElementById('adminPinInput').value);
    fd.append('einheit', document.getElementById('adminEinheit').value);
    fd.append('teil', document.getElementById('adminTeil').value);
    fd.append('audio', document.getElementById('adminAudioFile').files[0]);

    try {
      const res = await fetch('/api/admin/upload-audio', { method: 'POST', body: fd });
      const data = await res.json();
      if (!data.ok) return alert('❌ ' + data.error);
      alert('✅ Audio yuklandi!');
      await window.AppState.fetchAudioManifest();
      window.AppMain.render();
    } catch (e) {
      alert('❌ Server bilan aloqa yo‘q.');
    }
  },

  async handleDelete(eNum, tNum) {
    const pin = prompt('Admin PIN:');
    if (!pin) return;
    const res = await fetch('/api/admin/delete-audio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin, einheit: eNum, teil: tNum })
    });
    const data = await res.json();
    if (!data.ok) return alert('❌ ' + data.error);
    await window.AppState.fetchAudioManifest();
    window.AppMain.render();
  }
};
