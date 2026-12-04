(function (GD) {
  "use strict";

  const modules = [GD.common, GD.dashboard, GD.catalogue, GD.requeteur, GD.list, GD.contribuer, GD.admin];
  const handlers = Object.assign({}, ...modules.map((m) => m.actions));

  /* Délégation d'événements : aucun gestionnaire inline, aucun identifiant injecté dans du JavaScript. */
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-action]");
    const fn = el && handlers[el.dataset.action];
    if (fn) {
      if (el.tagName === "A") e.preventDefault();
      fn(el);
    }
    if (e.target.classList.contains("modal-overlay")) e.target.classList.remove("open");
  });

  document.addEventListener("input", (e) => {
    if (e.target.dataset.counter) GD.utils.countChars(e.target);
  });

  document.addEventListener("DOMContentLoaded", async () => {
    GD.common.init();
    GD.dashboard.init();
    GD.catalogue.init();
    GD.requeteur.init();
    GD.list.init();
    GD.contribuer.init();
    await GD.admin.init();
    GD.common.switchTab("tab-dashboard");
    document.dispatchEvent(new Event("gd:change"));
  });
})(window.GD = window.GD || {});
