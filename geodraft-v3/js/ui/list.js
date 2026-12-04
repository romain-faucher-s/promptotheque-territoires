(function (GD) {
  "use strict";

  const { $, escapeHtml: esc, formatDate } = GD.utils;

  let rubFilter = "";
  let favOnly = false;

  const SORTS = {
    date: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    alpha: (a, b) => a.title.localeCompare(b.title),
    uses: (a, b) => b.uses - a.uses,
    stars: (a, b) => b.stars - a.stars,
  };

  function filtered() {
    const search = $("ptqSearch").value.toLowerCase();
    const ia = $("ptqFilterIA").value;
    const favs = GD.prefs.favorites();
    return GD.store
      .all()
      .filter((p) => {
        const text = `${p.title} ${p.content} ${p.tags}`.toLowerCase();
        return (
          (!search || text.includes(search)) &&
          (!rubFilter || p.rubrique === rubFilter) &&
          (!ia || p.ia === ia) &&
          (!favOnly || favs.includes(p.id))
        );
      })
      .sort(SORTS[$("ptqSort").value] || SORTS.date);
  }

  function starsRow(p) {
    return [1, 2, 3, 4, 5]
      .map((n) => `<span class="ptq-star ${p.stars >= n ? "active" : ""}" data-action="rate" data-id="${esc(p.id)}" data-n="${n}">★</span>`)
      .join("");
  }

  function card(p) {
    const tags = p.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .map((t) => `<span class="tag-rubrique">${esc(t)}</span>`)
      .join("");
    return `
    <div class="ptq-card">
      <div class="ptq-card-header">
        <div class="ptq-card-title">${GD.theme.icon(p.rubrique)} ${esc(p.title)}${p.official ? ' <span class="badge-official">Officiel</span>' : ""}</div>
        <div class="ptq-card-actions">
          <button class="btn-icon" title="Voir" data-action="view" data-id="${esc(p.id)}">👁️</button>
          <button class="btn-icon" title="Copier" data-action="copy" data-id="${esc(p.id)}">📋</button>
          ${GD.common.favButton(p.id)}
        </div>
      </div>
      <span class="chip-rub">${esc(GD.theme.label(p.rubrique))}</span>
      ${p.sousRubrique ? `<span class="inspire-badge">${esc(p.sousRubrique)}</span>` : ""}
      ${GD.common.iaChip(p.ia)}
      <div class="ptq-preview">${esc(p.content)}</div>
      <div class="mt-5">${tags}</div>
      <div class="ptq-stars-row">${starsRow(p)}</div>
      <div class="ptq-meta">
        <span class="ptq-date">📅 ${formatDate(p.createdAt)}</span>
        ${p.author ? `<span class="ptq-author">👤 ${esc(p.author)}</span>` : ""}
        ${p.uses > 0 ? `<span class="ptq-uses">🚀 ${p.uses} utilisation(s)</span>` : ""}
      </div>
    </div>`;
  }

  function render() {
    const all = GD.store.all();
    const list = filtered();
    $("ptqStats").textContent = `${list.length} / ${all.length} prompt(s)`;
    $("favToggle").classList.toggle("active", favOnly);
    if (!list.length) {
      $("ptqGrid").innerHTML = `<div class="ptq-empty" style="grid-column:1/-1;">
        <div class="ptq-empty-icon">${favOnly && !GD.prefs.favorites().length ? "★" : "🔍"}</div>
        <div class="bold mb-6">${favOnly && !GD.prefs.favorites().length ? "Aucun favori" : "Aucun résultat"}</div>
        <div class="fs-78 muted">${favOnly ? "Ajoutez des favoris avec l'étoile ☆." : "Modifiez les filtres."}</div>
      </div>`;
      return;
    }
    $("ptqGrid").innerHTML = list.map(card).join("");
  }

  function renderRubPanel() {
    const item = (value, labelText, extra = "") =>
      `<div class="ptq-rub-option ${extra} ${rubFilter === value ? "active" : ""}" data-action="rubFilter" data-value="${esc(value)}" title="${esc(labelText)}">${esc(labelText)}</div>`;
    $("ptqRubPanel").innerHTML =
      item("", "Toutes rubriques", "wide") +
      GD.THEME_ORDER.map((k) => item(k, `${GD.theme.icon(k)} ${GD.theme.label(k)}`)).join("");
    $("ptqRubDropdownBtn").textContent = `${rubFilter ? GD.theme.icon(rubFilter) + " " + GD.theme.label(rubFilter) : "📂 Toutes rubriques"} ▾`;
  }

  function init() {
    $("ptqSearch").addEventListener("input", GD.utils.debounce(render, 200));
    $("ptqFilterIA").addEventListener("change", render);
    $("ptqSort").addEventListener("change", render);
    $("ptqRubDropdownBtn").addEventListener("click", () => $("ptqRubPanel").classList.toggle("open"));
    document.addEventListener("click", (e) => {
      if (!e.target.closest("#ptqRubDropdownWrap")) $("ptqRubPanel").classList.remove("open");
    });
    document.addEventListener("gd:change", render);
    document.addEventListener("gd:prefs", render);
    renderRubPanel();
  }

  GD.list = {
    init,
    render,
    actions: {
      rubFilter: (el) => {
        rubFilter = el.dataset.value;
        $("ptqRubPanel").classList.remove("open");
        renderRubPanel();
        render();
      },
      favOnly: () => {
        favOnly = !favOnly;
        render();
      },
      rate: (el) => GD.store.rate(el.dataset.id, Number(el.dataset.n)),
    },
  };
})(window.GD = window.GD || {});
