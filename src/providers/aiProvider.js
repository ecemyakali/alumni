/**
 * ========================================================
 * Provider Layer: External AI Provider (Google Gemini API)
 * File: src/providers/aiProvider.js
 * ========================================================
 *
 * Encapsulates low-level HTTP communication with the Google Gemini REST API.
 * Architecture: Controller -> Service -> Provider
 *
 * Reads configuration from environment variables:
 *   - AI_PROVIDER    (default: gemini)
 *   - GEMINI_API_KEY
 *   - GEMINI_MODEL   (default: gemini-2.0-flash)
 *   - GEMINI_API_URL (default: https://generativelanguage.googleapis.com/v1beta/models)
 *
 * When GEMINI_API_KEY is not configured or NODE_ENV === 'test',
 * provides a deterministic, context-aware local fallback so the feature
 * remains testable and usable offline without exposing secrets.
 */

class AiProvider {
  constructor(customFetch = null) {
    this.customFetch = customFetch;
  }

  /**
   * Reads AI provider configuration from environment variables
   * @returns {Object}
   */
  getConfig() {
    const provider = (process.env.AI_PROVIDER || 'gemini').trim();
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    const model = (process.env.GEMINI_MODEL || 'gemini-2.0-flash').trim();
    const apiUrl = (process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta/models')
      .trim()
      .replace(/\/+$/, '');

    const isConfigured = Boolean(apiKey && apiKey !== 'your_gemini_api_key');

    return {
      provider,
      apiKey,
      model,
      apiUrl,
      isConfigured
    };
  }

  /**
   * Safe configuration summary (no API keys exposed)
   * @returns {Object}
   */
  getConfigSummary() {
    const cfg = this.getConfig();
    const isTestEnv = process.env.NODE_ENV === 'test';
    const mode = this.customFetch
      ? 'custom'
      : (!isTestEnv && cfg.isConfigured ? 'live-api' : 'sandbox-fallback');

    return {
      provider: cfg.provider,
      model: cfg.model,
      isConfigured: cfg.isConfigured,
      mode
    };
  }

  /**
   * Allows injecting a custom fetch implementation (primarily for unit testing)
   * @param {Function|null} fetchFn
   */
  setFetch(fetchFn) {
    this.customFetch = fetchFn;
  }

  /**
   * Generates text via Google Gemini REST API (or deterministic fallback when unconfigured/test)
   * @param {Object} params
   * @param {string} params.prompt
   * @param {string} [params.systemInstruction]
   * @param {Function} [params.fallbackGenerator]
   * @returns {Promise<Object>}
   */
  async generateText({ prompt, systemInstruction = '', fallbackGenerator = null }) {
    const cfg = this.getConfig();
    const timestamp = new Date().toISOString();
    const useLiveApi = Boolean(this.customFetch || (cfg.isConfigured && process.env.NODE_ENV !== 'test'));

    if (!useLiveApi) {
      const text = typeof fallbackGenerator === 'function'
        ? fallbackGenerator()
        : `Generated insight for prompt: ${prompt.slice(0, 120)}`;

      return {
        success: true,
        provider: cfg.provider,
        model: cfg.model,
        mode: 'sandbox-fallback',
        text,
        timestamp
      };
    }

    const fetchFn = this.customFetch || globalThis.fetch;
    const endpoint = `${cfg.apiUrl}/${encodeURIComponent(cfg.model)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;

    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }]
        }
      ]
    };

    if (systemInstruction) {
      payload.systemInstruction = {
        parts: [{ text: systemInstruction }]
      };
    }

    const response = await fetchFn(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = typeof response.text === 'function' ? await response.text() : `HTTP ${response.status}`;
      throw new Error(`Gemini API request failed (${response.status}): ${errorText.slice(0, 200)}`);
    }

    const json = await response.json();
    const candidateText = json &&
      Array.isArray(json.candidates) &&
      json.candidates[0] &&
      json.candidates[0].content &&
      Array.isArray(json.candidates[0].content.parts)
      ? json.candidates[0].content.parts.map(p => p.text || '').join('').trim()
      : '';

    if (!candidateText) {
      throw new Error('Gemini API returned an empty response.');
    }

    return {
      success: true,
      provider: cfg.provider,
      model: cfg.model,
      mode: this.customFetch ? 'custom' : 'live-api',
      text: candidateText,
      timestamp
    };
  }
}

module.exports = new AiProvider();
module.exports.AiProvider = AiProvider;
