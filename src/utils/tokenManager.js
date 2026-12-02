/**
 * ========================================================
 * Security Utility: Verification & Password Reset Token Manager
 * File: src/utils/tokenManager.js
 * ========================================================
 *
 * Manages cryptographically secure, time-limited tokens and 6-digit codes
 * for:
 *  - Email verification upon registration
 *  - Password reset flows (forgot-password / reset-password)
 */

const crypto = require('crypto');

const RESET_TOKEN_TTL_MS = 30 * 60 * 1000; // 30 minutes
const VERIFY_TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

// In-memory token stores
const resetTokens = new Map();        // token -> record
const verificationTokens = new Map(); // token -> record

function generateHexToken(bytes = 24) {
  return crypto.randomBytes(bytes).toString('hex');
}

function generateNumericCode() {
  return String(crypto.randomInt(100000, 1000000));
}

const tokenManager = {
  /**
   * Creates an email verification token & code for a newly registered user
   * @param {Object} user
   * @returns {{ token: string, code: string, email: string, userId: number, expiresAt: string }}
   */
  createVerificationToken(user) {
    const token = generateHexToken(20);
    const code = generateNumericCode();
    const expiresAt = Date.now() + VERIFY_TOKEN_TTL_MS;

    const record = {
      token,
      code,
      userId: user.id,
      email: (user.email || '').toLowerCase(),
      expiresAt
    };

    verificationTokens.set(token, record);
    return {
      token,
      code,
      email: record.email,
      userId: record.userId,
      expiresAt: new Date(expiresAt).toISOString()
    };
  },

  /**
   * Verifies and consumes an email verification token
   * @param {string} token
   * @returns {Object|null}
   */
  consumeVerificationToken(token) {
    if (!token || typeof token !== 'string') return null;
    const record = verificationTokens.get(token.trim());
    if (!record) return null;

    verificationTokens.delete(token.trim());
    if (Date.now() > record.expiresAt) {
      return null;
    }
    return record;
  },

  /**
   * Creates a password reset token & 6-digit code for a user.
   * Invalidates any prior active reset tokens for the same email.
   * @param {Object} user
   * @returns {{ token: string, code: string, email: string, userId: number, expiresAt: string }}
   */
  createPasswordResetToken(user) {
    const normalizedEmail = (user.email || '').toLowerCase();

    // Invalidate older reset tokens for the same user
    for (const [key, val] of resetTokens.entries()) {
      if (val.email === normalizedEmail) {
        resetTokens.delete(key);
      }
    }

    const token = generateHexToken(24);
    const code = generateNumericCode();
    const expiresAt = Date.now() + RESET_TOKEN_TTL_MS;

    const record = {
      token,
      code,
      userId: user.id,
      email: normalizedEmail,
      expiresAt
    };

    resetTokens.set(token, record);
    return {
      token,
      code,
      email: record.email,
      userId: record.userId,
      expiresAt: new Date(expiresAt).toISOString()
    };
  },

  /**
   * Finds a valid (non-expired) password reset record by either token or (email + 6-digit code)
   * @param {Object} params
   * @param {string} [params.token]
   * @param {string} [params.email]
   * @param {string} [params.code]
   * @returns {Object|null}
   */
  findValidResetToken({ token, email, code } = {}) {
    const now = Date.now();

    if (token && typeof token === 'string' && token.trim()) {
      const record = resetTokens.get(token.trim());
      if (record && now <= record.expiresAt) {
        if (!email || record.email === email.trim().toLowerCase()) {
          return record;
        }
      }
    }

    if (email && code && typeof email === 'string' && typeof code === 'string') {
      const cleanEmail = email.trim().toLowerCase();
      const cleanCode = code.trim();
      for (const record of resetTokens.values()) {
        if (record.email === cleanEmail && record.code === cleanCode && now <= record.expiresAt) {
          return record;
        }
      }
    }

    return null;
  },

  /**
   * Consumes (deletes) a password reset record after successful password update
   * @param {string} token
   */
  consumeResetToken(token) {
    if (token) {
      resetTokens.delete(token);
    }
  },

  /**
   * Clears all tokens (for test isolation)
   */
  clearAll() {
    resetTokens.clear();
    verificationTokens.clear();
  }
};

module.exports = tokenManager;
