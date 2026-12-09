/**
 * ========================================================
 * Service Layer: Email / Mailing Service
 * File: src/services/mailService.js
 * ========================================================
 *
 * Business-level email orchestration layer following the
 * Controller -> Service -> Provider architectural pattern.
 *
 * Responsibilities:
 * - Validate outgoing email parameters
 * - Compose branded HTML & plain-text templates (Mintlify Aurora style)
 * - Delegate low-level SMTP delivery to the configured MailProvider (Mailtrap)
 * - Maintain an in-memory delivery audit log for Admin Panel visibility & testing
 */

const defaultProvider = require('../providers/mailtrapProvider');
const authUtils = require('../utils/authUtils');

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function getAppUrl() {
  const configured = process.env.APP_URL || process.env.BASE_URL || process.env.RENDER_EXTERNAL_URL;
  return (configured || `http://localhost:${process.env.PORT || 3000}`).replace(/\/+$/, '');
}

/**
 * Wraps email body content in a clean Mintlify-inspired HTML email shell
 */
function buildEmailShell({ eyebrow, heading, bodyHtml, footerNote }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0; padding:32px 16px; background-color:#f9fafb; font-family:Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color:#111827;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px; margin:0 auto; background:#ffffff; border:1px solid #e5e7eb; border-radius:16px; overflow:hidden;">
    <tr>
      <td style="padding:28px 32px 20px 32px; background:linear-gradient(135deg, #ecfdf5 0%, #eff6ff 100%); border-bottom:1px solid #e5e7eb;">
        <div style="font-size:12px; font-weight:700; letter-spacing:0.8px; text-transform:uppercase; color:#0d9373; margin-bottom:8px;">
          🎓 ${escapeHtml(eyebrow || 'ALUMNI TRACKING SYSTEM')}
        </div>
        <h1 style="margin:0; font-size:22px; font-weight:700; color:#111827; line-height:1.3;">
          ${escapeHtml(heading)}
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px; font-size:14.5px; line-height:1.65; color:#374151;">
        ${bodyHtml}
      </td>
    </tr>
    <tr>
      <td style="padding:18px 32px; background:#f9fafb; border-top:1px solid #e5e7eb; font-size:12px; color:#6b7280;">
        ${footerNote || 'This is an automated message from the Alumni Tracking System. Please do not reply directly to this email.'}
      </td>
    </tr>
  </table>
</body>
</html>`;
}

class MailService {
  constructor(provider = defaultProvider) {
    this.provider = provider;
    this.deliveryLogs = [];
    this.maxLogs = 50;
  }

  /**
   * Swap provider (useful for testing or multi-provider configuration)
   * @param {Object} provider
   */
  setProvider(provider) {
    this.provider = provider;
  }

  /**
   * Returns current Mailtrap/provider configuration summary
   */
  getStatus() {
    return this.provider.getConfigSummary();
  }

  /**
   * Verifies SMTP connection with the underlying provider
   */
  async verifyConnection() {
    return this.provider.verifyConnection();
  }

  /**
   * Records a delivery entry in the in-memory log ring buffer
   */
  _recordLog(entry) {
    this.deliveryLogs.unshift(entry);
    if (this.deliveryLogs.length > this.maxLogs) {
      this.deliveryLogs.length = this.maxLogs;
    }
  }

  /**
   * Returns recent email delivery logs (most recent first)
   * @param {number} [limit=10]
   * @returns {Array<Object>}
   */
  getRecentLogs(limit = 10) {
    return this.deliveryLogs.slice(0, limit);
  }

  /**
   * Clears in-memory delivery logs (primarily for tests)
   */
  clearLogs() {
    this.deliveryLogs = [];
  }

  /**
   * Core email sending method with validation & audit logging
   * @param {Object} options
   * @param {string} options.to
   * @param {string} options.subject
   * @param {string} [options.text]
   * @param {string} [options.html]
   * @param {string} [options.category='general']
   * @param {Object} [options.meta={}]
   * @returns {Promise<Object>}
   */
  async sendMail({ to, subject, text = '', html = '', category = 'general', meta = {} }) {
    const cleanTo = typeof to === 'string' ? to.trim() : '';
    const cleanSubject = typeof subject === 'string' ? subject.trim() : '';

    if (!cleanTo || !authUtils.validateEmail(cleanTo)) {
      throw new Error('A valid recipient email address is required.');
    }
    if (!cleanSubject) {
      throw new Error('Email subject is required.');
    }

    try {
      const result = await this.provider.send({
        to: cleanTo,
        subject: cleanSubject,
        text,
        html
      });

      const logEntry = {
        ...result,
        category,
        text,
        html,
        meta
      };
      this._recordLog(logEntry);
      return result;
    } catch (err) {
      const failureEntry = {
        success: false,
        provider: 'mailtrap',
        mode: this.getStatus().mode,
        to: cleanTo,
        subject: cleanSubject,
        category,
        error: err.message,
        timestamp: new Date().toISOString(),
        meta
      };
      this._recordLog(failureEntry);
      throw err;
    }
  }

  /**
   * Sends a diagnostic test email triggered from the Admin Panel
   * @param {Object} params
   * @param {string} params.to
   * @param {string} [params.subject]
   * @param {string} [params.message]
   * @param {Object} [params.triggeredBy]
   */
  async sendTestEmail({ to, subject, message, triggeredBy = null }) {
    const resolvedSubject = (subject && subject.trim()) || 'Mailtrap Integration Test — Alumni Tracking System';
    const resolvedMessage = (message && message.trim()) ||
      'This is a verification email sent from the Alumni Tracking System Admin Panel to confirm Mailtrap SMTP delivery.';
    const adminName = triggeredBy ? `${triggeredBy.name} (${triggeredBy.email})` : 'System Administrator';
    const sentAt = new Date().toISOString();

    const text = [
      'Alumni Tracking System — Mailtrap Delivery Test',
      '------------------------------------------------',
      resolvedMessage,
      '',
      `Triggered by: ${adminName}`,
      `Timestamp: ${sentAt}`
    ].join('\n');

    const html = buildEmailShell({
      eyebrow: 'ADMIN DIAGNOSTICS · MAIL TEST',
      heading: resolvedSubject,
      bodyHtml: `
        <p style="margin:0 0 16px 0;">${escapeHtml(resolvedMessage)}</p>
        <div style="background:#f9fafb; border:1px solid #e5e7eb; border-radius:10px; padding:14px 16px; font-size:13px; color:#4b5563;">
          <div><strong>Provider:</strong> Mailtrap (mailtrap.io)</div>
          <div><strong>Triggered By:</strong> ${escapeHtml(adminName)}</div>
          <div><strong>Timestamp:</strong> ${escapeHtml(sentAt)}</div>
        </div>
      `
    });

    return this.sendMail({
      to,
      subject: resolvedSubject,
      text,
      html,
      category: 'admin-test',
      meta: { triggeredBy: adminName }
    });
  }

  /**
   * Sends an automatic Welcome & Email Verification email upon user registration
   * @param {Object} user - Newly registered user entity
   * @param {Object} [verificationData] - { token, code, expiresAt }
   */
  async sendWelcomeEmail(user, verificationData = null) {
    if (!user || !user.email) {
      throw new Error('User object with valid email is required for welcome email.');
    }

    const appUrl = getAppUrl();
    const verifyUrl = verificationData && verificationData.token
      ? `${appUrl}/verify-email?token=${encodeURIComponent(verificationData.token)}`
      : `${appUrl}/login`;
    const verifyCode = verificationData && verificationData.code ? verificationData.code : null;

    const subject = `Welcome to Alumni Tracking System, ${user.name}!`;
    const textLines = [
      `Hello ${user.name},`,
      '',
      'Welcome to the Alumni Tracking System! Your account has been created successfully.',
      `Role: ${user.role || 'alumni'}`,
      `Department: ${user.department || 'N/A'}`,
      `Graduation Year: ${user.graduationYear || 'N/A'}`,
      ''
    ];

    if (verifyCode) {
      textLines.push(`Verification Code: ${verifyCode}`);
    }
    textLines.push(`Verify your email & sign in here: ${verifyUrl}`);
    textLines.push('', 'Best regards,', 'Alumni Relations Team');

    const html = buildEmailShell({
      eyebrow: 'WELCOME TO THE ALUMNI NETWORK',
      heading: `Welcome aboard, ${user.name}!`,
      bodyHtml: `
        <p style="margin:0 0 16px 0;">
          Your <strong>Alumni Tracking System</strong> account has been created and assigned the
          <strong>${escapeHtml(user.role || 'alumni')}</strong> role.
        </p>
        <div style="background:#f9fafb; border:1px solid #e5e7eb; border-radius:10px; padding:14px 16px; margin-bottom:20px; font-size:13.5px;">
          <div><strong>Department:</strong> ${escapeHtml(user.department || 'General')}</div>
          <div><strong>Class Year:</strong> ${escapeHtml(user.graduationYear || 'N/A')}</div>
          ${verifyCode ? `<div><strong>Verification Code:</strong> <span style="font-family:monospace; font-weight:700; color:#0d9373;">${escapeHtml(verifyCode)}</span></div>` : ''}
        </div>
        <p style="margin:0 0 22px 0;">
          Please verify your email address to confirm your membership and unlock full alumni networking features:
        </p>
        <a href="${escapeHtml(verifyUrl)}" style="display:inline-block; background:#111827; color:#ffffff; text-decoration:none; padding:11px 22px; border-radius:9999px; font-weight:600; font-size:14px;">
          Verify Email &amp; Sign In &rarr;
        </a>
      `
    });

    return this.sendMail({
      to: user.email,
      subject,
      text: textLines.join('\n'),
      html,
      category: 'auth-register',
      meta: {
        userId: user.id,
        verifyUrl,
        verificationCode: verifyCode
      }
    });
  }

  /**
   * Sends a Password Reset email with both a 6-digit verification code and direct reset link
   * @param {Object} user - User requesting password reset
   * @param {Object} resetData - { token, code, expiresAt }
   */
  async sendPasswordResetEmail(user, resetData) {
    if (!user || !user.email) {
      throw new Error('User object with valid email is required for password reset email.');
    }
    if (!resetData || !resetData.token || !resetData.code) {
      throw new Error('Reset token and verification code are required.');
    }

    const appUrl = getAppUrl();
    const resetUrl = `${appUrl}/reset-password?token=${encodeURIComponent(resetData.token)}&email=${encodeURIComponent(user.email)}`;
    const subject = 'Password Reset Request — Alumni Tracking System';

    const text = [
      `Hello ${user.name},`,
      '',
      'We received a request to reset your Alumni Tracking System password.',
      '',
      `Your 6-digit Reset Code: ${resetData.code}`,
      `Direct Reset Link: ${resetUrl}`,
      '',
      'This code and link expire in 30 minutes. If you did not request a password reset, you can safely ignore this email.',
      '',
      'Best regards,',
      'Alumni Tracking System Security Team'
    ].join('\n');

    const html = buildEmailShell({
      eyebrow: 'ACCOUNT SECURITY · PASSWORD RESET',
      heading: 'Reset Your Password',
      bodyHtml: `
        <p style="margin:0 0 16px 0;">
          Hello <strong>${escapeHtml(user.name)}</strong>, we received a request to reset the password for your Alumni Tracking System account.
        </p>
        <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:12px; padding:18px; text-align:center; margin-bottom:20px;">
          <div style="font-size:12px; font-weight:600; text-transform:uppercase; letter-spacing:0.6px; color:#065f46; margin-bottom:6px;">
            Your 6-Digit Reset Code
          </div>
          <div style="font-family:monospace; font-size:28px; font-weight:700; letter-spacing:6px; color:#0d9373;">
            ${escapeHtml(resetData.code)}
          </div>
        </div>
        <p style="margin:0 0 20px 0;">
          You can also click the button below to reset your password directly. This link and code expire in <strong>30 minutes</strong>.
        </p>
        <a href="${escapeHtml(resetUrl)}" style="display:inline-block; background:#0d9373; color:#ffffff; text-decoration:none; padding:11px 24px; border-radius:9999px; font-weight:600; font-size:14px;">
          Reset Password &rarr;
        </a>
        <p style="margin:20px 0 0 0; font-size:12.5px; color:#6b7280;">
          If you did not request this reset, no further action is required and your current password remains secure.
        </p>
      `
    });

    return this.sendMail({
      to: user.email,
      subject,
      text,
      html,
      category: 'auth-password-reset',
      meta: {
        userId: user.id,
        resetCode: resetData.code,
        resetToken: resetData.token,
        resetUrl
      }
    });
  }
}

module.exports = new MailService();
module.exports.MailService = MailService;
