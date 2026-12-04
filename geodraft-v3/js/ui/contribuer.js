(function (GD) {
  "use strict";

  const { $, showToast, closeModal, countChars } = GD.utils;

  /* Préfixe "ptq" pour la modale, "c" pour l'onglet Contribuer. */
  function read(p) {
    return {
      title: $(p + "Title").value.trim(),
      content: $(p + "Content").value.trim(),
      rubrique: $(p + "Rubrique").value,
      sousRubrique: $(p + "SousRub").value,
      author: $(p + "Author").value.trim(),
      tags: $(p + "Tags").value.trim(),
      ia: $(p + "IA").value,
      source: $(p + "Source").value.trim(),
    };
  }

  function reset(p) {
    ["Title", "Content", "Author", "Tags", "Source"].forEach((f) => ($(p + f).value = ""));
    $(p + "Rubrique").value = "";
    $(p + "SousRub").innerHTML = `<option value="">-- Optionnel --</option>`;
    $(p + "IA").value = "";
  }

  function save(p, modalId) {
    const f = read(p);
    if (!f.title || !f.content || !f.rubrique) return showToast("⚠️ Titre, contenu et rubrique requis.", "warn");
    if (!GD.store.add(f)) return showToast("⚠️ Prompt déjà existant.", "warn");
    reset(p);
    if (modalId) closeModal(modalId);
    showToast(modalId ? "✅ Prompt ajouté !" : "✅ Prompt enregistré !");
  }

  function init() {
    ["ptqTitle", "ptqContent", "cTitle", "cContent"].forEach((id) => countChars($(id)));
  }

  GD.contribuer = {
    init,
    actions: {
      saveFromModal: () => save("ptq", "modalAjout"),
      contribuerSave: () => save("c"),
    },
  };
})(window.GD = window.GD || {});
