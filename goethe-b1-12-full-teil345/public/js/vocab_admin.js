window.VocabModule = {
  render() {
    const search = window.AppState.userAnswers['vocab_search'] || '';
    return `<div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm"><h2 class="font-extrabold text-base mb-2">📚 Lug'at & Grammatika</h2><input id="vocabSearchInput" type="text" value="${search.replace(/"/g,'&quot;')}" placeholder="Qidirish..." class="w-full px-3 py-2 border rounded-xl text-sm mb-3" /><div id="vocabGrid" class="space-y-2.5">${this.renderCards(search)}</div></div>`;
  },
  renderCards(q) {
    const s = (q||'').toLowerCase();
    return window.EXAM_DATA.vocab.filter(v => v.word.toLowerCase().includes(s) || v.meaning.toLowerCase().includes(s)).map(v => `<div class="p-3 rounded-xl border bg-slate-50"><div class="flex justify-between items-center"><strong class="text-sm text-blue-700">${v.word}</strong><button data-action="speak" data-text="${encodeURIComponent(v.example)}" class="text-xs bg-slate-900 text-white px-2.5 py-1 rounded">🔊</button></div><div class="text-xs font-bold mt-1">🇺🇿 ${v.meaning}</div><div class="text-xs text-amber-800 mt-1">⚙️ ${v.grammar}</div><div class="text-xs text-slate-600 mt-1 italic">„${v.example}“</div></div>`).join('');
  }
};
window.AdminModule = {
  render() {
    return `<div class="max-w-xl mx-auto bg-white p-5 rounded-2xl border border-slate-200 shadow-sm"><h2 class="font-extrabold text-base mb-3">⚙️ Admin — Audio Yuklash</h2><form id="adminUploadForm" class="space-y-3"><input id="adminPinInput" type="password" value="1234" required class="w-full px-3 py-2 border rounded-xl text-sm" /><div class="grid grid-cols-2 gap-2"><select id="adminEinheit" class="px-3 py-2 border rounded-xl text-sm">${Array.from({length:12},(_,i)=>`<option value="${i+1}">Einheit ${i+1}</option>`).join('')}</select><select id="adminTeil" class="px-3 py-2 border rounded-xl text-sm"><option value="1">Teil 1</option><option value="2">Teil 2</option><option value="3">Teil 3</option><option value="4">Teil 4</option></select></div><input id="adminAudioFile" type="file" accept="audio/*" required class="w-full text-xs border p-2 rounded-xl" /><button type="submit" class="w-full bg-amber-500 text-slate-950 font-bold py-2.5 rounded-xl text-sm">⬆️ Yuklash</button></form></div>`;
  },
  async handleUpload() {
    const fd = new FormData();
    fd.append('pin', document.getElementById('adminPinInput').value);
    fd.append('einheit', document.getElementById('adminEinheit').value);
    fd.append('teil', document.getElementById('adminTeil').value);
    fd.append('audio', document.getElementById('adminAudioFile').files[0]);
    const r = await fetch('/api/admin/upload-audio', { method: 'POST', body: fd });
    const d = await r.json();
    alert(d.ok ? '✅ Audio yuklandi!' : '❌ ' + d.error);
    await window.AppState.fetchAudioManifest();
    window.AppMain.render();
  }
};
