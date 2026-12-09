/**
 * Express Application Configuration
 * File: src/app.js
 * 
 * Configures global middlewares, registers Swagger UI documentation,
 * and mounts the modular routing system.
 */

const dotenv = require('dotenv');
dotenv.config({ quiet: true });

const path = require('path');
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./config/swagger');
const routes = require('./routes');
const { logger, notFoundGuardian, errorGuardian, attachUser } = require('./middlewares');

const app = express();

// Trust first reverse proxy hop (required on Render.com for accurate req.ip, req.protocol, and Secure cookies)
app.set('trust proxy', 1);

// Global Middlewares
// 0. Lightweight CORS Support (configurable via CORS_ORIGIN / APP_URL)
app.use((req, res, next) => {
  const allowedOrigin = process.env.CORS_ORIGIN || process.env.APP_URL || process.env.BASE_URL || process.env.RENDER_EXTERNAL_URL || '';
  const requestOrigin = req.headers.origin;
  if (requestOrigin && (allowedOrigin === '*' || (allowedOrigin && requestOrigin === allowedOrigin.replace(/\/+$/, '')))) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin === '*' ? '*' : requestOrigin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }
  return next();
});

// 1. Terminal Request Logger (logs method, route, res type, duration, time)
app.use(logger);

// 2. Static public assets (favicon.svg, etc.) — served publicly without authentication
app.use(express.static(path.join(__dirname, '..', 'public'), { maxAge: '1d' }));
app.get('/favicon.ico', (req, res) => res.redirect(301, '/favicon.svg'));

// 3. Body Parsing (JSON and URL-encoded)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4. Session & User Context Decorator
app.use(attachUser);

// Swagger UI API Documentation: GET /api/swagger and /api/docs
const swaggerOptions = {
  customSiteTitle: 'Alumunity API Docs',
  customfavIcon: '/favicon.svg'
};

app.use('/api/swagger', swaggerUi.serve, swaggerUi.setup(swaggerDocument, swaggerOptions));
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, swaggerOptions));

// Mount routes at both root and /alumni prefix for maximum flexibility
app.use('/', routes);
app.use('/alumni', routes);

// Generic 404 View Route: GET /404
app.get('/404', notFoundGuardian);

// 404 Guardian Middleware: Catches all unhandled routes, returns reason, redirects invalid web requests
app.use(notFoundGuardian);

// 5xx Guardian Middleware: Intercepts unhandled errors, logs to logs/error.logs, returns 500 with reason
app.use(errorGuardian);

module.exports = app;
