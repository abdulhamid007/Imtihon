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

    const phrases = [
      'Lieber / Liebe ...',
      'Sehr geehrte Damen und Herren,',
      'Ich schreibe dir, weil ...',
      'Meiner Meinung nach ...',
      'Einerseits ..., andererseits ...',
      'Ich möchte mich herzlich entschuldigen, dass ...',
      'Viele Grüße',
      'Mit freundlichen Grüßen'
    ];

    return `
      <div class="bg-blue-50 border border-blue-200 p-4 rounded-xl mb-5 text-xs sm:text-sm text-blue-900">
        <strong>✍️ Schreiben Yordamchi Iboralar (Redemittel):</strong>
        <div class="flex flex-wrap gap-1.5 mt-2">
          ${phrases.map(p => `<span class="bg-white border border-blue-200 px-2.5 py-1 rounded-md font-medium text-xs">${p}</span>`).join('')}
        </div>
      </div>

      <div class="space-y-5">
        ${tasks.map(t => {
          const txtKey = `e${unit.id}_schreiben_${t.key}`;
          const val = S.userAnswers[txtKey] || '';
          const words = val.trim() ? val.trim().split(/\s+/).length : 0;
          const showModel = !!S.checkedState[txtKey];
          return `
            <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div class="flex flex-wrap justify-between items-center gap-2 mb-2">
                <h3 class="font-extrabold text-base">${t.data.title}</h3>
                <span id="badge_${txtKey}" class="text-xs font-bold px-2.5 py-1 rounded-full ${words >= t.target ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}">
                  So'zlar soni: ${words} / ~${t.target} ta
                </span>
              </div>
              <pre class="whitespace-pre-wrap font-sans text-sm text-slate-700 bg-slate-50 p-3 rounded-xl border mb-3">${t.data.prompt}</pre>
              <textarea data-schreiben-key="${txtKey}" data-target="${t.target}" rows="5"
                placeholder="Matningizni nemis tilida shu yerga yozing..."
                class="w-full p-3 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none">${val}</textarea>
              <div class="flex justify-end items-center mt-2">
                <button data-action="toggle-check" data-sec="${txtKey}"
                  class="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3.5 py-2 rounded-lg">
                  ${showModel ? '🙈 Namuna javobni yashirish' : '💡 Namuna javobni ko‘rish (Musterlösung)'}
                </button>
              </div>
              ${showModel ? `
                <div class="mt-3 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-950 whitespace-pre-line">
                  <div class="font-bold text-xs text-emerald-800 mb-1">✅ Namuna Javob:</div>
                  ${t.data.model}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }
};
