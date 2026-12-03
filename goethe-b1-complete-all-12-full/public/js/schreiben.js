window.SchreibenModule = {
  render() {
    const S = window.AppState;
    const unit = S.getUnit();
    const s = unit.schreiben;
    const tasks = [
      { key: 'aufgabe1', data: s.aufgabe1, target: 80 },
      { key: 'aufgabe2', data: s.aufgabe2, target: 80 },
      { key: 'aufgabe3', data: s.aufgabe3, target: 40 }
    ];

    return `
      <div class="space-y-4">
        ${tasks.map(t => {
          const txtKey = `e${unit.id}_schreiben_${t.key}`;
          const val = S.userAnswers[txtKey] || '';
          const words = val.trim() ? val.trim().split(/\s+/).length : 0;
          const showModel = !!S.checkedState[txtKey];
          return `
            <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
              <div class="flex justify-between items-center gap-2 mb-2">
                <h3 class="font-extrabold text-sm sm:text-base">${t.data.title}</h3>
                <span id="badge_${txtKey}" class="text-xs font-bold px-2.5 py-1 rounded-full ${words >= t.target ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                  ${words} / ~${t.target} so'z
                </span>
              </div>
              <p class="text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border mb-3">${t.data.prompt}</p>
              <textarea data-schreiben-key="${txtKey}" data-target="${t.target}" rows="4"
                class="w-full p-3 border rounded-xl text-sm">${val}</textarea>
              <button data-action="toggle-check" data-sec="${txtKey}" class="mt-2 bg-slate-900 text-white text-xs font-bold px-3.5 py-2 rounded-lg">
                ${showModel ? '🙈 Yashirish' : '💡 Namuna javob'}
              </button>
              ${showModel ? `<div class="mt-3 p-3 rounded-xl bg-emerald-50 border text-sm whitespace-pre-line">${t.data.model}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
};
