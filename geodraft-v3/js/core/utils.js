(function (GD) {
  "use strict";

  const $ = (id) => document.getElementById(id);

  const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

  const genId = () => Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);

  function formatDate(iso) {
    const d = new Date(iso);
    return isNaN(d) ? "—" : d.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
  }

  const plural = (n, word) => `${n} ${word}${n > 1 ? "s" : ""}`;

  function showToast(message, type = "ok") {
    const el = $("toast");
    el.textContent = message;
    el.className = `show toast-${type}`;
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => el.classList.remove("show"), 3000);
  }

  const openModal = (id) => $(id).classList.add("open");
  const closeModal = (id) => $(id).classList.remove("open");

  function countChars(input) {
    const counter = $(input.dataset.counter);
    if (counter) counter.textContent = `${input.value.length}/${input.maxLength}`;
  }

  function copyText(text) {
    const write = navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject();
    return write.then(
      () => showToast("✅ Prompt copié !"),
      () => showToast("⚠️ Copie manuelle.", "warn")
    );
  }

  function download(filename, content, type) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function debounce(fn, delay = 200) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  }

  GD.utils = { $, escapeHtml, genId, formatDate, plural, showToast, openModal, closeModal, countChars, copyText, download, debounce };
})(window.GD = window.GD || {});
