window.SprechenModule = {
  render() {
    const S = window.AppState;
    const unit = S.getUnit();
    const sp = unit.sprechen;
    const cand = S.userAnswers['sprechen_cand'] || 'A';
    const activePres = cand === 'A' ? sp.teil2A : sp.teil2B;

    return `
      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-4">
        <h3 class="font-extrabold text-base mb-2">${sp.teil1.title}</h3>
        <ul class="list-disc pl-5 text-sm space-y-1 mb-3">
          ${sp.teil1.points.map(pt => `<li>${pt}</li>`).join('')}
        </ul>
        <div class="space-y-2">
          ${sp.teil1.phrases.map(ph => `
            <div class="flex justify-between items-center bg-emerald-50 p-2.5 rounded-lg border text-sm">
              <span>${ph}</span>
              <button data-action="speak" data-text="${encodeURIComponent(ph)}" class="text-xs bg-emerald-600 text-white px-2.5 py-1 rounded">🔊</button>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div class="flex justify-between items-center gap-2 mb-3">
          <h3 class="font-extrabold text-base">Teil 2: Präsentation</h3>
          <div class="flex gap-2">
            <button data-action="answer" data-key="sprechen_cand" data-val="A" class="px-3 py-1.5 rounded-lg text-xs font-bold ${cand === 'A' ? 'bg-blue-600 text-white' : 'bg-slate-100'}">Kandidat A</button>
            <button data-action="answer" data-key="sprechen_cand" data-val="B" class="px-3 py-1.5 rounded-lg text-xs font-bold ${cand === 'B' ? 'bg-blue-600 text-white' : 'bg-slate-100'}">Kandidat B</button>
          </div>
        </div>
        <div class="p-3 rounded-xl bg-amber-50 border font-bold text-sm mb-3">Mavzu: ${activePres.topic}</div>
        <div class="space-y-2.5">
          ${activePres.folien.map(f => `
            <div class="p-3 rounded-xl border bg-slate-50">
              <div class="flex justify-between items-center mb-1">
                <span class="font-bold text-xs text-blue-700">Folie ${f.num}: ${f.title}</span>
                <button data-action="speak" data-text="${encodeURIComponent(f.text)}" class="text-xs bg-slate-800 text-white px-2.5 py-1 rounded">🔊</button>
              </div>
              <p class="text-sm">${f.text}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
};
