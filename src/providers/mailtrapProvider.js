/**
 * ========================================================
 * Provider Layer: Mailtrap SMTP Provider (mailtrap.io)
 * File: src/providers/mailtrapProvider.js
 * ========================================================
 *
 * Encapsulates low-level SMTP transport configuration and message dispatch
 * for Mailtrap (https://mailtrap.io) via Nodemailer.
 *
 * Architecture: Controller -> Service -> Provider
 *
 * Reads configuration from environment variables:
 *   - MAILTRAP_HOST (default: sandbox.smtp.mailtrap.io)
 *   - MAILTRAP_PORT (default: 2525)
 *   - MAILTRAP_USER
 *   - MAILTRAP_PASS
 *   - MAIL_FROM_NAME
 *   - MAIL_FROM_EMAIL
 *
 * When running under NODE_ENV=test or when Mailtrap credentials are not set,
 * falls back cleanly to a local simulated transport so tests and offline dev
 * never fail while still producing full delivery diagnostics.
 */

const crypto = require('crypto');

let nodemailer = null;
try {
  nodemailer = require('nodemailer');
} catch {
  nodemailer = null;
}

class MailtrapProvider {
  constructor(customTransporter = null) {
    this.customTransporter = customTransporter;
    this._cachedTransporter = null;
    this._cachedConfigKey = null;
  }

  /**
   * Reads Mailtrap SMTP configuration from environment variables
   * @returns {Object}
   */
  getConfig() {
    const host = (process.env.MAILTRAP_HOST || 'sandbox.smtp.mailtrap.io').trim();
    const port = Number(process.env.MAILTRAP_PORT || 2525);
    const user = (process.env.MAILTRAP_USER || '').trim();
    const pass = (process.env.MAILTRAP_PASS || '').trim();
    const fromName = (process.env.MAIL_FROM_NAME || 'Alumni Tracking System').trim();
    const fromEmail = (process.env.MAIL_FROM_EMAIL || 'no-reply@alumni-tracking.edu').trim();

    const hasRealCredentials = Boolean(
      user &&
      pass &&
      user !== 'your_mailtrap_username' &&
      pass !== 'your_mailtrap_password'
    );

    return {
      provider: 'mailtrap',
      host,
      port: Number.isNaN(port) ? 2525 : port,
      user,
      pass,
      fromName,
      fromEmail,
      from: `"${fromName}" <${fromEmail}>`,
      isConfigured: hasRealCredentials
    };
  }

  /**
   * Returns a safe configuration summary (no secrets exposed) for Admin UI / health checks
   * @returns {Object}
   */
  getConfigSummary() {
    const cfg = this.getConfig();
    const isTestEnv = process.env.NODE_ENV === 'test';
    const mode = this.customTransporter
      ? 'custom'
      : (!isTestEnv && cfg.isConfigured && nodemailer ? 'smtp' : 'sandbox-simulated');

    return {
      provider: cfg.provider,
      host: cfg.host,
      port: cfg.port,
      from: cfg.from,
      fromEmail: cfg.fromEmail,
      fromName: cfg.fromName,
      isConfigured: cfg.isConfigured,
      mode
    };
  }

  /**
   * Lazily initializes and caches the Nodemailer SMTP transporter for Mailtrap
   * @returns {Object|null}
   */
  getTransporter() {
    if (this.customTransporter) {
      return this.customTransporter;
    }

    const cfg = this.getConfig();
    if (!nodemailer || !cfg.isConfigured || process.env.NODE_ENV === 'test') {
      return null;
    }

    const configKey = `${cfg.host}:${cfg.port}:${cfg.user}`;
    if (this._cachedTransporter && this._cachedConfigKey === configKey) {
      return this._cachedTransporter;
    }

    this._cachedTransporter = nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      auth: {
        user: cfg.user,
        pass: cfg.pass
      }
    });
    this._cachedConfigKey = configKey;
    return this._cachedTransporter;
  }

  /**
   * Allows injecting a custom transporter (primarily for unit testing)
   * @param {Object|null} transporter
   */
  setTransporter(transporter) {
    this.customTransporter = transporter;
    this._cachedTransporter = null;
    this._cachedConfigKey = null;
  }

  /**
   * Verifies SMTP connectivity with Mailtrap
   * @returns {Promise<{ ok: boolean, mode: string, message: string }>}
   */
  async verifyConnection() {
    const summary = this.getConfigSummary();
    const transporter = this.getTransporter();

    if (!transporter) {
      return {
        ok: true,
        mode: summary.mode,
        message: summary.isConfigured
          ? 'Running in test/sandbox simulation mode.'
          : 'Mailtrap credentials not set in .env; running in simulated sandbox mode.'
      };
    }

    try {
      await transporter.verify();
      return {
        ok: true,
        mode: summary.mode,
        message: `Connected to Mailtrap SMTP (${summary.host}:${summary.port}).`
      };
    } catch (err) {
      return {
        ok: false,
        mode: summary.mode,
        message: `Mailtrap SMTP verification failed: ${err.message}`
      };
    }
  }

  /**
   * Dispatches an email payload through Mailtrap SMTP (or simulated sandbox transport)
   * @param {Object} mailOptions
   * @param {string} mailOptions.to
   * @param {string} mailOptions.subject
   * @param {string} [mailOptions.text]
   * @param {string} [mailOptions.html]
   * @param {string} [mailOptions.from]
   * @returns {Promise<Object>} Standardized delivery result
   */
  async send({ to, subject, text = '', html = '', from }) {
    const cfg = this.getConfig();
    const sender = from || cfg.from;
    const timestamp = new Date().toISOString();
    const transporter = this.getTransporter();

    if (!transporter) {
      const simulatedId = `<sim-${crypto.randomBytes(8).toString('hex')}@mailtrap.local>`;
      return {
        success: true,
        provider: 'mailtrap',
        mode: 'sandbox-simulated',
        messageId: simulatedId,
        from: sender,
        to,
        subject,
        accepted: [to],
        rejected: [],
        timestamp,
        note: cfg.isConfigured
          ? 'Simulated delivery in test environment.'
          : 'Mailtrap credentials not configured in .env; email logged in simulated sandbox mode.'
      };
    }

    const info = await transporter.sendMail({
      from: sender,
      to,
      subject,
      text,
      html
    });

    return {
      success: true,
      provider: 'mailtrap',
      mode: this.customTransporter ? 'custom' : 'smtp',
      messageId: info.messageId || `<mt-${crypto.randomBytes(6).toString('hex')}@mailtrap.io>`,
      from: sender,
      to,
      subject,
      accepted: Array.isArray(info.accepted) ? info.accepted : [to],
      rejected: Array.isArray(info.rejected) ? info.rejected : [],
      response: info.response || '250 OK',
      timestamp
    };
  }
}

module.exports = new MailtrapProvider();
module.exports.MailtrapProvider = MailtrapProvider;
