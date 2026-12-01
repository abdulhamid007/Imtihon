window.SprechenModule = {
  render() {
    const S = window.AppState;
    const unit = S.getUnit();
    const sp = unit.sprechen;
    const cand = S.userAnswers['sprechen_cand'] || 'A';
    const customTopic = S.userAnswers['custom_topic'] || '';
    const activePres = cand === 'A' ? sp.teil2A : sp.teil2B;

    const customFolien = customTopic ? [
      { num: 1, title: "Folie 1: Vorstellung & Aufbau", text: `Guten Tag! Ich möchte heute über das Thema „${customTopic}“ sprechen. Zuerst berichte ich von meinen Erfahrungen, dann über die Situation in Usbekistan, danach nenne ich Vor- und Nachteile und zum Schluss meine eigene Meinung.` },
      { num: 2, title: "Folie 2: Meine persönlichen Erfahrungen", text: `Ich persönlich beschäftige mich oft mit dem Thema „${customTopic}“. In meinem Alltag spielt das eine wichtige Rolle, weil ich damit schon viele positive und interessante Erfahrungen gemacht habe.` },
      { num: 3, title: "Folie 3: Situation in meinem Heimatland", text: `In meinem Heimatland Usbekistan ist „${customTopic}“ heutzutage ein sehr aktuelles Thema. Besonders junge Leute und Familien interessieren sich sehr dafür.` },
      { num: 4, title: "Folie 4: Vor- und Nachteile & Meine Meinung", text: `Einerseits bietet „${customTopic}“ viele Vorteile und erleichtert das Leben. Andererseits gibt es auch einige Nachteile und Risiken, auf die man achten muss. Meiner Meinung nach überwiegen jedoch die Vorteile.` },
      { num: 5, title: "Folie 5: Abschluss & Dank", text: `Damit bin ich am Ende meiner Präsentation. Vielen Dank für Ihre Aufmerksamkeit! Haben Sie noch Fragen dazu?` }
    ] : null;

    return `
      <!-- Custom Mavzu Generator -->
      <div class="bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-5 rounded-2xl shadow-md mb-5">
        <h2 class="font-extrabold text-base sm:text-lg mb-1">🗣️ Istalgan Mavzuga Tayyor 5 Slaydli Taqdimot Generator</h2>
        <p class="text-xs text-indigo-200 mb-3">Imtihonda tushadigan istalgan mavzuni yozing — tizim sizga Goethe B1 standartida 5 ta Folie tayyorlab beradi:</p>
        <div class="flex flex-col sm:flex-row gap-2">
          <input id="customTopicInput" value="${customTopic.replace(/"/g, '&quot;')}" type="text"
            placeholder="Masalan: Wasser sparen / Brauchen Kinder ein Handy? / Autofreie Innenstadt..."
            class="flex-1 px-3.5 py-2 rounded-xl text-slate-900 text-sm font-medium focus:outline-none" />
          <button data-action="generate-topic" class="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm px-5 py-2 rounded-xl">
            ✨ Reja Tuzish
          </button>
        </div>
        ${customFolien ? `
          <div class="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            ${customFolien.map(f => `
              <div class="bg-white/10 border border-white/15 p-3.5 rounded-xl">
                <div class="flex justify-between items-center mb-1">
                  <span class="text-xs font-bold text-amber-300">${f.title}</span>
                  <button data-action="speak" data-text="${encodeURIComponent(f.text)}" class="text-xs bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded">🔊 Tinglash</button>
                </div>
                <p class="text-xs sm:text-sm text-slate-100 leading-relaxed">${f.text}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Teil 1: Gemeinsam etwas planen -->
      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm mb-5">
        <h3 class="font-extrabold text-base text-slate-900 mb-2">${sp.teil1.title}</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-slate-50 p-4 rounded-xl border">
            <div class="text-xs font-bold text-slate-500 uppercase mb-2">Muhokama nuqtalari (Leitpunkte):</div>
            <ul class="list-disc pl-5 text-sm space-y-1.5 text-slate-800">
              ${sp.teil1.points.map(pt => `<li>${pt}</li>`).join('')}
            </ul>
          </div>
          <div class="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
            <div class="text-xs font-bold text-emerald-800 uppercase mb-2">Ravon gapirish uchun tayyor iboralar (Redemittel):</div>
            <ul class="space-y-2 text-sm text-emerald-950">
              ${sp.teil1.phrases.map(ph => `
                <li class="flex items-start justify-between gap-2 bg-white p-2 rounded-lg border border-emerald-100">
                  <span>${ph}</span>
                  <button data-action="speak" data-text="${encodeURIComponent(ph)}" class="text-xs bg-emerald-600 text-white px-2 py-0.5 rounded shrink-0">🔊</button>
                </li>
              `).join('')}
            </ul>
          </div>
        </div>
      </div>

      <!-- Teil 2 & Teil 3 -->
      <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 class="font-extrabold text-base">Teil 2: Ein Thema präsentieren (${unit.title})</h3>
          <div class="flex gap-2">
            <button data-action="answer" data-key="sprechen_cand" data-val="A" class="px-3.5 py-1.5 rounded-lg text-xs font-bold ${cand === 'A' ? 'bg-blue-600 text-white' : 'bg-slate-100'}">Kandidat A</button>
            <button data-action="answer" data-key="sprechen_cand" data-val="B" class="px-3.5 py-1.5 rounded-lg text-xs font-bold ${cand === 'B' ? 'bg-blue-600 text-white' : 'bg-slate-100'}">Kandidat B</button>
          </div>
        </div>
        <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 font-bold text-sm text-amber-950 mb-4">
          Mavzu: ${activePres.topic}
        </div>
        <div class="space-y-3">
          ${activePres.folien.map(f => `
            <div class="p-4 rounded-xl border border-slate-200 bg-slate-50">
              <div class="flex justify-between items-center mb-1">
                <span class="font-bold text-xs text-blue-700">Folie ${f.num}: ${f.title}</span>
                <button data-action="speak" data-text="${encodeURIComponent(f.text)}" class="text-xs bg-slate-800 text-white px-2.5 py-1 rounded-lg">🔊 Talaffuz</button>
              </div>
              <p class="text-sm text-slate-800 leading-relaxed">${f.text}</p>
            </div>
          `).join('')}
        </div>

        <div class="mt-5 p-4 rounded-xl bg-indigo-50 border border-indigo-200">
          <h4 class="font-bold text-sm text-indigo-950 mb-1.5">Teil 3: Über ein Thema sprechen (Sherikning taqdimotiga fikr va savol berish)</h4>
          <p class="text-xs text-indigo-900 mb-2">• <strong>Fikr bildirish (Rückmeldung):</strong> „Deine Präsentation hat mir sehr gut gefallen, besonders deine persönlichen Erfahrungen fand ich sehr interessant.“</p>
          <p class="text-xs text-indigo-900">• <strong>Savol berish (Frage stellen):</strong> „Ich habe noch eine Frage an dich: Wie oft nutzt du das selbst im Alltag?“</p>
        </div>
      </div>
    `;
  }
};
