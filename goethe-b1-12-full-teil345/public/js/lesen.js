window.LesenModule = {
  render() {
    const S = window.AppState, unit = S.getUnit(), teilKey = S.currentLesenTeil, teil = unit.lesen[teilKey];
    const secKey = `e${unit.id}_lesen_${teilKey}`, isChecked = !!S.checkedState[secKey];
    let score = 0; teil.questions.forEach(q => { if (S.userAnswers[`${secKey}_q${q.num}`] === q.answer) score++; });
    const teileTabs = ['teil1','teil2','teil3','teil4','teil5'].map((t, i) => `<button data-action="set-lesen-teil" data-teil="${t}" class="px-3 py-1.5 rounded-lg text-xs font-bold ${teilKey===t?'bg-slate-900 text-white':'bg-white text-slate-700 border'}">Teil ${i+1}</button>`).join('');
    const sentencesHtml = teil.sentences.map(s => isChecked && s.q ? `<p class="mb-2.5 leading-relaxed"><span class="evidence-underline"><span class="q-badge">[Savol ${s.q}]</span>${s.text}</span></p>` : `<p class="mb-2.5 leading-relaxed">${s.text}</p>`).join('');
    const questionsHtml = teil.questions.map(q => {
      const qKey = `${secKey}_q${q.num}`, chosen = S.userAnswers[qKey];
      let opts = '';
      if (teilKey === 'teil1') opts = ['Richtig','Falsch'].map(o => `<button data-action="answer" data-key="${qKey}" data-val="${o}" class="px-4 py-1.5 rounded-lg border text-sm font-semibold ${chosen===o?'bg-blue-600 text-white border-blue-600':'bg-slate-50'}">${o}</button>`).join('');
      else if (teilKey === 'teil4') opts = ['JA','NEIN'].map(o => `<button data-action="answer" data-key="${qKey}" data-val="${o}" class="px-5 py-1.5 rounded-lg border text-sm font-semibold ${chosen===o?'bg-blue-600 text-white border-blue-600':'bg-slate-50'}">${o}</button>`).join('');
      else if (teilKey === 'teil3') opts = `<div class="flex flex-wrap gap-1.5">` + q.options.map(o => `<button data-action="answer" data-key="${qKey}" data-val="${o}" class="w-9 h-9 rounded-lg border text-sm font-bold uppercase ${chosen===o?'bg-blue-600 text-white border-blue-600':'bg-slate-50'}">${o}</button>`).join('') + `</div>`;
      else opts = `<div class="flex flex-col gap-1.5 w-full">` + q.options.map(o => { const l = o.charAt(0); return `<button data-action="answer" data-key="${qKey}" data-val="${l}" class="text-left px-3 py-2 rounded-lg border text-sm ${chosen===l?'bg-blue-600 text-white border-blue-600 font-semibold':'bg-slate-50'}">${o}</button>`; }).join('') + `</div>`;
      const fb = isChecked ? `<div class="mt-2 p-2.5 rounded-lg text-xs ${chosen===q.answer?'bg-emerald-50 text-emerald-900 border border-emerald-200':'bg-rose-50 text-rose-900 border border-rose-200'}"><strong>${chosen===q.answer?'✅ To‘g‘ri!':`❌ Xato! Javob: ${q.answer}`}</strong> — ${q.exp}</div>` : '';
      return `<div class="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-3"><div class="font-bold text-sm mb-2.5">${q.num}. ${q.text}</div><div class="flex flex-wrap gap-2">${opts}</div>${fb}</div>`;
    }).join('');
    return `<div class="flex flex-wrap items-center justify-between gap-2 mb-4"><div class="flex flex-wrap gap-2">${teileTabs}</div><div class="flex gap-2"><button data-action="check" data-sec="${secKey}" class="bg-emerald-600 text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-lg">🔍 Tekshirish va Isbotini Chizish</button><button data-action="reset" data-sec="${secKey}" data-prefix="${secKey}_" class="bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold px-3 py-2 rounded-lg">🔄 Tozalash</button></div></div>${isChecked?`<div class="mb-4 p-3.5 rounded-xl bg-emerald-900 text-white font-bold text-sm">Natija (${unit.title} — ${teilKey.toUpperCase()}): ${score} / ${teil.questions.length} ball</div>`:''}<div class="grid grid-cols-1 lg:grid-cols-2 gap-5"><div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm h-fit"><h2 class="font-extrabold text-base mb-1">${teil.title}</h2><p class="text-xs text-slate-500 mb-3 pb-2 border-b">${teil.instruction}</p><div class="text-sm text-slate-800">${sentencesHtml}</div></div><div>${questionsHtml}</div></div>`;
  }
};
