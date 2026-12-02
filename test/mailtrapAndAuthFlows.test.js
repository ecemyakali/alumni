/**
 * Test Suite: Mailtrap Integration, Admin Mail Test & Auth Email Flows
 * File: test/mailtrapAndAuthFlows.test.js
 *
 * Verifies:
 * 1. Controller -> Service -> Provider architecture for Mailtrap (mailtrap.io)
 * 2. Admin Panel Mail Test UI, form endpoint (/admin/mail/test), and API (/api/admin/mail/test, /api/admin/mail/status)
 * 3. Automatic Register welcome/verification email flow (Web & API) + /verify-email
 * 4. Automatic Forgot Password & Reset Password email flow (Web & API) with 6-digit code & reset link
 */

process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');
const userModel = require('../src/models/userModel');
const authUtils = require('../src/utils/authUtils');
const sessionManager = require('../src/utils/sessionManager');
const tokenManager = require('../src/utils/tokenManager');
const mailService = require('../src/services/mailService');
const { MailtrapProvider } = require('../src/providers/mailtrapProvider');

test('Mailtrap Integration, Admin Mail Test & Auth Email Flows Suite', async (suite) => {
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
    tokenManager.clearAll();
    mailService.clearLogs();
  });

  function createLoggedInUser({ name, email, role = 'alumni', password = 'Password123!' }) {
    const passwordHash = authUtils.hashPassword(password);
    const user = userModel.create({
      name,
      email,
      department: 'Computer Engineering',
      graduationYear: 2022,
      role,
      status: 'ACTIVE',
      passwordHash
    });
    const session = sessionManager.createSession(user);
    return { user, token: session.token, cookie: `alumni_session=${session.token}` };
  }

  // ========================================================
  // 1. Provider & Service Layer Unit Tests
  // ========================================================
  await suite.test('1. MailtrapProvider delegates send() to custom SMTP transporter and returns delivery metadata', async () => {
    let capturedPayload = null;
    const mockTransporter = {
      async sendMail(payload) {
        capturedPayload = payload;
        return {
          messageId: '<test-123@mailtrap.io>',
          accepted: [payload.to],
          rejected: [],
          response: '250 2.0.0 Ok'
        };
      },
      async verify() {
        return true;
      }
    };

    const provider = new MailtrapProvider(mockTransporter);
    const verification = await provider.verifyConnection();
    assert.strictEqual(verification.ok, true);

    const result = await provider.send({
      to: 'alumni@example.com',
      subject: 'Provider Unit Test',
      text: 'Plain text body',
      html: '<p>HTML body</p>'
    });

    assert.strictEqual(result.success, true);
    assert.strictEqual(result.provider, 'mailtrap');
    assert.strictEqual(result.messageId, '<test-123@mailtrap.io>');
    assert.strictEqual(capturedPayload.to, 'alumni@example.com');
    assert.strictEqual(capturedPayload.subject, 'Provider Unit Test');
  });

  await suite.test('2. MailService validates recipient and records delivery logs', async () => {
    await assert.rejects(
      () => mailService.sendTestEmail({ to: 'invalid-email' }),
      /valid recipient email/i
    );

    const res = await mailService.sendTestEmail({
      to: 'verify@example.com',
      subject: 'Custom Subject',
      message: 'Hello Mailtrap!'
    });

    assert.strictEqual(res.success, true);
    assert.strictEqual(res.provider, 'mailtrap');

    const logs = mailService.getRecentLogs(5);
    assert.strictEqual(logs.length, 1);
    assert.strictEqual(logs[0].category, 'admin-test');
    assert.strictEqual(logs[0].to, 'verify@example.com');
    assert.strictEqual(logs[0].subject, 'Custom Subject');
  });

  // ========================================================
  // 2. Admin Panel Mail Test Integration Tests
  // ========================================================
  await suite.test('3. Admin Panel renders Mailtrap Integration & Mail Test card', async () => {
    const { cookie } = createLoggedInUser({
      name: 'Admin Ece',
      email: 'ece@example.com',
      role: 'admin'
    });

    const res = await fetch(`${baseUrl}/admin`, {
      headers: { Cookie: cookie, Accept: 'text/html' }
    });
    assert.strictEqual(res.status, 200);
    const html = await res.text();
    assert.ok(html.includes('Mailtrap Integration'));
    assert.ok(html.includes('action="/admin/mail/test"'));
    assert.ok(html.includes('Send Test Email'));
    assert.ok(html.includes('Recent Email Delivery Log'));
  });

  await suite.test('4. Non-admin users are blocked from Admin Mail Test endpoints', async () => {
    const { cookie } = createLoggedInUser({
      name: 'Regular Alum',
      email: 'alum@example.com',
      role: 'alumni'
    });

    const webRes = await fetch(`${baseUrl}/admin/mail/test`, {
      method: 'POST',
      headers: {
        Cookie: cookie,
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'text/html'
      },
      body: new URLSearchParams({ to: 'test@example.com' })
    });
    assert.strictEqual(webRes.status, 403);

    const apiRes = await fetch(`${baseUrl}/api/admin/mail/test`, {
      method: 'POST',
      headers: {
        Cookie: cookie,
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({ to: 'test@example.com' })
    });
    assert.strictEqual(apiRes.status, 403);
  });

  await suite.test('5. Admin POST /admin/mail/test and POST /api/admin/mail/test send & log test emails', async () => {
    const { cookie } = createLoggedInUser({
      name: 'Admin Ece',
      email: 'ece@example.com',
      role: 'admin'
    });

    // Web form submission
    const formRes = await fetch(`${baseUrl}/admin/mail/test`, {
      method: 'POST',
      redirect: 'manual',
      headers: {
        Cookie: cookie,
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'text/html'
      },
      body: new URLSearchParams({
        to: 'inbox@mailtrap.test',
        subject: 'Admin Panel Test',
        message: 'Testing Mailtrap from Admin Panel'
      })
    });

    assert.strictEqual(formRes.status, 302);
    const location = formRes.headers.get('location') || '';
    assert.ok(location.startsWith('/admin?success='), `Unexpected redirect: ${location}`);
    assert.ok(location.includes('#mail-test'));

    // JSON API test email
    const apiRes = await fetch(`${baseUrl}/api/admin/mail/test`, {
      method: 'POST',
      headers: {
        Cookie: cookie,
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        to: 'api-test@mailtrap.test',
        subject: 'API Mail Test',
        message: 'JSON diagnostic test'
      })
    });

    assert.strictEqual(apiRes.status, 200);
    const apiJson = await apiRes.json();
    assert.strictEqual(apiJson.success, true);
    assert.strictEqual(apiJson.data.provider, 'mailtrap');

    // Status endpoint returns config & both delivery logs
    const statusRes = await fetch(`${baseUrl}/api/admin/mail/status`, {
      headers: { Cookie: cookie, Accept: 'application/json' }
    });
    assert.strictEqual(statusRes.status, 200);
    const statusJson = await statusRes.json();
    assert.strictEqual(statusJson.success, true);
    assert.strictEqual(statusJson.config.provider, 'mailtrap');
    assert.strictEqual(statusJson.logs.length, 2);
  });

  // ========================================================
  // 3. Auth Email Flows: Register (Welcome/Verification)
  // ========================================================
  await suite.test('6. Web POST /register automatically triggers welcome/verification email & /verify-email works', async () => {
    const res = await fetch(`${baseUrl}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'text/html'
      },
      body: new URLSearchParams({
        name: 'Aylin Kaya',
        email: 'aylin.kaya@alumni.edu',
        password: 'StrongPassword1!',
        department: 'Computer Science',
        graduationYear: '2021',
        currentRole: 'Backend Engineer',
        company: 'CloudTech'
      })
    });

    assert.strictEqual(res.status, 201);
    const html = await res.text();
    assert.ok(html.includes('welcome and verification email has been sent'));

    const logs = mailService.getRecentLogs(5);
    assert.strictEqual(logs.length, 1);
    assert.strictEqual(logs[0].category, 'auth-register');
    assert.strictEqual(logs[0].to, 'aylin.kaya@alumni.edu');
    assert.ok(logs[0].subject.includes('Welcome'));
    assert.ok(logs[0].meta && logs[0].meta.verifyUrl);

    // Follow verification link
    const verifyPath = new URL(logs[0].meta.verifyUrl).pathname + new URL(logs[0].meta.verifyUrl).search;
    const verifyRes = await fetch(`${baseUrl}${verifyPath}`, { redirect: 'manual' });
    assert.strictEqual(verifyRes.status, 302);
    assert.ok((verifyRes.headers.get('location') || '').includes('/login?verified=true'));
  });

  await suite.test('7. API POST /api/auth/register automatically triggers welcome/verification email', async () => {
    const res = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: 'Mert Demir',
        email: 'mert.demir@alumni.edu',
        password: 'StrongPassword1!',
        department: 'Industrial Engineering',
        graduationYear: 2020
      })
    });

    assert.strictEqual(res.status, 201);
    const json = await res.json();
    assert.strictEqual(json.success, true);
    assert.strictEqual(json.emailSent, true);

    const logs = mailService.getRecentLogs(5);
    assert.strictEqual(logs.length, 1);
    assert.strictEqual(logs[0].category, 'auth-register');
    assert.strictEqual(logs[0].to, 'mert.demir@alumni.edu');
  });

  // ========================================================
  // 4. Auth Email Flows: Forgot Password & Reset Password
  // ========================================================
  await suite.test('8. Web Forgot Password -> Reset Password flow sends reset email and updates password', async () => {
    createLoggedInUser({
      name: 'Deniz Yilmaz',
      email: 'deniz@alumni.edu',
      password: 'OldPassword1!'
    });

    // 1. GET /forgot-password
    const getForgot = await fetch(`${baseUrl}/forgot-password`);
    assert.strictEqual(getForgot.status, 200);
    const forgotHtml = await getForgot.text();
    assert.ok(forgotHtml.includes('Forgot Your Password?'));

    // 2. POST /forgot-password triggers reset email
    const postForgot = await fetch(`${baseUrl}/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'text/html' },
      body: new URLSearchParams({ email: 'deniz@alumni.edu' })
    });
    assert.strictEqual(postForgot.status, 200);

    const logs = mailService.getRecentLogs(5);
    assert.strictEqual(logs.length, 1);
    assert.strictEqual(logs[0].category, 'auth-password-reset');
    assert.strictEqual(logs[0].to, 'deniz@alumni.edu');
    const { resetCode, resetToken } = logs[0].meta;
    assert.ok(resetCode && resetCode.length === 6);
    assert.ok(resetToken && resetToken.length >= 32);

    // 3. GET /reset-password
    const getReset = await fetch(`${baseUrl}/reset-password?email=deniz@alumni.edu`);
    assert.strictEqual(getReset.status, 200);

    // 4. POST /reset-password with 6-digit code
    const postReset = await fetch(`${baseUrl}/reset-password`, {
      method: 'POST',
      redirect: 'manual',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'text/html' },
      body: new URLSearchParams({
        email: 'deniz@alumni.edu',
        code: resetCode,
        newPassword: 'NewSecurePassword9!',
        confirmPassword: 'NewSecurePassword9!'
      })
    });
    assert.strictEqual(postReset.status, 302);
    assert.ok((postReset.headers.get('location') || '').includes('/login?reset=true'));

    // 5. Verify old password no longer works, new password succeeds
    assert.strictEqual(userModel.verifyCredentials('deniz@alumni.edu', 'OldPassword1!'), null);
    const verified = userModel.verifyCredentials('deniz@alumni.edu', 'NewSecurePassword9!');
    assert.ok(verified && verified.email === 'deniz@alumni.edu');
  });

  await suite.test('9. API Forgot Password & Reset Password flow works with reset token and prevents token reuse', async () => {
    createLoggedInUser({
      name: 'Can Ozturk',
      email: 'can@alumni.edu',
      password: 'OldPassword1!'
    });

    // Request password reset
    const forgotRes = await fetch(`${baseUrl}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email: 'can@alumni.edu' })
    });
    assert.strictEqual(forgotRes.status, 200);
    const forgotJson = await forgotRes.json();
    assert.strictEqual(forgotJson.success, true);

    const logs = mailService.getRecentLogs(5);
    assert.strictEqual(logs.length, 1);
    assert.strictEqual(logs[0].category, 'auth-password-reset');
    const { resetToken } = logs[0].meta;

    // Reset password using token
    const resetRes = await fetch(`${baseUrl}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        token: resetToken,
        newPassword: 'BrandNewPassword2!'
      })
    });
    assert.strictEqual(resetRes.status, 200);
    const resetJson = await resetRes.json();
    assert.strictEqual(resetJson.success, true);

    // Reusing the same token must fail with 400
    const reuseRes = await fetch(`${baseUrl}/api/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        token: resetToken,
        newPassword: 'AnotherPassword3!'
      })
    });
    assert.strictEqual(reuseRes.status, 400);

    // Verify new credentials work
    const verified = userModel.verifyCredentials('can@alumni.edu', 'BrandNewPassword2!');
    assert.ok(verified && verified.email === 'can@alumni.edu');
  });
});
