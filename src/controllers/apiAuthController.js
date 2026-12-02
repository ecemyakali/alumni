/**
 * RESTful Authentication API Controller
 * File: src/controllers/apiAuthController.js
 * 
 * Provides RESTful JSON API endpoints for user registration & authentication:
 * - POST /api/auth/register -> Validates JSON, hashes password, assigns non-admin role, returns 201 JSON
 * - POST /api/auth/login    -> Validates credentials, issues session token, returns 200 JSON
 * - POST /api/auth/logout   -> Invalidates active session token, clears cookie, returns 200 JSON
 * - GET  /api/auth/me       -> Retrieves current authenticated user profile
 */

const userModel = require('../models/userModel');
const authUtils = require('../utils/authUtils');
const sessionManager = require('../utils/sessionManager');
const tokenManager = require('../utils/tokenManager');
const mailService = require('../services/mailService');

const apiAuthController = {
  /**
   * POST /api/auth/register
   * Registers a new user account via JSON API and triggers welcome/verification email
   */
  async register(req, res) {
    const rawData = req.body || {};

    const formData = {
      name: typeof rawData.name === 'string' ? rawData.name.trim() : '',
      email: typeof rawData.email === 'string' ? rawData.email.trim() : '',
      password: typeof rawData.password === 'string' ? rawData.password : '',
      department: typeof rawData.department === 'string' ? rawData.department.trim() : '',
      graduationYear: rawData.graduationYear !== undefined ? Number(rawData.graduationYear) : NaN,
      currentRole: typeof rawData.currentRole === 'string' ? rawData.currentRole.trim() : '',
      company: typeof rawData.company === 'string' ? rawData.company.trim() : '',
      linkedinUrl: typeof rawData.linkedinUrl === 'string' ? rawData.linkedinUrl.trim() : ''
    };

    // 1. Validate inputs
    const validation = authUtils.validateRegistration(formData);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        errors: validation.errors
      });
    }

    // 2. Email uniqueness check (409 Conflict)
    const existing = userModel.findByEmail(formData.email);
    if (existing) {
      return res.status(409).json({
        success: false,
        error: 'An account with this email address already exists.'
      });
    }

    // 3. Password hashing
    const passwordHash = authUtils.hashPassword(formData.password);

    // 4. Default non-admin role assignment (prevents role elevation)
    const assignedRole = authUtils.determineDefaultRole(formData.graduationYear);

    // 5. Create user in model
    const newUser = userModel.create({
      name: formData.name,
      email: formData.email,
      department: formData.department,
      graduationYear: formData.graduationYear,
      role: assignedRole,
      status: 'ACTIVE',
      currentRole: formData.currentRole,
      company: formData.company,
      linkedinUrl: formData.linkedinUrl,
      passwordHash
    });

    // 6. Trigger automatic welcome & verification email via MailService -> MailtrapProvider
    let emailSent = false;
    try {
      const verificationData = tokenManager.createVerificationToken(newUser);
      await mailService.sendWelcomeEmail(newUser, verificationData);
      emailSent = true;
    } catch {
      emailSent = false;
    }

    const safeUser = userModel.sanitize(newUser);

    return res.status(201).json({
      success: true,
      message: 'Account registered successfully',
      emailSent,
      data: safeUser
    });
  },

  /**
   * POST /api/auth/login
   * Authenticates user via JSON API and returns session token
   */
  login(req, res) {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Email and password are required.'
      });
    }

    const verifiedUser = userModel.verifyCredentials(email, password);
    if (!verifiedUser) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password.'
      });
    }

    if (verifiedUser.status && verifiedUser.status !== 'ACTIVE') {
      return res.status(403).json({
        success: false,
        error: `Account status is ${verifiedUser.status}. Access denied.`
      });
    }

    // Generate active session token
    const session = sessionManager.createSession(verifiedUser);
    sessionManager.setSessionCookie(res, session.token);

    const safeUser = userModel.sanitize(verifiedUser);

    return res.status(200).json({
      success: true,
      message: 'Authentication successful',
      token: session.token,
      expiresAt: session.expiresAt,
      data: safeUser
    });
  },

  /**
   * POST /api/auth/logout
   * Invalidates active session token and clears cookie
   */
  logout(req, res) {
    const token = sessionManager.extractToken(req);
    if (token) {
      sessionManager.destroySession(token);
    }
    sessionManager.clearSessionCookie(res);

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully'
    });
  },

  /**
   * GET /api/auth/me
   * Returns current authenticated user identity
   */
  getCurrentUser(req, res) {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required. No valid session or token provided.'
      });
    }

    const safeUser = userModel.sanitize(req.user);

    return res.status(200).json({
      success: true,
      data: safeUser,
      session: req.session
    });
  },

  /**
   * POST /api/auth/forgot-password
   * Generates password reset token & 6-digit code and dispatches email via MailService
   */
  async forgotPassword(req, res) {
    const email = req.body && typeof req.body.email === 'string' ? req.body.email.trim() : '';

    if (!email || !authUtils.validateEmail(email)) {
      return res.status(400).json({
        success: false,
        error: 'A valid email address is required.'
      });
    }

    const user = userModel.findByEmail(email);
    if (user) {
      try {
        const resetData = tokenManager.createPasswordResetToken(user);
        await mailService.sendPasswordResetEmail(user, resetData);
      } catch (err) {
        return res.status(502).json({
          success: false,
          error: `Failed to dispatch password reset email: ${err.message}`
        });
      }
    }

    return res.status(200).json({
      success: true,
      message: 'If an account exists for this email address, a password reset code and link have been sent.'
    });
  },

  /**
   * POST /api/auth/reset-password
   * Validates reset token or (email + 6-digit code), enforces password complexity, and updates password
   */
  resetPassword(req, res) {
    const raw = req.body || {};
    const email = typeof raw.email === 'string' ? raw.email.trim() : '';
    const token = typeof raw.token === 'string' ? raw.token.trim() : '';
    const code = typeof raw.code === 'string' ? raw.code.trim() : '';
    const newPassword = typeof raw.newPassword === 'string' ? raw.newPassword : '';

    if (!token && (!email || !code)) {
      return res.status(400).json({
        success: false,
        error: 'Either a reset token or both email and 6-digit reset code are required.'
      });
    }

    const passwordCheck = authUtils.validatePasswordComplexity(newPassword);
    if (!passwordCheck.isValid) {
      return res.status(400).json({
        success: false,
        error: passwordCheck.message
      });
    }

    const record = tokenManager.findValidResetToken({ token, email, code });
    if (!record) {
      return res.status(400).json({
        success: false,
        error: 'Invalid or expired password reset token/code.'
      });
    }

    const user = userModel.findByEmail(record.email) || userModel.findById(record.userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User account not found.'
      });
    }

    const passwordHash = authUtils.hashPassword(newPassword);
    userModel.update(user.id, { passwordHash });
    tokenManager.consumeResetToken(record.token);

    return res.status(200).json({
      success: true,
      message: 'Password has been reset successfully.'
    });
  }
};

module.exports = apiAuthController;
