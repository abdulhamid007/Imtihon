window.HoerenModule = {
  render() {
    const S = window.AppState;
    const unit = S.getUnit();
    const teilKey = S.currentHoerenTeil;
    const teil = unit.hoeren[teilKey];
    const secKey = `e${unit.id}_hoeren_${teilKey}`;
    const isChecked = !!S.checkedState[secKey];
    const teilNum = teilKey.replace('teil', '');
    const audioEntry = S.audioManifest[`e${unit.id}_t${teilNum}`];

    let score = 0;
    teil.questions.forEach(q => {
      if (S.userAnswers[`${secKey}_q${q.num}`] === q.answer) score++;
    });

    const teileTabs = ['teil1', 'teil2', 'teil3', 'teil4'].map((t, idx) => `
      <button data-action="set-hoeren-teil" data-teil="${t}"
        class="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold ${teilKey === t ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border hover:bg-slate-50'}">
        Hören Teil ${idx + 1}
      </button>
    `).join('');

    const audioPlayerHtml = audioEntry ? `
      <div class="bg-emerald-50 border border-emerald-200 p-4 rounded-xl mb-4">
        <div class="text-xs font-bold text-emerald-800 mb-1.5">🎵 Admin yuklagan rasmiy audio: ${audioEntry.filename}</div>
        <audio controls class="w-full" src="${audioEntry.url}"></audio>
      </div>
    ` : `
      <div class="bg-amber-50 border border-amber-200 p-4 rounded-xl mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div class="text-xs font-bold text-amber-900">🔊 Audio hali Admin Paneldan yuklanmagan</div>
          <p class="text-xs text-amber-700">Nemischa TTS ovozli o‘qishdan foydalanishingiz yoki Admin Paneldan MP3 yuklashingiz mumkin.</p>
        </div>
        <button data-action="speak" data-text="${encodeURIComponent(teil.script)}" class="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-4 py-2 rounded-lg">
          ▶ Matnni Nemischa Tinglash (TTS)
        </button>
      </div>
    `;

    const questionsHtml = teil.questions.map(q => {
      const qKey = `${secKey}_q${q.num}`;
      const chosen = S.userAnswers[qKey];
      let opts = '';
      if (q.type === 'rf') {
        opts = ['Richtig', 'Falsch'].map(opt => `
          <button data-action="answer" data-key="${qKey}" data-val="${opt}"
            class="px-4 py-1.5 rounded-lg border text-sm font-semibold ${chosen === opt ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 hover:bg-slate-100'}">
            ${opt}
          </button>
        `).join('');
      } else {
        opts = `<div class="flex flex-col gap-1.5 w-full">` + q.options.map(opt => {
          const val = opt.charAt(0);
          return `
            <button data-action="answer" data-key="${qKey}" data-val="${val}"
              class="text-left px-3 py-2 rounded-lg border text-sm ${chosen === val ? 'bg-blue-600 text-white border-blue-600 font-semibold' : 'bg-slate-50 hover:bg-slate-100'}">
              ${opt}
            </button>
          `;
        }).join('') + `</div>`;
      }

      const fb = isChecked ? `
        <div class="mt-2 p-2.5 rounded-lg text-xs ${chosen === q.answer ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-rose-50 text-rose-900 border border-rose-200'}">
          <strong>${chosen === q.answer ? '✅ To‘g‘ri!' : `❌ Xato! To‘g‘ri javob: ${q.answer}`}</strong> — ${q.exp}
        </div>
      ` : '';

      return `
        <div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-3">
          <div class="font-bold text-sm mb-2.5">${q.num}. ${q.text}</div>
          <div class="flex flex-wrap gap-2">${opts}</div>
          ${fb}
        </div>
      `;
    }).join('');

    return `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div class="flex flex-wrap gap-2">${teileTabs}</div>
        <div class="flex gap-2">
          <button data-action="check" data-sec="${secKey}" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg">
            ✅ Hören Javoblarini Tekshirish
          </button>
          <button data-action="reset" data-sec="${secKey}" data-prefix="${secKey}_" class="bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs sm:text-sm font-semibold px-3 py-2 rounded-lg">
            🔄 Tozalash
          </button>
        </div>
      </div>

      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm mb-4">
        <h2 class="font-extrabold text-base mb-2">${teil.title}</h2>
        ${audioPlayerHtml}
        ${isChecked ? `
          <div class="p-3 rounded-xl bg-slate-900 text-slate-100 text-xs leading-relaxed">
            <div class="font-bold text-emerald-400 mb-1">📜 Audio Transkript (Natija: ${score} / ${teil.questions.length}):</div>
            ${teil.script}
          </div>
        ` : ''}
      </div>

      <div>${questionsHtml}</div>
    `;
  }
};
