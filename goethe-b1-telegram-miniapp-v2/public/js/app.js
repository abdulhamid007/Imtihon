window.AppMain = {
  init() {
    const S = window.AppState;
    S.initTelegram();

    const einheitSelect = document.getElementById("einheitSelect");
    window.EXAM_DATA.einheiten.forEach((e) => {
      const opt = document.createElement("option");
      opt.value = e.id;
      opt.textContent = `${e.title} - ${e.topic.slice(0, 26)}...`;
      einheitSelect.appendChild(opt);
    });

    einheitSelect.addEventListener("change", (ev) => {
      S.currentEinheitId = Number(ev.target.value);
      this.render();
    });

    document.getElementById("timerBtn").addEventListener("click", () => S.toggleTimer());

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.switchTab(btn.getAttribute("data-tab"));
      });
    });

    const appContainer = document.getElementById("appContainer");

    appContainer.addEventListener("click", (ev) => {
      const btn = ev.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.getAttribute("data-action");

      if (action === "set-lesen-teil") {
        S.currentLesenTeil = btn.getAttribute("data-teil");
        this.render();
      } else if (action === "set-hoeren-teil") {
        S.currentHoerenTeil = btn.getAttribute("data-teil");
        this.render();
      } else if (action === "answer") {
        S.userAnswers[btn.getAttribute("data-key")] = btn.getAttribute("data-val");
        this.render();
      } else if (action === "check") {
        S.checkedState[btn.getAttribute("data-sec")] = true;
        this.render();
      } else if (action === "toggle-check") {
        const sec = btn.getAttribute("data-sec");
        S.checkedState[sec] = !S.checkedState[sec];
        this.render();
      } else if (action === "reset") {
        const sec = btn.getAttribute("data-sec");
        const prefix = btn.getAttribute("data-prefix");
        S.checkedState[sec] = false;
        Object.keys(S.userAnswers).forEach((k) => {
          if (k.startsWith(prefix)) delete S.userAnswers[k];
        });
        this.render();
      } else if (action === "speak") {
        S.speakGerman(btn.getAttribute("data-text"));
      } else if (action === "generate-topic") {
        const inp = document.getElementById("customTopicInput");
        const val = inp ? inp.value.trim() : "";
        if (!val) return alert("Iltimos, mavzu nomini kiriting!");
        S.userAnswers.custom_topic = val;
        this.render();
      } else if (action === "delete-audio") {
        window.AdminModule.handleDelete(btn.getAttribute("data-e"), btn.getAttribute("data-t"));
      }
    });

    appContainer.addEventListener("input", (ev) => {
      const target = ev.target;
      if (target.hasAttribute("data-schreiben-key")) {
        const key = target.getAttribute("data-schreiben-key");
        const goal = Number(target.getAttribute("data-target"));
        const val = target.value;
        S.userAnswers[key] = val;
        const words = val.trim() ? val.trim().split(/\s+/).length : 0;
        const badge = document.getElementById(`badge_${key}`);
        if (badge) {
          badge.textContent = `So'zlar soni: ${words} / ~${goal} ta`;
          badge.className = `text-xs font-bold px-2.5 py-1 rounded-full ${words >= goal ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`;
        }
      } else if (target.id === "vocabSearchInput") {
        S.userAnswers.vocab_search = target.value;
        const grid = document.getElementById("vocabGrid");
        if (grid) grid.innerHTML = window.VocabModule.renderCards(target.value);
      }
    });

    appContainer.addEventListener("submit", (ev) => {
      if (ev.target && ev.target.id === "adminUploadForm") {
        ev.preventDefault();
        window.AdminModule.handleUpload(ev.target);
      }
    });

    S.fetchAudioManifest().finally(() => {
      this.switchTab(S.currentTab);
    });
  },

  switchTab(tab) {
    const S = window.AppState;
    S.currentTab = tab;
    document.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.remove("bg-blue-600", "text-white");
      if (b.getAttribute("data-tab") !== "admin") b.classList.add("text-slate-300");
    });
    const activeBtn = document.querySelector(`.tab-btn[data-tab="${tab}"]`);
    if (activeBtn) {
      activeBtn.classList.add("bg-blue-600", "text-white");
      activeBtn.classList.remove("text-slate-300");
    }
    S.setTimerForTab(tab);
    this.render();
  },

  render() {
    const tab = window.AppState.currentTab;
    const container = document.getElementById("appContainer");
    if (tab === "lesen") container.innerHTML = window.LesenModule.render();
    else if (tab === "hoeren") container.innerHTML = window.HoerenModule.render();
    else if (tab === "schreiben") container.innerHTML = window.SchreibenModule.render();
    else if (tab === "sprechen") container.innerHTML = window.SprechenModule.render();
    else if (tab === "vocab") container.innerHTML = window.VocabModule.render();
    else if (tab === "admin") container.innerHTML = window.AdminModule.render();
  }
};

document.addEventListener("DOMContentLoaded", () => window.AppMain.init());
