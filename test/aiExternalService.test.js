/**
 * Test Suite: External AI Service (Controller -> Service -> Provider)
 * File: test/aiExternalService.test.js
 *
 * Verifies:
 * 1. AiProvider delegates to Gemini REST API via injectable fetch and handles fallback cleanly
 * 2. AiService builds domain prompts & logs bio, career advice, and announcement draft generations
 * 3. Profile Dashboard UI trigger (/profile -> POST /profile/ai/bio) generates & saves alumni bio
 * 4. Admin Panel UI trigger (/admin -> POST /admin/ai/announcement-draft) generates announcement draft
 * 5. REST API endpoints (/api/ai/bio, /api/ai/career-advice, /api/ai/status) enforce auth/RBAC
 */

process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');
const userModel = require('../src/models/userModel');
const authUtils = require('../src/utils/authUtils');
const sessionManager = require('../src/utils/sessionManager');
const aiService = require('../src/services/aiService');
const { AiProvider } = require('../src/providers/aiProvider');

test('External AI Service (Controller -> Service -> Provider) Suite', async (suite) => {
  let server;
  let baseUrl;

  suite.before(() => {
    server = app.listen(0);
    const port = server.address().port;
    baseUrl = `http://127.0.0.1:${port}`;
  });

  suite.after(() => {
    if (server) server.close();
  });

  suite.beforeEach(() => {
    userModel.clear();
    sessionManager.clearAll();
    aiService.clearLogs();
  });

  function createLoggedInUser({ name, email, role = 'alumni' }) {
    const passwordHash = authUtils.hashPassword('Password123!');
    const user = userModel.create({
      name,
      email,
      department: 'Computer Engineering',
      graduationYear: 2021,
      role,
      status: 'ACTIVE',
      currentRole: 'Staff Engineer',
      company: 'Acme Cloud',
      passwordHash
    });
    const session = sessionManager.createSession(user);
    return { user, token: session.token, cookie: `alumni_session=${session.token}` };
  }

  await suite.test('1. AiProvider calls Gemini REST API via custom fetch and parses candidate text', async () => {
    let capturedUrl = '';
    const mockFetch = async (url) => {
      capturedUrl = url;
      return {
        ok: true,
        status: 200,
        async json() {
          return {
            candidates: [
              {
                content: {
                  parts: [{ text: 'Polished Gemini AI biography output.' }]
                }
              }
            ]
          };
        }
      };
    };

    const provider = new AiProvider(mockFetch);
    const result = await provider.generateText({
      prompt: 'Write an alumni bio',
      systemInstruction: 'Be concise'
    });

    assert.strictEqual(result.success, true);
    assert.strictEqual(result.provider, 'gemini');
    assert.strictEqual(result.mode, 'custom');
    assert.strictEqual(result.text, 'Polished Gemini AI biography output.');
    assert.ok(capturedUrl.includes(':generateContent?key='));
  });

  await suite.test('2. Profile Dashboard renders AI Bio Assistant and POST /profile/ai/bio saves bio', async () => {
    const { user, cookie } = createLoggedInUser({
      name: 'Selin Demir',
      email: 'selin@alumni.edu',
      role: 'alumni'
    });

    // Verify UI trigger is rendered on /profile
    const getRes = await fetch(`${baseUrl}/profile`, {
      headers: { Cookie: cookie, Accept: 'text/html' }
    });
    assert.strictEqual(getRes.status, 200);
    const profileHtml = await getRes.text();
    assert.ok(profileHtml.includes('AI Bio Assistant'));
    assert.ok(profileHtml.includes('action="/profile/ai/bio"'));

    // Trigger bio generation and save
    const postRes = await fetch(`${baseUrl}/profile/ai/bio`, {
      method: 'POST',
      headers: {
        Cookie: cookie,
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'text/html'
      },
      body: new URLSearchParams({
        tone: 'mentorship',
        applyToBio: 'true'
      })
    });

    assert.strictEqual(postRes.status, 200);
    const updatedHtml = await postRes.text();
    assert.ok(updatedHtml.includes('Generated Alumni Biography'));
    assert.ok(updatedHtml.includes('Selin Demir'));

    // Verify bio was persisted to userModel
    const refreshed = userModel.findById(user.id);
    assert.ok(refreshed.bio && refreshed.bio.includes('Selin Demir'));
  });

  await suite.test('3. Admin Panel renders AI Announcement Assistant and POST /admin/ai/announcement-draft works', async () => {
    const { cookie } = createLoggedInUser({
      name: 'Admin Ece',
      email: 'ece@example.com',
      role: 'admin'
    });

    const getRes = await fetch(`${baseUrl}/admin`, {
      headers: { Cookie: cookie, Accept: 'text/html' }
    });
    assert.strictEqual(getRes.status, 200);
    const adminHtml = await getRes.text();
    assert.ok(adminHtml.includes('AI Announcement Assistant'));
    assert.ok(adminHtml.includes('action="/admin/ai/announcement-draft"'));

    const postRes = await fetch(`${baseUrl}/admin/ai/announcement-draft`, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        Cookie: cookie,
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'text/html'
      },
      body: new URLSearchParams({
        topic: 'Spring Tech Mentorship Summit',
        audience: 'Engineering Alumni'
      })
    });

    assert.strictEqual(postRes.status, 302);
    const location = postRes.headers.get('location') || '';
    assert.ok(location.includes('aiDraft='));
    assert.ok(location.includes('#ai-assistant'));
  });

  await suite.test('4. REST API /api/ai/bio, /api/ai/career-advice, and /api/ai/status enforce auth & RBAC', async () => {
    // Unauthenticated request rejected
    const unauthRes = await fetch(`${baseUrl}/api/ai/bio`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ tone: 'executive' })
    });
    assert.strictEqual(unauthRes.status, 401);

    // Authenticated alumni can call /api/ai/bio and /api/ai/career-advice
    const { cookie: alumCookie } = createLoggedInUser({
      name: 'Baris Akin',
      email: 'baris@alumni.edu',
      role: 'alumni'
    });

    const bioRes = await fetch(`${baseUrl}/api/ai/bio`, {
      method: 'POST',
      headers: {
        Cookie: alumCookie,
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({ tone: 'executive' })
    });
    assert.strictEqual(bioRes.status, 200);
    const bioJson = await bioRes.json();
    assert.strictEqual(bioJson.success, true);
    assert.ok(bioJson.data.text.includes('Baris Akin'));

    const adviceRes = await fetch(`${baseUrl}/api/ai/career-advice`, {
      method: 'POST',
      headers: {
        Cookie: alumCookie,
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({ targetGoal: 'Become Principal Distributed Systems Architect' })
    });
    assert.strictEqual(adviceRes.status, 200);
    const adviceJson = await adviceRes.json();
    assert.strictEqual(adviceJson.success, true);
    assert.ok(adviceJson.data.text.includes('Principal Distributed Systems Architect'));

    // Non-admin blocked from /api/ai/status
    const forbiddenStatus = await fetch(`${baseUrl}/api/ai/status`, {
      headers: { Cookie: alumCookie, Accept: 'application/json' }
    });
    assert.strictEqual(forbiddenStatus.status, 403);

    // Admin allowed on /api/ai/status
    const { cookie: adminCookie } = createLoggedInUser({
      name: 'Admin Ece',
      email: 'ece@example.com',
      role: 'admin'
    });
    const statusRes = await fetch(`${baseUrl}/api/ai/status`, {
      headers: { Cookie: adminCookie, Accept: 'application/json' }
    });
    assert.strictEqual(statusRes.status, 200);
    const statusJson = await statusRes.json();
    assert.strictEqual(statusJson.success, true);
    assert.strictEqual(statusJson.config.provider, 'gemini');
    assert.strictEqual(statusJson.logs.length, 2);
  });
});
