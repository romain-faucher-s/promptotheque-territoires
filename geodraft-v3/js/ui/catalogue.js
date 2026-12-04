(function (GD) {
  "use strict";

  const { $, escapeHtml: esc } = GD.utils;

  let openKey = null;

  function promptRow(p) {
    const short = (p.content || "").slice(0, 100);
    return `
    <div class="prompt-row">
      <div class="prompt-row-title">${esc(p.title)}${p.official ? ' <span class="badge-official">Officiel</span>' : ""}</div>
      ${p.sousRubrique ? `<div class="mb-3"><span class="inspire-badge">${esc(p.sousRubrique)}</span></div>` : ""}
      <div class="prompt-row-preview">${esc(short)}${(p.content || "").length > 100 ? "…" : ""}</div>
      <div class="prompt-row-actions">
        <button class="btn btn-outline btn-sm" data-action="view" data-id="${esc(p.id)}">👁️ Voir</button>
        <button class="btn btn-outline btn-sm" data-action="copy" data-id="${esc(p.id)}">📋 Copier</button>
        ${GD.common.favButton(p.id)}
        ${GD.common.iaChip(p.ia)}
      </div>
    </div>`;
  }

  function card(key) {
    const lib = GD.store.all().filter((p) => p.rubrique === key);
    const sous = GD.theme.sousRubriques(key);
    const isOpen = openKey === key;
    const rows = lib.map(promptRow).join("") || `<div class="fs-72 muted pad-y">Aucun prompt dans cette rubrique.</div>`;
    return `
    <div class="cat-card">
      <div class="cat-head" data-action="catToggle" data-key="${esc(key)}">
        <span class="cat-icon">${GD.theme.icon(key)}</span>
        <div class="cat-title">${esc(GD.theme.label(key))}</div>
        <div class="cat-inspire">INSPIRE : ${sous.slice(0, 3).map(esc).join(" · ")}${sous.length > 3 ? ` · +${sous.length - 3}` : ""}</div>
        <div class="cat-sous">${sous.map((s) => `<span class="cat-sous-item">${esc(s)}</span>`).join("")}</div>
        <div class="cat-count">📝 ${GD.utils.plural(lib.length, "prompt")}${isFavCount(key) ? ` · ★ ${isFavCount(key)} favori(s)` : ""}</div>
      </div>
      <div class="cat-expand ${isOpen ? "open" : ""}">${rows}</div>
    </div>`;
  }

  function isFavCount(key) {
    const ids = new Set(GD.store.all().filter((p) => p.rubrique === key).map((p) => p.id));
    return GD.prefs.favorites().filter((id) => ids.has(id)).length;
  }

  function render() {
    const search = $("catSearch").value.toLowerCase();
    const visible = GD.THEME_ORDER.filter(
      (k) => !search || k.toLowerCase().includes(search) || GD.theme.sousRubriques(k).some((s) => s.toLowerCase().includes(search))
    );
    $("catStats").textContent = `${visible.length} / ${GD.THEME_ORDER.length} rubriques`;
    $("catGrid").innerHTML = visible.map(card).join("");
  }

  function init() {
    $("catSearch").addEventListener("input", GD.utils.debounce(render, 150));
    document.addEventListener("gd:change", render);
    document.addEventListener("gd:prefs", render);
    render();
  }

  GD.catalogue = {
    init,
    render,
    actions: {
      catToggle: (el) => {
        openKey = openKey === el.dataset.key ? null : el.dataset.key;
        render();
      },
    },
  };
})(window.GD = window.GD || {});
