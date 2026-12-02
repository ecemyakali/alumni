/**
 * ========================================================
 * Service Layer: AI Career & Content Assistant Service
 * File: src/services/aiService.js
 * ========================================================
 *
 * Business-level AI orchestration layer following the
 * Controller -> Service -> Provider architectural pattern.
 *
 * Responsibilities:
 * - Construct domain-specific prompts for alumni bios, career advice, and announcements
 * - Validate inputs & sanitize parameters
 * - Delegate generation requests to AiProvider (Google Gemini API)
 * - Track recent AI generation logs for diagnostics & testing
 */

const defaultProvider = require('../providers/aiProvider');

const ALLOWED_TONES = ['professional', 'executive', 'mentorship'];

class AiService {
  constructor(provider = defaultProvider) {
    this.provider = provider;
    this.logs = [];
    this.maxLogs = 30;
  }

  setProvider(provider) {
    this.provider = provider;
  }

  getStatus() {
    return this.provider.getConfigSummary();
  }

  getRecentLogs(limit = 10) {
    return this.logs.slice(0, limit);
  }

  clearLogs() {
    this.logs = [];
  }

  _recordLog(entry) {
    this.logs.unshift(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs.length = this.maxLogs;
    }
  }

  /**
   * Generates a polished Alumni Biography tailored to the member's profile
   */
  async generateAlumniBio({
    name,
    department = 'Engineering',
    graduationYear = 2024,
    currentRole = 'Alumni Member',
    company = '',
    tone = 'professional'
  } = {}) {
    const cleanName = typeof name === 'string' && name.trim() ? name.trim() : 'Alumni Member';
    const cleanTone = ALLOWED_TONES.includes((tone || '').toLowerCase())
      ? tone.toLowerCase()
      : 'professional';

    const companyClause = company ? ` at ${company}` : '';
    const prompt = [
      `Write a concise, 2-3 sentence ${cleanTone} alumni biography in English for:`,
      `Name: ${cleanName}`,
      `Department: ${department}`,
      `Graduation Year: Class of ${graduationYear}`,
      `Current Role: ${currentRole}${companyClause}`,
      'Highlight academic roots, current professional impact, and openness to alumni networking.'
    ].join('\n');

    const fallbackGenerator = () => {
      if (cleanTone === 'executive') {
        return `${cleanName} (Class of ${graduationYear}, ${department}) serves as ${currentRole}${companyClause}, driving strategic innovation and measurable industry outcomes. Committed to lifelong leadership, ${cleanName} actively bridges academic excellence with global executive networks.`;
      }
      if (cleanTone === 'mentorship') {
        return `${cleanName} is a proud Class of ${graduationYear} ${department} graduate currently working as ${currentRole}${companyClause}. Passionate about giving back to the university community, ${cleanName} welcomes students and fellow alumni for career guidance, portfolio reviews, and 1-on-1 mentorship.`;
      }
      return `${cleanName} is a Class of ${graduationYear} ${department} graduate currently serving as ${currentRole}${companyClause}. Combining strong academic foundations with hands-on industry experience, ${cleanName} connects with fellow graduates to share insights and advance career opportunities.`;
    };

    const result = await this.provider.generateText({
      prompt,
      systemInstruction: 'You are an expert university alumni relations copywriter. Return only the bio paragraph.',
      fallbackGenerator
    });

    this._recordLog({
      action: 'generate-bio',
      tone: cleanTone,
      subject: cleanName,
      provider: result.provider,
      mode: result.mode,
      model: result.model,
      timestamp: result.timestamp
    });

    return result;
  }

  /**
   * Generates tailored career & mentorship advice for an alumni member
   */
  async generateCareerAdvice({ currentRole = '', department = '', targetGoal = '' } = {}) {
    const cleanGoal = typeof targetGoal === 'string' ? targetGoal.trim() : '';
    if (!cleanGoal) {
      throw new Error('A target career goal is required to generate career advice.');
    }

    const prompt = [
      'Provide 3 concise, actionable career strategy recommendations in English for an alumnus with:',
      `Department: ${department || 'General'}`,
      `Current Role: ${currentRole || 'Early-Career Professional'}`,
      `Target Goal: ${cleanGoal}`
    ].join('\n');

    const fallbackGenerator = () => [
      `1. Leverage Alumni Mentors: Connect with senior ${department || 'industry'} graduates in the Alumni Directory who already hold roles aligned with "${cleanGoal}".`,
      `2. Highlight Transferable Impact: Quantify key outcomes from your work as ${currentRole || 'a contributor'} and tailor your profile bio and LinkedIn headline toward "${cleanGoal}".`,
      `3. Target Referral Pipelines: Monitor the Career Opportunities board for alumni-referred openings and request warm introductions prior to applying.`
    ].join('\n');

    const result = await this.provider.generateText({
      prompt,
      systemInstruction: 'You are an executive career coach for university alumni. Keep advice concise and actionable.',
      fallbackGenerator
    });

    this._recordLog({
      action: 'career-advice',
      subject: cleanGoal.slice(0, 60),
      provider: result.provider,
      mode: result.mode,
      model: result.model,
      timestamp: result.timestamp
    });

    return result;
  }

  /**
   * Generates an institutional announcement draft for administrators
   */
  async generateAnnouncementDraft({ topic = '', audience = 'All Alumni & Students' } = {}) {
    const cleanTopic = typeof topic === 'string' ? topic.trim() : '';
    if (!cleanTopic) {
      throw new Error('An announcement topic is required.');
    }

    const prompt = [
      `Draft a crisp, engaging university alumni announcement (3-4 sentences) about: "${cleanTopic}".`,
      `Target audience: ${audience}.`,
      'Include a clear call to action.'
    ].join('\n');

    const fallbackGenerator = () =>
      `We are delighted to invite ${audience} to our upcoming initiative: ${cleanTopic}. This event brings together verified graduates, faculty mentors, and industry partners for knowledge sharing, networking, and career growth. Reserve your spot through the Alumni Tracking System portal today and share this update with your graduating class!`;

    const result = await this.provider.generateText({
      prompt,
      systemInstruction: 'You are a university communications director. Return a polished announcement paragraph.',
      fallbackGenerator
    });

    this._recordLog({
      action: 'announcement-draft',
      subject: cleanTopic.slice(0, 60),
      provider: result.provider,
      mode: result.mode,
      model: result.model,
      timestamp: result.timestamp
    });

    return result;
  }
}

module.exports = new AiService();
module.exports.AiService = AiService;
