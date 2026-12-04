(function (GD) {
  "use strict";

  const { $, escapeHtml: esc, formatDate, showToast, openModal, closeModal, download } = GD.utils;
  const MIN_LENGTH = 12;
  const MAX_FAILURES = 5;
  const LOCK_MS = 30000;
  const CSV_COLS = ["id", "title", "rubrique", "sousRubrique", "ia", "author", "tags", "source", "stars", "uses", "createdAt", "official", "content"];

  let unlocked = false;
  let failures = 0;
  let lockedUntil = 0;

  const today = () => new Date().toISOString().slice(0, 10);

  function showError(msg) {
    $("adminLoginError").textContent = msg;
    $("adminLoginError").hidden = !msg;
  }

  function lock() {
    unlocked = false;
    const setup = !GD.security.isConfigured();
    $("adminLoginTitle").textContent = setup ? "Création du mot de passe" : "Accès Administrateur";
    $("adminLoginText").textContent = setup
      ? `Premier accès : définissez le mot de passe administrateur (${MIN_LENGTH} caractères minimum).`
      : "Réservé à la gestion de la Promptothèque. Entrez le mot de passe administrateur.";
    $("adminPwd2Group").hidden = !setup;
    $("adminLoginBtn").textContent = setup ? "💾 Définir le mot de passe" : "🔓 Se connecter";
    $("adminLoginBox").hidden = false;
    $("adminPanel").classList.remove("visible");
    $("adminPwd").value = "";
    $("adminPwd2").value = "";
    showError("");
  }

  function unlock() {
    unlocked = true;
    failures = 0;
    $("adminPwd").value = "";
    $("adminPwd2").value = "";
    $("adminLoginBox").hidden = true;
    $("adminPanel").classList.add("visible");
    renderStats();
    renderTable();
  }

  async function submit() {
    if (!GD.security.isConfigured()) {
      const p1 = $("adminPwd").value;
      if (p1.length < MIN_LENGTH) return showError(`❌ ${MIN_LENGTH} caractères minimum.`);
      if (p1 !== $("adminPwd2").value) return showError("❌ Les mots de passe ne correspondent pas.");
      await GD.security.setPassword(p1);
      unlock();
      return showToast("✅ Mot de passe administrateur défini.");
    }
    if (Date.now() < lockedUntil) {
      return showError(`❌ Trop de tentatives. Réessayez dans ${Math.ceil((lockedUntil - Date.now()) / 1000)} s.`);
    }
    if (await GD.security.verify($("adminPwd").value)) return unlock();
    if (++failures >= MAX_FAILURES) {
      lockedUntil = Date.now() + LOCK_MS;
      failures = 0;
    }
    $("adminPwd").value = "";
    showError("❌ Mot de passe incorrect.");
  }

  function renderStats() {
    const lib = GD.store.all();
    const total = lib.length;
    const official = lib.filter((p) => p.official).length;
    const uses = lib.reduce((s, p) => s + p.uses, 0);
    const avg = total ? (lib.reduce((s, p) => s + p.stars, 0) / total).toFixed(1) : "—";
    const rubriques = new Set(lib.map((p) => p.rubrique)).size;
    const cards = [
      [total, "Prompts total", ""],
      [official, "Officiels", "c-ok"],
      [total - official, "Utilisateurs", "c-web"],
      [uses, "Utilisations totales", "c-gold"],
      [`${avg}⭐`, "Note moyenne", "c-pink"],
      [rubriques, "Rubriques couvertes", "c-pri"],
    ];
    $("adminStats").innerHTML = cards
      .map(([v, l, c]) => `<div class="admin-stat"><div class="admin-stat-val ${c}">${v}</div><div class="admin-stat-lbl">${l}</div></div>`)
      .join("");
  }

  function row(p) {
    const id = esc(p.id);
    const actions = p.official
      ? `<button class="btn-icon" title="Voir" data-action="view" data-id="${id}">👁️</button>`
      : `<button class="btn-icon" title="Voir" data-action="view" data-id="${id}">👁️</button>
         <button class="btn-icon" title="Modifier" data-action="edit" data-id="${id}">✏️</button>
         <button class="btn-icon danger" title="Supprimer" data-action="delete" data-id="${id}">🗑️</button>`;
    return `<tr>
      <td class="cell-ellipsis" title="${esc(p.title)}">${esc(p.title)}${p.official ? ' <span class="badge-official">★</span>' : ""}</td>
      <td class="t-ia">${esc(p.rubrique)}</td>
      <td class="t-inspire">${esc(p.sousRubrique || "—")}</td>
      <td class="t-sm">${esc(p.ia || "—")}</td>
      <td class="t-muted">${esc(p.author || "—")}</td>
      <td class="t-date">${formatDate(p.createdAt)}</td>
      <td class="t-gold">${"★".repeat(p.stars)}</td>
      <td class="t-sm">${p.uses}</td>
      <td><div class="row-tight">${actions}</div></td>
    </tr>`;
  }

  function renderTable() {
    const search = $("adminSearch").value.toLowerCase();
    const rub = $("adminFilterRub").value;
    const list = GD.store
      .all()
      .filter((p) => `${p.title} ${p.rubrique} ${p.author}`.toLowerCase().includes(search) && (!rub || p.rubrique === rub));
    $("adminTableBody").innerHTML = list.length
      ? list.map(row).join("")
      : `<tr><td colspan="9" class="center muted pad">Aucun prompt.</td></tr>`;
  }

  function openEdit(id) {
    const p = GD.store.find(id);
    if (!p || p.official) return;
    $("editId").value = id;
    $("editTitle").value = p.title;
    $("editAuthor").value = p.author;
    $("editContent").value = p.content;
    $("editTags").value = p.tags;
    $("editSource").value = p.source;
    GD.common.fillRubriqueSelect($("editRubrique"), "-- Choisir --", p.rubrique);
    GD.common.fillSousRubSelect($("editRubrique"), $("editSousRub"), p.sousRubrique);
    $("editIA").value = p.ia;
    openModal("modalEdit");
  }

  function saveEdit() {
    const title = $("editTitle").value.trim();
    const content = $("editContent").value.trim();
    if (!title || !content) return showToast("⚠️ Titre et prompt requis.", "warn");
    GD.store.update($("editId").value, {
      title,
      content,
      rubrique: $("editRubrique").value,
      sousRubrique: $("editSousRub").value,
      author: $("editAuthor").value.trim(),
      tags: $("editTags").value.trim(),
      ia: $("editIA").value,
      source: $("editSource").value.trim(),
      updatedAt: new Date().toISOString(),
    });
    closeModal("modalEdit");
    showToast("✅ Prompt modifié.");
  }

  function confirmDelete(id) {
    const p = GD.store.find(id);
    if (p && !p.official && confirm(`Supprimer : "${p.title}" ?`)) {
      GD.store.remove((x) => x.id === id);
      showToast("🗑️ Supprimé.", "warn");
    }
  }

  function exportJson() {
    const lib = GD.store.read();
    if (!lib.length) return showToast("⚠️ Aucun prompt utilisateur à exporter.", "warn");
    const payload = { version: 2, exported: new Date().toISOString(), count: lib.length, prompts: lib };
    download(`ptqv2_${today()}.json`, JSON.stringify(payload, null, 2), "application/json");
    showToast(`✅ ${lib.length} prompt(s) exporté(s).`);
  }

  /* Protection contre l'injection de formules (CSV injection). */
  const csvCell = (value) => {
    let s = String(value || "");
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return `"${s.replace(/"/g, '""')}"`;
  };

  function exportCsv() {
    const lib = GD.store.read();
    if (!lib.length) return showToast("⚠️ Aucun prompt utilisateur à exporter.", "warn");
    const rows = [CSV_COLS.join(";"), ...lib.map((p) => CSV_COLS.map((c) => csvCell(p[c])).join(";"))];
    download(`ptqv2_${today()}.csv`, "\uFEFF" + rows.join("\n"), "text/csv;charset=utf-8;");
    showToast(`✅ Export CSV — ${lib.length} ligne(s).`);
  }

  function resetUser() {
    if (!confirm("Supprimer les prompts utilisateurs ?")) return;
    GD.store.remove(() => true);
    showToast("🗑️ Prompts utilisateurs supprimés.", "warn");
  }

  function resetAll() {
    if (!confirm("VIDER TOUTE la Promptothèque ?\n\nLes prompts officiels sont toujours disponibles ; seuls vos ajouts seront supprimés.")) return;
    GD.store.remove(() => true);
    showToast("💣 Promptothèque vidée.", "err");
  }

  async function init() {
    $("adminSearch").addEventListener("input", renderTable);
    $("adminFilterRub").addEventListener("change", renderTable);
    ["adminPwd", "adminPwd2"].forEach((id) =>
      $(id).addEventListener("keydown", (e) => {
        if (e.key === "Enter") submit();
      })
    );
    document.addEventListener("gd:change", () => {
      if (unlocked) {
        renderStats();
        renderTable();
      }
    });
    await GD.security.migrate();
    lock();
  }

  GD.admin = {
    init,
    lock,
    actions: {
      adminSubmit: submit,
      logout: lock,
      edit: (el) => openEdit(el.dataset.id),
      delete: (el) => confirmDelete(el.dataset.id),
      saveEdit,
      exportJson,
      exportCsv,
      resetUser,
      resetAll,
    },
  };
})(window.GD = window.GD || {});
