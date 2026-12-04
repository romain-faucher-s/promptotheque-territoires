(function (GD) {
  "use strict";

  const KEY = "ptqv2_prompts";
  const ID_RE = /^[A-Za-z0-9_-]{1,64}$/;

  const text = (value, max) => String(value ?? "").trim().slice(0, max);
  const clampInt = (value, min, max) => Math.min(max, Math.max(min, Math.trunc(Number(value)) || 0));

  /* Normalise tout enregistrement (lu, saisi ou importé) : seuls les champs connus, bornés et typés sont conservés. */
  function sanitize(p) {
    const rubrique = Object.hasOwn(GD.SOUS_RUB_INSPIRE, p.rubrique) ? p.rubrique : "";
    const sousList = GD.SOUS_RUB_INSPIRE[rubrique] || [];
    return {
      id: typeof p.id === "string" && ID_RE.test(p.id) ? p.id : GD.utils.genId(),
      title: text(p.title, 80),
      content: text(p.content, 5000),
      rubrique,
      sousRubrique: sousList.includes(p.sousRubrique) ? p.sousRubrique : "",
      ia: GD.theme.IA_LIST.includes(p.ia) ? p.ia : "",
      author: text(p.author, 40),
      tags: text(p.tags, 200),
      source: text(p.source, 100),
      stars: clampInt(p.stars, 0, 5),
      uses: clampInt(p.uses, 0, Number.MAX_SAFE_INTEGER),
      createdAt: isNaN(new Date(p.createdAt)) ? new Date().toISOString() : p.createdAt,
      updatedAt: p.updatedAt,
      official: p.official === true,
    };
  }

  /* Prompts utilisateur uniquement (les prompts officiels ne sont jamais stockés). */
  function read() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(data) ? data.filter((x) => x && typeof x === "object").map(sanitize) : [];
    } catch {
      return [];
    }
  }

  function write(list) {
    try {
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch {
      GD.utils.showToast("⚠️ Stockage plein.", "err");
      return false;
    }
    document.dispatchEvent(new Event("gd:change"));
    return true;
  }

  const official = () => GD.BUILTIN_PROMPTS.map(sanitize);

  /* Bibliothèque effective : prompts officiels générés + prompts utilisateur. */
  function all() {
    const builtinIds = new Set(GD.BUILTIN_PROMPTS.map((p) => p.id));
    return [...official(), ...read().filter((p) => !builtinIds.has(p.id))];
  }

  const isOfficial = (id) => typeof id === "string" && id.startsWith("builtin_");

  function add(data) {
    if (GD.BUILTIN_PROMPTS.some((p) => p.title === data.title && p.content === data.content)) return false;
    const list = read();
    const rec = sanitize({ createdAt: new Date().toISOString(), ...data });
    if (list.some((p) => p.title === rec.title && p.content === rec.content)) return false;
    list.unshift(rec);
    return write(list);
  }

  /* Modifications et suppressions : réservées aux prompts utilisateur. */
  const update = (id, patch) => !isOfficial(id) && write(read().map((p) => (p.id === id ? sanitize({ ...p, ...patch }) : p)));
  const remove = (predicate) => write(read().filter((p) => !predicate(p)));
  const rate = (id, stars) => !isOfficial(id) && write(read().map((p) => (p.id === id ? { ...p, stars: clampInt(stars, 0, 5) } : p)));
  const use = (id) => !isOfficial(id) && write(read().map((p) => (p.id === id ? { ...p, uses: (p.uses || 0) + 1 } : p)));

  GD.store = { all, read, find: (id) => all().find((p) => p.id === id), add, update, remove, rate, use, isOfficial };
})(window.GD = window.GD || {});
