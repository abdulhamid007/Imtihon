window.LesenModule = {
  render() {
    const S = window.AppState;
    const unit = S.getUnit();
    const teilKey = S.currentLesenTeil;
    const teil = unit.lesen[teilKey];
    const secKey = `e${unit.id}_lesen_${teilKey}`;
    const isChecked = !!S.checkedState[secKey];

    let score = 0;
    teil.questions.forEach(q => {
      if (S.userAnswers[`${secKey}_q${q.num}`] === q.answer) score++;
    });

    const teileTabs = ['teil1', 'teil2', 'teil3', 'teil4', 'teil5'].map((t, idx) => `
      <button data-action="set-lesen-teil" data-teil="${t}"
        class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold ${teilKey === t ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border hover:bg-slate-50'}">
        Teil ${idx + 1}
      </button>
    `).join('');

    const sentencesHtml = teil.sentences.map(s => {
      if (isChecked && s.q) {
        return `<p class="mb-2.5 leading-relaxed"><span class="evidence-underline"><span class="q-badge">[Savol ${s.q}]</span>${s.text}</span></p>`;
      }
      return `<p class="mb-2.5 leading-relaxed">${s.text}</p>`;
    }).join('');

    const questionsHtml = teil.questions.map(q => {
      const qKey = `${secKey}_q${q.num}`;
      const chosen = S.userAnswers[qKey];
      let optionsHtml = '';

      if (teilKey === 'teil1') {
        optionsHtml = ['Richtig', 'Falsch'].map(opt => `
          <button data-action="answer" data-key="${qKey}" data-val="${opt}"
            class="px-4 py-1.5 rounded-lg border text-sm font-semibold ${chosen === opt ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 hover:bg-slate-100'}">
            ${opt}
          </button>
        `).join('');
      } else if (teilKey === 'teil4') {
        optionsHtml = ['JA', 'NEIN'].map(opt => `
          <button data-action="answer" data-key="${qKey}" data-val="${opt}"
            class="px-5 py-1.5 rounded-lg border text-sm font-semibold ${chosen === opt ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 hover:bg-slate-100'}">
            ${opt}
          </button>
        `).join('');
      } else if (teilKey === 'teil3') {
        optionsHtml = `<div class="flex flex-wrap gap-1.5">` + q.options.map(opt => `
          <button data-action="answer" data-key="${qKey}" data-val="${opt}"
            class="w-9 h-9 rounded-lg border text-sm font-bold uppercase ${chosen === opt ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 hover:bg-slate-100'}">
            ${opt}
          </button>
        `).join('') + `</div>`;
      } else {
        optionsHtml = `<div class="flex flex-col gap-1.5 w-full">` + q.options.map(opt => {
          const letter = opt.charAt(0);
          return `
            <button data-action="answer" data-key="${qKey}" data-val="${letter}"
              class="text-left px-3 py-2 rounded-lg border text-sm ${chosen === letter ? 'bg-blue-600 text-white border-blue-600 font-semibold' : 'bg-slate-50 hover:bg-slate-100'}">
              ${opt}
            </button>
          `;
        }).join('') + `</div>`;
      }

      const feedbackHtml = isChecked ? `
        <div class="mt-2 p-2.5 rounded-lg text-xs ${chosen === q.answer ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-rose-50 text-rose-900 border border-rose-200'}">
          <strong>${chosen === q.answer ? '✅ To‘g‘ri!' : `❌ Xato! To‘g‘ri javob: ${q.answer}`}</strong><br/>
          <span>💡 Izoh: ${q.exp}</span>
        </div>
      ` : '';

      return `
        <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-3">
          <div class="font-bold text-sm mb-2.5">${q.num}. ${q.text}</div>
          <div class="flex flex-wrap gap-2">${optionsHtml}</div>
          ${feedbackHtml}
        </div>
      `;
    }).join('');

    return `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div class="flex flex-wrap gap-2">${teileTabs}</div>
        <div class="flex gap-2">
          <button data-action="check" data-sec="${secKey}" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg shadow">
            🔍 Tekshirish va Isbotini Chizish
          </button>
          <button data-action="reset" data-sec="${secKey}" data-prefix="${secKey}_" class="bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs sm:text-sm font-semibold px-3 py-2 rounded-lg">
            🔄 Tozalash
          </button>
        </div>
      </div>

      ${isChecked ? `
        <div class="mb-4 p-4 rounded-xl bg-emerald-900 text-white flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="font-bold text-base">Natija (${unit.title} — ${teilKey.toUpperCase()}): ${score} / ${teil.questions.length} ball</span>
            <p class="text-xs text-emerald-200">Matn ichida har bir javob olingan jumlaning tagiga yashil chiziq chizildi.</p>
          </div>
        </div>
      ` : ''}

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm h-fit lg:sticky lg:top-28">
          <h2 class="font-extrabold text-base text-slate-900 mb-1">${teil.title}</h2>
          <p class="text-xs text-slate-500 mb-4 pb-2 border-b">${teil.instruction}</p>
          <div class="text-sm text-slate-800">${sentencesHtml}</div>
        </div>
        <div>${questionsHtml}</div>
      </div>
    `;
  }
};
