window.VocabModule = {
  render() {
    const search = (window.AppState.userAnswers['vocab_search'] || '');
    return `
      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm mb-5">
        <div class="flex flex-wrap justify-between items-center gap-3 mb-4">
          <div>
            <h2 class="font-extrabold text-lg">📚 B1 Imtihon Lug'ati, Misollar va Grammatik Hususiyatlar</h2>
            <p class="text-xs text-slate-500">Lesen, Schreiben va Sprechen bo'limlarida erkin gapirish uchun eng muhim so'zlar va bog'lovchilar</p>
          </div>
          <input id="vocabSearchInput" type="text" value="${search.replace(/"/g, '&quot;')}"
            placeholder="So'z yoki tarjima qidirish..." class="px-3.5 py-2 border rounded-xl text-sm w-full sm:w-64 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
        </div>
        <div id="vocabGrid" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${this.renderCards(search)}
        </div>
      </div>
    `;
  },

  renderCards(query) {
    const q = (query || '').toLowerCase();
    const filtered = window.EXAM_DATA.vocab.filter(v =>
      v.word.toLowerCase().includes(q) || v.meaning.toLowerCase().includes(q) || v.grammar.toLowerCase().includes(q)
    );
    if (!filtered.length) {
      return `<p class="text-sm text-slate-500 col-span-2">Hech narsa topilmadi.</p>`;
    }
    return filtered.map(v => `
      <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white transition">
        <div class="flex justify-between items-start gap-2">
          <div>
            <span class="font-extrabold text-base text-blue-700">${v.word}</span>
            <span class="ml-2 text-xs bg-slate-200 text-slate-700 px-2 py-0.5 rounded font-semibold">${v.pos}</span>
          </div>
          <button data-action="speak" data-text="${encodeURIComponent(v.example)}" class="text-xs bg-slate-900 text-white px-2.5 py-1 rounded-lg">🔊</button>
        </div>
        <div class="text-sm font-bold text-slate-900 mt-1">🇺🇿 Ma'nosi: ${v.meaning}</div>
        <div class="text-xs text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg mt-2">
          <strong>⚙️ Grammatik hususiyati:</strong> ${v.grammar}
        </div>
        <div class="text-xs text-slate-700 mt-2 italic">
          <strong>💬 Misol:</strong> „${v.example}“
        </div>
      </div>
    `).join('');
  }
};

window.AdminModule = {
  render() {
    const entries = Object.entries(window.AppState.audioManifest || {});
    return `
      <div class="max-w-2xl mx-auto bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 class="font-extrabold text-lg text-slate-900 mb-1">⚙️ Admin Panel — Hören Bo‘limiga Audio / Musiqa Yuklash</h2>
        <p class="text-xs text-slate-500 mb-4">Yuklangan audio fayllar serverda saqlanadi va Telegram botdagi barcha foydalanuvchilar Hören bo‘limida tinglab test yecha oladilar.</p>

        <form id="adminUploadForm" class="space-y-4">
          <div>
            <label class="block text-xs font-bold mb-1">Admin PIN kodi (standart: 1234)</label>
            <input id="adminPinInput" type="password" value="1234" required class="w-full px-3 py-2 border rounded-xl text-sm" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold mb-1">Einheit (1–12)</label>
              <select id="adminEinheit" class="w-full px-3 py-2 border rounded-xl text-sm">
                ${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}">Einheit ${i + 1}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold mb-1">Hören Teil (1–4)</label>
              <select id="adminTeil" class="w-full px-3 py-2 border rounded-xl text-sm">
                <option value="1">Hören Teil 1 (1–10)</option>
                <option value="2">Hören Teil 2 (11–15)</option>
                <option value="3">Hören Teil 3 (16–22)</option>
                <option value="4">Hören Teil 4 (23–30)</option>
              </select>
            </div>
          </div>
          <div>
            <label class="block text-xs font-bold mb-1">Audio / Musiqa fayli (MP3, WAV, OGG)</label>
            <input id="adminAudioFile" type="file" accept="audio/*" required class="w-full text-sm border p-2 rounded-xl" />
          </div>
          <button type="submit" class="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold py-2.5 rounded-xl text-sm">
            ⬆️ Audioni Serverga Yuklash
          </button>
        </form>

        <div class="mt-6 pt-4 border-t">
          <h3 class="font-bold text-sm mb-2">📂 Serverda mavjud Hören audio fayllari (${entries.length} ta):</h3>
          ${entries.length === 0 ? `<p class="text-xs text-slate-400">Hozircha audio fayl yuklanmagan.</p>` : `
            <div class="space-y-2">
              ${entries.map(([k, v]) => {
                const m = k.match(/e(\d+)_t(\d+)/);
                return `
                  <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border text-xs">
                    <div><strong>Einheit ${m[1]} — Hören Teil ${m[2]}</strong>: ${v.filename}</div>
                    <button data-action="delete-audio" data-e="${m[1]}" data-t="${m[2]}" class="text-rose-600 font-bold hover:underline">O‘chirish</button>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  },

  async handleUpload(form) {
    const pin = document.getElementById('adminPinInput').value;
    const einheit = document.getElementById('adminEinheit').value;
    const teil = document.getElementById('adminTeil').value;
    const fileInput = document.getElementById('adminAudioFile');
    if (!fileInput.files.length) return alert('Audio faylni tanlang!');

    const fd = new FormData();
    fd.append('pin', pin);
    fd.append('einheit', einheit);
    fd.append('teil', teil);
    fd.append('audio', fileInput.files[0]);

    try {
      const res = await fetch('/api/admin/upload-audio', { method: 'POST', body: fd });
      const data = await res.json();
      if (!data.ok) return alert('❌ Xatolik: ' + data.error);
      alert(`✅ Einheit ${einheit} — Hören Teil ${teil} uchun audio yuklandi!`);
      await window.AppState.fetchAudioManifest();
      window.AppMain.render();
    } catch (err) {
      alert('❌ Serverga ulanib bo‘lmadi. Loyihani Node.js serverda (npm start) ishga tushiring.');
    }
  },

  async handleDelete(eNum, tNum) {
    const pin = prompt('O‘chirish uchun Admin PIN kodini kiriting:');
    if (!pin) return;
    try {
      const res = await fetch('/api/admin/delete-audio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin, einheit: eNum, teil: tNum })
      });
      const data = await res.json();
      if (!data.ok) return alert('❌ ' + data.error);
      await window.AppState.fetchAudioManifest();
      window.AppMain.render();
    } catch (err) {
      alert('❌ Serverga ulanib bo‘lmadi.');
    }
  }
};
