(function (GD) {
  "use strict";

  const IA_URLS = {
    ChatGPT: "https://chat.openai.com",
    Claude: "https://claude.ai",
    "Perplexity AI": "https://www.perplexity.ai",
    Gemini: "https://gemini.google.com",
    Copilot: "https://copilot.microsoft.com",
    Mistral: "https://chat.mistral.ai",
  };

  const label = (key) => GD.RUBRIQUE_LABELS[key] || GD.SOUS_RUB_INSPIRE[key]?.[0] || key || "—";
  const icon = (key) => GD.RUB_ICONS[key] || "📁";
  const sousRubriques = (key) => GD.SOUS_RUB_INSPIRE[key] || [];
  const iaUrl = (name) => IA_URLS[name] || "";

  /* Détection de thème : les mots-clés composés (avec espace) comptent triple. */
  function detect(prompt) {
    const p = (prompt || "").toLowerCase();
    let best = null;
    let bestScore = 0;
    GD.THEME_ORDER.forEach((key) => {
      let score = 0;
      (GD.KEYWORDS[key] || []).forEach((word) => {
        if (p.includes(word)) score += word.includes(" ") ? 3 : 1;
      });
      if (score > bestScore) {
        bestScore = score;
        best = key;
      }
    });
    return best ? { match: best, score: bestScore } : null;
  }

  GD.theme = { IA_LIST: Object.keys(IA_URLS), label, icon, sousRubriques, iaUrl, detect };
})(window.GD = window.GD || {});
