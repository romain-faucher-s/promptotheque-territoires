(function (GD) {
  "use strict";

  const { $, escapeHtml: esc, formatDate, plural } = GD.utils;

  const ALL = () => GD.store.all();

  function kpi(value, labelText, tone = "", hint = "") {
    return `<div class="kpi ${tone}"><div class="kpi-val">${value}</div><div class="kpi-lbl">${labelText}</div>${hint ? `<div class="kpi-hint">${hint}</div>` : ""}</div>`;
  }

  function bar(labelText, value, max, tone = "") {
    const pct = max ? Math.round((value / max) * 100) : 0;
    return `<div class="bar-row"><span class="bar-lbl">${esc(labelText)}</span><span class="bar-track"><span class="bar-fill ${tone}" style="width:${pct}%"></span></span><span class="bar-val">${value}</span></div>`;
  }

  function renderKpis() {
    const lib = ALL();
    const official = lib.filter((p) => p.official).length;
    const user = lib.length - official;
    const uses = lib.reduce((s, p) => s + (p.uses || 0), 0);
    const avg = lib.length ? (lib.reduce((s, p) => s + (p.stars || 0), 0) / lib.length).toFixed(1) : "—";
    const favs = GD.prefs.favorites().length;
    const covered = new Set(lib.filter((p) => p.uses > 0 || !p.official).map((p) => p.rubrique)).size;
    $("dashKpis").innerHTML = [
      kpi(lib.length, "Prompts", "", `${official} officiels · ${user} contributeurs`),
      kpi(GD.THEME_ORDER.length, "Rubriques INSPIRE", "kpi-web", `${covered} rubriques enrichies`),
      kpi(uses, "Utilisations", "kpi-gold", "copies et consultations"),
      kpi(`${avg}⭐`, "Note moyenne", "kpi-pink", "sur 5"),
      kpi(favs, "Favoris", "kpi-ok", GD.prefs.currentUser()),
    ].join("");
  }

  function renderTop() {
    const lib = ALL().filter((p) => p.uses > 0).sort((a, b) => b.uses - a.uses).slice(0, 6);
    $("dashTop").innerHTML = lib.length
      ? lib.map((p) => bar(`${GD.theme.icon(p.rubrique)} ${p.title}`, p.uses, lib[0].uses, "bar-gold")).join("")
      : `<div class="empty-note">Aucune utilisation enregistrée pour l'instant.</div>`;

    const byRub = GD.THEME_ORDER.map((k) => ({ k, n: ALL().filter((p) => p.rubrique === k).length + GD.prefs.favorites().filter((id) => GD.store.find(id)?.rubrique === k).length })).sort((a, b) => b.n - a.n);
    const max = Math.max(1, ...byRub.map((r) => r.n));
    $("dashRubriques").innerHTML = byRub.slice(0, 8).map((r) => bar(GD.theme.label(r.k), r.n, max, "bar-pri")).join("");
  }

  function renderFavorites() {
    const favs = GD.prefs.favorites().map((id) => GD.store.find(id)).filter(Boolean);
    $("dashFavorites").innerHTML = favs.length
      ? favs.map((p) => miniCard(p, true)).join("")
      : `<div class="empty-note">Aucun favori. Cliquez sur ☆ dans une carte pour épingler un prompt.</div>`;
  }

  function renderHistory() {
    const hist = GD.prefs.history();
    $("dashHistory").innerHTML = hist.length
      ? hist.slice(0, 8).map((h) => {
          const p = GD.store.find(h.id);
          return `<div class="hist-row">
            <span class="hist-icon">🕘</span>
            <span class="hist-title">${esc(h.title)}</span>
            <span class="hist-date">${formatDate(h.at)}</span>
            ${p ? `<button class="btn-icon" title="Revoir" data-action="view" data-id="${esc(p.id)}">👁️</button>` : ""}
          </div>`;
        }).join("")
      : `<div class="empty-note">Historique vide. Les prompts consultés apparaîtront ici.</div>`;
  }

  function miniCard(p, withFav) {
    return `<div class="mini-card">
      <div class="mini-head">
        <span class="mini-title">${GD.theme.icon(p.rubrique)} ${esc(p.title)}</span>
        ${withFav ? GD.common.favButton(p.id) : ""}
      </div>
      <div class="mini-meta">
        <span class="chip-rub">${esc(GD.theme.label(p.rubrique))}</span>
        ${p.sousRubrique ? `<span class="inspire-badge">${esc(p.sousRubrique)}</span>` : ""}
        ${p.uses > 0 ? `<span class="chip-uses">🚀 ${p.uses}</span>` : ""}
      </div>
      <div class="mini-actions">
        <button class="btn btn-outline btn-sm" data-action="view" data-id="${esc(p.id)}">👁️ Voir</button>
        <button class="btn btn-outline btn-sm" data-action="copy" data-id="${esc(p.id)}">📋 Copier</button>
      </div>
    </div>`;
  }

  function render() {
    renderKpis();
    renderTop();
    renderFavorites();
    renderHistory();
  }

  function init() {
    document.addEventListener("gd:change", render);
    document.addEventListener("gd:prefs", render);
  }

  GD.dashboard = {
    init,
    render,
    actions: {
      historyClear: () => {
        GD.prefs.clearHistory();
        GD.utils.showToast("🕘 Historique effacé.", "warn");
      },
      userSave: () => {
        GD.prefs.setUser($("userName").value);
        GD.utils.showToast(`👤 Profil : ${GD.prefs.currentUser()}`);
      },
    },
  };
})(window.GD = window.GD || {});
