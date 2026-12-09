require('dotenv').config({ quiet: true });

const fs = require('fs');
const path = require('path');
const app = require('./src/app');
const authUtils = require('./src/utils/authUtils');
const userModel = require('./src/models/userModel');
const announcementModel = require('./src/models/announcementModel');
const jobPostingModel = require('./src/models/jobPostingModel');
const userFactory = require('./factories/userFactory');
const announcementFactory = require('./factories/announcementFactory');
const jobPostingFactory = require('./factories/jobPostingFactory');

// Ensure local logs directory exists (safe on ephemeral filesystems like Render)
const logsDir = path.join(process.cwd(), 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// Warn when running in production without an external PostgreSQL database
if (process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL) {
  console.warn('[Storage Warning]: DATABASE_URL is not set. Running with ephemeral in-memory storage; data resets on restart/deploy.');
}

// Idempotent helper to insert a seed user only if email/name does not already exist
function seedUserIfMissing(userData) {
  if (!userData || !userData.email) return;
  const existingByEmail = userModel.findByEmail(userData.email);
  if (existingByEmail) return;
  const normalizedName = (userData.name || '').trim().toLowerCase();
  const existingByName = userModel.findAll().find(
    u => (u.name || '').trim().toLowerCase() === normalizedName
  );
  if (existingByName) return;
  userModel.create(userData);
}

// Auto-seed in-memory store idempotently if empty on initial boot
if (userModel.count() === 0) {
  const adminPassword = process.env.ADMIN_PASSWORD || 'AdminPass123!';
  seedUserIfMissing({
    name: 'Ece Yakali',
    email: 'ece@example.com',
    department: 'Computer Engineering',
    graduationYear: 2024,
    role: 'admin',
    status: 'ACTIVE',
    currentRole: 'Lead Platform Architect',
    company: 'Alumni Network',
    passwordHash: authUtils.hashPassword(adminPassword)
  });
  userFactory.reset();
  userFactory.buildMany(10).forEach(u => seedUserIfMissing(u));
}
if (announcementModel.count() === 0) {
  announcementFactory.buildMany(5).forEach(a => announcementModel.create(a));
}
if (jobPostingModel.count() === 0) {
  jobPostingFactory.buildMany(5).forEach(j => jobPostingModel.create(j));
}

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const PUBLIC_URL = (process.env.APP_URL || process.env.BASE_URL || process.env.RENDER_EXTERNAL_URL || `http://localhost:${PORT}`).replace(/\/+$/, '');

app.listen(PORT, HOST, () => {
  console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on http://${HOST}:${PORT}`);
  console.log(`Public URL: ${PUBLIC_URL}`);
  console.log(`Health Check: ${PUBLIC_URL}/api/health`);
  console.log(`Swagger Docs: ${PUBLIC_URL}/api/swagger`);
});

// Optional secondary port only in local development when explicitly requested
const ALT_PORT = Number(process.env.ALT_PORT);
if (process.env.NODE_ENV !== 'production' && ALT_PORT && ALT_PORT !== PORT) {
  app.listen(ALT_PORT, HOST, () => {
    console.log(`Server also listening on http://${HOST}:${ALT_PORT}`);
  });
}
