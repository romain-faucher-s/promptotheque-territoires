(function (GD) {
  "use strict";

  const KEY = "ptqv2_admin_auth";
  const LEGACY_KEY = "ptqv2_admin_pwd";
  const ITERATIONS = 310000;
  const enc = new TextEncoder();

  const toHex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  const fromHex = (hex) => Uint8Array.from(hex.match(/../g), (h) => parseInt(h, 16));

  async function derive(password, salt, iterations) {
    const material = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations, hash: "SHA-256" }, material, 256);
    return toHex(bits);
  }

  async function setPassword(password) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const record = { salt: toHex(salt), iterations: ITERATIONS, hash: await derive(password, salt, ITERATIONS) };
    localStorage.setItem(KEY, JSON.stringify(record));
  }

  const isConfigured = () => !!localStorage.getItem(KEY);

  async function verify(password) {
    let record = null;
    try {
      record = JSON.parse(localStorage.getItem(KEY) || "null");
    } catch {
      return false;
    }
    if (!record) return false;
    return (await derive(password, fromHex(record.salt), record.iterations)) === record.hash;
  }

  /* Migration : l'ancien mot de passe en clair est haché puis supprimé du stockage. */
  async function migrate() {
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy && !isConfigured()) await setPassword(legacy);
    localStorage.removeItem(LEGACY_KEY);
  }

  GD.security = { isConfigured, setPassword, verify, migrate };
})(window.GD = window.GD || {});
