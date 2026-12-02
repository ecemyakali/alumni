/**
 * AI Assistant Routes
 * File: src/routes/aiRoutes.js
 *
 * Mounts web UI triggers and REST API endpoints for the external AI service
 * (Controller -> aiService -> aiProvider):
 * - POST /profile/ai/bio              -> Generate AI bio from user profile dashboard (requireAuth)
 * - POST /admin/ai/announcement-draft -> Generate AI announcement draft from Admin Panel (requireAdmin)
 * - POST /api/ai/bio                  -> REST API bio generator (requireAuth)
 * - POST /api/ai/career-advice        -> REST API career advice generator (requireAuth)
 * - GET  /api/ai/status               -> REST API provider status & logs (requireAdmin)
 */

const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const { requireAuth, requireAdmin } = require('../middlewares/authMiddleware');

router.post('/profile/ai/bio', requireAuth, (req, res) => aiController.handleGenerateProfileBio(req, res));
router.post('/admin/ai/announcement-draft', requireAdmin, (req, res) => aiController.handleGenerateAdminDraft(req, res));

router.post('/api/ai/bio', requireAuth, (req, res) => aiController.apiGenerateBio(req, res));
router.post('/api/ai/career-advice', requireAuth, (req, res) => aiController.apiGenerateCareerAdvice(req, res));
router.get('/api/ai/status', requireAdmin, (req, res) => aiController.apiGetStatus(req, res));

module.exports = router;
