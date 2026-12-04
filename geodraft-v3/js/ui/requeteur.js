(function (GD) {
  "use strict";

  const { $, escapeHtml: esc, showToast, openModal, closeModal, countChars } = GD.utils;
  const KEY_STORAGE = "ptqv2_openrouter_key";

  const EXAMPLES = [
    "analyser des parcelles agricoles PAC pour détecter les conflits ZAN",
    "croiser le PLU avec le cadastre pour identifier les zones à risque",
    "rédiger un procès-verbal d'infraction à la loi sur l'eau",
    "cartographier les corridors écologiques et proposer des mesures",
    "étudier la qualité de l'air et les émissions CO2 d'une commune",
    "géocoder un fichier Excel de communes sans coordonnées",
    "analyser les quartiers prioritaires QPV pour la rénovation urbaine",
    "évaluer la vulnérabilité forestière aux incendies",
    "optimiser le mix énergétique d'une commune de 10 000 habitants",
    "détecter les zones inondables pour un rapport de vigilance orange",
  ];

  const empty = (msg) => `<div class="conseil-empty">${msg}</div>`;

  function renderConseil() {
    const prompt = $("prompt").value.trim();
    $("btnSaveToLib").hidden = !prompt;
    const box = $("conseilIA");
    const found = GD.theme.detect(prompt);
    if (!found) {
      box.innerHTML = empty("Entrez une requête pour détecter le thème.");
      $("dotIA").className = "dot dot-wait";
      $("sttIA").textContent = "En attente…";
      return;
    }
    const key = found.match;
    const sous = GD.theme.sousRubriques(key);
    box.innerHTML = `
      <div class="verdict ia-v">
        <span class="verdict-icon">🤖</span>
        <div>
          <div class="verdict-main">${GD.theme.icon(key)} ${esc(GD.theme.label(key))}</div>
          <div class="verdict-sub">Thème détecté — score ${found.score}</div>
        </div>
      </div>
      <div class="sous-rubriques-box">
        <div class="sous-rubriques-title">📎 Sous-thèmes INSPIRE associés</div>
        <div class="sous-rubriques-list">${sous.map((s) => `<span class="inspire-badge">${esc(s)}</span>`).join("")}</div>
      </div>
      <div class="conseil-txt">💡 Utilisez les termes ci-dessus dans votre prompt pour affiner la détection.</div>`;
    $("dotIA").className = "dot dot-ok";
    $("sttIA").textContent = "Prêt";
  }

  async function askLive() {
    const apiKey = $("apiKey").value.trim();
    const prompt = $("prompt").value.trim();
    const model = $("openrouterModel").value;
    if (!apiKey) return showToast("⚠️ Renseignez votre clé API OpenRouter.", "warn");
    if (!prompt) return showToast("⚠️ Saisissez d'abord votre requête.", "warn");

    const btn = $("btnAskLiveAI");
    btn.disabled = true;
    $("aiLiveResponse").innerHTML = empty("⏳ Interrogation de l'IA…");
    try {
      const answer = await GD.ai.ask(apiKey, model, prompt);
      $("aiLiveResponse").innerHTML = `<div class="prompt-label">🤖 Réponse IA (${esc(model)})</div>
        <div class="conseil-txt pre-wrap">${esc(answer)}</div>`;
    } catch (e) {
      $("aiLiveResponse").innerHTML = `<div class="conseil-empty err-text">❌ Erreur : ${esc(e.message || String(e))}</div>`;
      showToast("❌ Échec de l'appel IA — vérifiez la clé et votre connexion.", "err");
    } finally {
      btn.disabled = false;
    }
  }

  function prefillModal() {
    const txt = $("prompt").value.trim();
    if (!txt) return showToast("⚠️ Aucun prompt.", "warn");
    $("ptqTitle").value = txt.slice(0, 60) + (txt.length > 60 ? "…" : "");
    $("ptqContent").value = txt;
    const found = GD.theme.detect(txt);
    if (found) {
      GD.common.fillRubriqueSelect($("ptqRubrique"), "-- Choisir --", found.match);
      GD.common.fillSousRubSelect($("ptqRubrique"), $("ptqSousRub"));
    }
    countChars($("ptqTitle"));
    countChars($("ptqContent"));
    openModal("modalAjout");
  }

  function clearPrompt() {
    $("prompt").value = "";
    renderConseil();
  }

  function init() {
    $("openrouterModel").innerHTML = GD.ai.MODELS.map((m) => `<option value="${esc(m.id)}">${esc(m.label)}</option>`).join("");
    const keyEl = $("apiKey");
    localStorage.removeItem(KEY_STORAGE);
    keyEl.value = sessionStorage.getItem(KEY_STORAGE) || "";
    keyEl.addEventListener("input", () => sessionStorage.setItem(KEY_STORAGE, keyEl.value.trim()));
    $("prompt").addEventListener("input", renderConseil);
    renderConseil();
  }

  GD.requeteur = {
    init,
    actions: {
      autoFill: () => {
        $("prompt").value = EXAMPLES[Math.floor(Math.random() * EXAMPLES.length)];
        renderConseil();
      },
      clearPrompt,
      askLive,
      openSaveModal: prefillModal,
    },
  };
})(window.GD = window.GD || {});
