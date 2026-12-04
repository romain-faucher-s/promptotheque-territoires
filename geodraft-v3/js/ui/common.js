(function (GD) {
  "use strict";

  const { $, escapeHtml: esc, showToast, openModal, closeModal, copyText, countChars } = GD.utils;

  const QUICK_TAGS = ["QGIS", "PLU", "ZAN", "Lambert 93", "GeoPackage", "CSV", "DDT", "DREAL", "OFB", "IGN", "INSEE", "EPCI", "IRIS", "PAC"];

  const isFav = (id) => GD.prefs.favorites().includes(id);

  function switchTab(tab) {
    document.querySelectorAll(".tab-pane").forEach((p) => p.classList.toggle("active", p.id === tab));
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    if (tab === "tab-dashboard") GD.dashboard.render();
    if (tab === "tab-catalogue") GD.catalogue.render();
    if (tab === "tab-liste") GD.list.render();
    if (tab === "tab-admin") GD.admin.lock();
  }

  function applyTheme() {
    const light = GD.prefs.theme() === "light";
    document.body.classList.toggle("light", light);
    const btn = $("themeToggle");
    if (btn) {
      btn.textContent = light ? "🌙 Sombre" : "☀️ Clair";
      btn.title = light ? "Passer en mode sombre" : "Passer en mode clair";
    }
  }

  function refreshBadge() {
    $("ptqCountBadge").textContent = `Promptothèque : ${GD.store.all().length} prompt(s) dont ${GD.BUILTIN_PROMPTS.length} officiels`;
  }

  function renderUser() {
    $("userName").value = GD.prefs.currentUser();
    $("userProfiles").innerHTML = GD.prefs.profiles().map((p) => `<option value="${esc(p)}"></option>`).join("");
  }

  function fillRubriqueSelect(select, placeholder, selected = "") {
    select.innerHTML =
      `<option value="">${esc(placeholder)}</option>` +
      GD.THEME_ORDER.map((k) => `<option value="${k}">${esc(GD.theme.label(k))}</option>`).join("");
    select.value = selected;
  }

  /* Sous-rubriques dépendantes de la rubrique choisie. */
  function fillSousRubSelect(rubriqueSelect, sousSelect, selected = "") {
    const list = GD.theme.sousRubriques(rubriqueSelect.value);
    sousSelect.innerHTML =
      `<option value="">-- Optionnel --</option>` + list.map((s) => `<option value="${esc(s)}">${esc(s)}</option>`).join("");
    sousSelect.value = list.includes(selected) ? selected : "";
  }

  function fillQuickTags(container, target) {
    container.innerHTML = QUICK_TAGS.map(
      (tag) => `<span class="field-tag" data-action="addTag" data-target="${esc(target)}" data-tag="${esc(tag)}">${esc(tag)}</span>`
    ).join("");
  }

  function addTag(el) {
    const input = $(el.dataset.target);
    const tags = input.value.split(",").map((t) => t.trim()).filter(Boolean);
    if (!tags.includes(el.dataset.tag)) {
      tags.push(el.dataset.tag);
      input.value = tags.join(", ");
    }
  }

  const iaChip = (ia) => (ia ? `<span class="chip-ia">${esc(ia)}</span>` : "");
  const favButton = (id) =>
    `<button class="btn-icon ${isFav(id) ? "fav-on" : ""}" title="Favori" data-action="fav" data-id="${esc(id)}">${isFav(id) ? "★" : "☆"}</button>`;

  function recordVisit(p) {
    GD.prefs.pushHistory({ id: p.id, title: p.title, rubrique: p.rubrique });
    if (!GD.store.isOfficial(p.id)) GD.store.use(p.id);
  }

  /* Fiche détaillée d'un prompt (partagée par le catalogue, la liste et l'admin). */
  function viewPrompt(id) {
    const p = GD.store.find(id);
    if (!p) return;
    recordVisit(p);
    const lien = GD.theme.iaUrl(p.ia);
    $("viewTitle").textContent = p.title;
    $("viewBody").innerHTML = `
      <div class="mb-10">
        <span class="chip-rub">${esc(GD.theme.label(p.rubrique))}</span>
        ${p.sousRubrique ? `<span class="inspire-badge">INSPIRE : ${esc(p.sousRubrique)}</span>` : ""}
        ${iaChip(p.ia)}
        ${p.author ? `<span class="chip-author">👤 ${esc(p.author)}</span>` : ""}
      </div>
      ${p.source ? `<div class="fs-72 muted mb-8">📎 ${esc(p.source)}</div>` : ""}
      <div class="prompt-label">📝 Prompt complet</div>
      <div class="prompt-preview">${esc(p.content)}</div>
      <div class="row mt-12">
        <button class="btn btn-outline btn-sm" data-action="copy" data-id="${esc(id)}">📋 Copier le prompt</button>
        ${favButton(id)}
        ${lien ? `<a class="btn btn-gold btn-sm" href="${esc(lien)}" target="_blank" rel="noopener noreferrer">🚀 Ouvrir ${esc(p.ia)}</a>` : ""}
      </div>`;
    openModal("modalView");
  }

  function copyPrompt(id) {
    const p = GD.store.find(id);
    if (!p) return;
    GD.prefs.pushHistory({ id: p.id, title: p.title, rubrique: p.rubrique });
    copyText(p.content);
  }

  function toggleFav(id) {
    const on = GD.prefs.toggleFavorite(id);
    showToast(on ? "★ Ajouté aux favoris" : "☆ Retiré des favoris");
  }

  function init() {
    document.querySelectorAll("select[data-ia-select]").forEach((select) => {
      select.innerHTML =
        `<option value="">${esc(select.dataset.iaSelect || "Non précisé")}</option>` +
        GD.theme.IA_LIST.map((ia) => `<option>${esc(ia)}</option>`).join("");
    });
    fillRubriqueSelect($("ptqRubrique"), "-- Choisir --");
    fillRubriqueSelect($("cRubrique"), "-- Choisir --");
    fillRubriqueSelect($("editRubrique"), "-- Choisir --");
    fillRubriqueSelect($("adminFilterRub"), "Toutes rubriques");
    fillQuickTags($("quickTagsModal"), "ptqTags");
    fillQuickTags($("cQuickTags"), "cTags");
    $("ptqRubrique").addEventListener("change", () => fillSousRubSelect($("ptqRubrique"), $("ptqSousRub")));
    $("cRubrique").addEventListener("change", () => fillSousRubSelect($("cRubrique"), $("cSousRub")));
    $("editRubrique").addEventListener("change", () => fillSousRubSelect($("editRubrique"), $("editSousRub")));
    $("userName").addEventListener("change", (e) => GD.prefs.setUser(e.target.value));
    $("themeToggle").addEventListener("click", () => GD.prefs.setTheme(GD.prefs.theme() === "light" ? "dark" : "light"));
    document.addEventListener("gd:change", refreshBadge);
    document.addEventListener("gd:prefs", renderUser);
    applyTheme();
    renderUser();
    refreshBadge();
  }

  GD.common = {
    init,
    switchTab,
    applyTheme,
    refreshBadge,
    fillRubriqueSelect,
    fillSousRubSelect,
    isFav,
    favButton,
    iaChip,
    actions: {
      tab: (el) => switchTab(el.dataset.tab),
      closeModal: (el) => closeModal(el.dataset.modal),
      copyTarget: (el) => copyText($(el.dataset.target).textContent),
      addTag,
      view: (el) => viewPrompt(el.dataset.id),
      copy: (el) => copyPrompt(el.dataset.id),
      fav: (el) => toggleFav(el.dataset.id),
    },
  };
})(window.GD = window.GD || {});
