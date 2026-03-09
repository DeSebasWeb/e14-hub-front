import { Router } from 'express';
import type { Request, Response } from 'express';
import crypto from 'node:crypto';
import { loginRateLimiter } from '../middleware/rateLimiter.js';

export function authRoutes(apiBaseUrl: string): Router {
  const router = Router();

  router.post('/login', loginRateLimiter, async (req: Request, res: Response) => {
    try {
      const { username, password } = req.body as { username?: string; password?: string };

      if (!username || !password) {
        res.status(400).json({ error: 'Usuario y contraseña son requeridos' });
        return;
      }

      const backendRes = await fetch(`${apiBaseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!backendRes.ok) {
        const errorBody = await backendRes.json().catch(() => ({}));
        res.status(backendRes.status).json(errorBody);
        return;
      }

      const { token } = (await backendRes.json()) as { token: string };

      // Decode JWT payload (no verification needed — we trust the backend on internal network)
      const payload = JSON.parse(
        Buffer.from(token.split('.')[1], 'base64url').toString(),
      ) as { sub: string; rol: string; iat: number; exp: number };

      const maxAgeMs = (payload.exp - payload.iat) * 1000;
      const isProduction = process.env.NODE_ENV === 'production';

      // httpOnly cookie — inaccessible to JavaScript
      res.cookie('e14_token', token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: 'strict',
        maxAge: maxAgeMs,
        path: '/',
      });

      // CSRF token — readable by JS for double-submit pattern
      const csrfToken = crypto.randomBytes(32).toString('hex');
      res.cookie('e14_csrf', csrfToken, {
        httpOnly: false,
        secure: isProduction,
        sameSite: 'strict',
        maxAge: maxAgeMs,
        path: '/',
      });

      // Return user info (NOT the JWT token)
      res.json({
        username: payload.sub,
        rol: payload.rol,
        expiresAt: payload.exp * 1000,
      });
    } catch (err) {
      console.error('Login proxy error:', err);
      res.status(502).json({ error: 'Servicio backend no disponible' });
    }
  });

  router.post('/logout', (_req: Request, res: Response) => {
    res.clearCookie('e14_token', { path: '/' });
    res.clearCookie('e14_csrf', { path: '/' });
    res.json({ success: true });
  });

  router.get('/me', (req: Request, res: Response) => {
    const token = req.cookies?.e14_token as string | undefined;

    if (!token) {
      res.status(401).json({ authenticated: false });
      return;
    }

    try {
      const payload = JSON.parse(
        Buffer.from(token.split('.')[1], 'base64url').toString(),
      ) as { sub: string; rol: string; exp: number };

      if (payload.exp * 1000 < Date.now()) {
        res.clearCookie('e14_token', { path: '/' });
        res.clearCookie('e14_csrf', { path: '/' });
        res.status(401).json({ authenticated: false });
        return;
      }

      res.json({
        authenticated: true,
        username: payload.sub,
        rol: payload.rol,
        expiresAt: payload.exp * 1000,
      });
    } catch {
      res.status(401).json({ authenticated: false });
    }
  });

  return router;
}
