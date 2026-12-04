(function (GD) {
  "use strict";

  const ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";
  const TIMEOUT_MS = 30000;
  const SYSTEM = "Tu es un expert géomaticien de l'administration française (DDT, DREAL, OFB). Réponds en français, de façon concise, technique et directement actionnable.";

  const MODELS = [
    { id: "openai/gpt-4o-mini", label: "GPT-4o Mini (OpenAI)" },
    { id: "openai/gpt-4o", label: "GPT-4o (OpenAI)" },
    { id: "anthropic/claude-sonnet-4", label: "Claude Sonnet 4 (Anthropic)" },
    { id: "anthropic/claude-haiku-4", label: "Claude Haiku 4 (Anthropic)" },
    { id: "google/gemini-2.0-flash-001", label: "Gemini 2.0 Flash (Google)" },
    { id: "mistralai/mistral-small-3.1-24b", label: "Mistral Small 3.1 (Mistral)" },
    { id: "deepseek/deepseek-chat", label: "DeepSeek Chat" },
  ];

  async function ask(apiKey, model, prompt) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const resp = await fetch(ENDPOINT, {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + apiKey, "X-Title": "Promptothèque Territoire" },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: SYSTEM },
            { role: "user", content: prompt },
          ],
          max_tokens: 800,
        }),
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status} — ${(await resp.text()).slice(0, 220)}`);
      const data = await resp.json();
      return data?.choices?.[0]?.message?.content?.trim() || "(réponse vide)";
    } finally {
      clearTimeout(timer);
    }
  }

  GD.ai = { MODELS, ask };
})(window.GD = window.GD || {});
