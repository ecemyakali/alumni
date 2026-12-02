/**
 * ========================================================
 * Controller Layer: AI Assistant Controller
 * File: src/controllers/aiController.js
 * ========================================================
 *
 * Follows Controller -> Service (aiService) -> Provider (aiProvider / Gemini)
 *
 * Routes:
 * - POST /profile/ai/bio              -> Authenticated alumni generates (and optionally applies) AI bio
 * - POST /admin/ai/announcement-draft -> Admin generates AI announcement draft from Admin Panel
 * - POST /api/ai/bio                  -> JSON API bio generator
 * - POST /api/ai/career-advice        -> JSON API career advice generator
 * - GET  /api/ai/status               -> Admin JSON API status & logs
 */

const aiService = require('../services/aiService');
const userModel = require('../models/userModel');
const profileView = require('../views/profileView');

const aiController = {
  /**
   * POST /profile/ai/bio
   * Generates a tailored alumni bio and renders it on /profile (optionally saving to user bio)
   */
  async handleGenerateProfileBio(req, res) {
    if (!req.user) {
      return res.redirect(302, '/login?redirect=%2Fprofile');
    }

    const user = userModel.findById(req.user.id) || req.user;
    const tone = (req.body && req.body.tone) || 'professional';
    const applyToBio = req.body && (req.body.applyToBio === 'true' || req.body.applyToBio === 'on');

    try {
      const result = await aiService.generateAlumniBio({
        name: user.name,
        department: user.department,
        graduationYear: user.graduationYear,
        currentRole: user.currentRole,
        company: user.company,
        tone
      });

      let updatedUser = user;
      let successMessage = `AI Bio generated via ${result.provider} (${result.mode}).`;

      if (applyToBio) {
        updatedUser = userModel.update(user.id, { bio: result.text }) || user;
        Object.assign(req.user, updatedUser);
        successMessage = `AI Bio generated via ${result.provider} (${result.mode}) and saved to your profile!`;
      }

      return res.status(200).send(profileView.renderProfilePage({
        currentUser: updatedUser,
        successMessage,
        aiGeneratedBio: result.text,
        aiStatus: aiService.getStatus()
      }));
    } catch (err) {
      return res.status(502).send(profileView.renderProfilePage({
        currentUser: user,
        errorMessage: `AI generation failed: ${err.message}`,
        aiStatus: aiService.getStatus()
      }));
    }
  },

  /**
   * POST /admin/ai/announcement-draft
   * Generates an announcement draft via AI from the Admin Panel
   */
  async handleGenerateAdminDraft(req, res) {
    const topic = req.body && typeof req.body.topic === 'string' ? req.body.topic.trim() : '';
    const audience = req.body && typeof req.body.audience === 'string' ? req.body.audience.trim() : 'All Alumni & Students';

    if (!topic) {
      return res.redirect(302, `/admin?error=${encodeURIComponent('Please enter a topic for the AI announcement draft.')}#ai-assistant`);
    }

    try {
      const result = await aiService.generateAnnouncementDraft({ topic, audience });
      return res.redirect(
        302,
        `/admin?success=${encodeURIComponent(`AI Announcement Draft generated via ${result.provider} (${result.mode}).`)}&aiDraft=${encodeURIComponent(result.text)}#ai-assistant`
      );
    } catch (err) {
      return res.redirect(302, `/admin?error=${encodeURIComponent(`AI generation failed: ${err.message}`)}#ai-assistant`);
    }
  },

  /**
   * POST /api/ai/bio
   * REST API endpoint to generate an alumni biography
   */
  async apiGenerateBio(req, res) {
    const raw = req.body || {};
    const user = req.user || {};

    try {
      const result = await aiService.generateAlumniBio({
        name: raw.name || user.name,
        department: raw.department || user.department,
        graduationYear: raw.graduationYear || user.graduationYear,
        currentRole: raw.currentRole || user.currentRole,
        company: raw.company || user.company,
        tone: raw.tone || 'professional'
      });

      return res.status(200).json({
        success: true,
        data: result
      });
    } catch (err) {
      return res.status(502).json({
        success: false,
        error: err.message
      });
    }
  },

  /**
   * POST /api/ai/career-advice
   * REST API endpoint to generate career advice
   */
  async apiGenerateCareerAdvice(req, res) {
    const raw = req.body || {};
    const user = req.user || {};

    if (!raw.targetGoal || typeof raw.targetGoal !== 'string' || !raw.targetGoal.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Field "targetGoal" is required.'
      });
    }

    try {
      const result = await aiService.generateCareerAdvice({
        currentRole: raw.currentRole || user.currentRole,
        department: raw.department || user.department,
        targetGoal: raw.targetGoal
      });

      return res.status(200).json({
        success: true,
        data: result
      });
    } catch (err) {
      return res.status(502).json({
        success: false,
        error: err.message
      });
    }
  },

  /**
   * GET /api/ai/status
   * Returns AI Provider configuration summary and recent usage logs (Admin only)
   */
  apiGetStatus(req, res) {
    return res.status(200).json({
      success: true,
      config: aiService.getStatus(),
      logs: aiService.getRecentLogs(10)
    });
  }
};

module.exports = aiController;
