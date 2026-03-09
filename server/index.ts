import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { authRoutes } from './routes/authRoutes.js';
import { createApiProxy } from './proxy/apiProxy.js';
import { csrfProtection } from './middleware/csrfProtection.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8080';

// Security headers
app.use(
  helmet({
    contentSecurityPolicy: process.env.NODE_ENV === 'production'
      ? undefined
      : false, // Disable CSP in dev (Vite injects inline scripts)
  }),
);

app.use(cookieParser(process.env.COOKIE_SECRET));

// API proxy MUST be registered BEFORE express.json() to preserve raw body stream.
// Using pathFilter instead of app.use('/api') to avoid Express stripping the prefix.
app.use(createApiProxy(API_BASE_URL));

// Body parsing only for auth routes (Express handles these directly)
app.use(express.json());

// Auth routes (login, logout, /me) — handled by Express directly
app.use('/auth', csrfProtection, authRoutes(API_BASE_URL));

// In production: serve React static build
if (process.env.NODE_ENV === 'production') {
  const clientDist = path.join(__dirname, '..', 'client', 'dist');
  app.use(express.static(clientDist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`[e14-hub-front] Server running on http://localhost:${PORT}`);
  console.log(`[e14-hub-front] Proxying API to ${API_BASE_URL}`);
});
