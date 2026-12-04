(function (GD) {
  "use strict";

  const USER_KEY = "ptqv2_user";
  const THEME_KEY = "ptqv2_theme";
  const FAV_KEY = "ptqv2_favorites";
  const HIST_KEY = "ptqv2_history";
  const PROFILES_KEY = "ptqv2_profiles";
  const DEFAULT_USER = "Invité";
  const HISTORY_MAX = 50;

  function read(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value === null ? fallback : value;
    } catch {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      GD.utils.showToast("⚠️ Stockage plein.", "err");
    }
    document.dispatchEvent(new Event("gd:prefs"));
  }

  /* Chaque utilisateur local dispose de ses propres favoris et de son historique. */
  const slug = (user) => user.replace(/[^A-Za-z0-9_-]/g, "_").slice(0, 40) || "invite";

  function currentUser() {
    return localStorage.getItem(USER_KEY) || DEFAULT_USER;
  }

  function profiles() {
    const list = read(PROFILES_KEY, []);
    return [...new Set([currentUser(), ...(Array.isArray(list) ? list : [])])];
  }

  function setUser(name) {
    const clean = String(name || "").trim().slice(0, 40) || DEFAULT_USER;
    localStorage.setItem(USER_KEY, clean);
    write(PROFILES_KEY, [...new Set([clean, ...profiles()])]);
  }

  const favorites = () => read(`${FAV_KEY}:${slug(currentUser())}`, []);

  function toggleFavorite(id) {
    const list = favorites();
    write(`${FAV_KEY}:${slug(currentUser())}`, list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
    return !list.includes(id);
  }

  const history = () => read(`${HIST_KEY}:${slug(currentUser())}`, []);

  function pushHistory(entry) {
    if (!entry || !entry.id) return;
    const list = history().filter((x) => x.id !== entry.id);
    write(`${HIST_KEY}:${slug(currentUser())}`, [{ ...entry, at: new Date().toISOString() }, ...list].slice(0, HISTORY_MAX));
  }

  const clearHistory = () => write(`${HIST_KEY}:${slug(currentUser())}`, []);

  const theme = () => localStorage.getItem(THEME_KEY) || "dark";

  function setTheme(value) {
    localStorage.setItem(THEME_KEY, value === "light" ? "light" : "dark");
    GD.common.applyTheme();
  }

  GD.prefs = {
    currentUser,
    profiles,
    setUser,
    favorites,
    toggleFavorite,
    history,
    pushHistory,
    clearHistory,
    theme,
    setTheme,
  };
})(window.GD = window.GD || {});
