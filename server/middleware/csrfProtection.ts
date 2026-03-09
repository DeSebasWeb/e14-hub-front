import type { Request, Response, NextFunction } from 'express';

export function csrfProtection(req: Request, res: Response, next: NextFunction): void {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    next();
    return;
  }

  const cookieToken = req.cookies?.e14_csrf as string | undefined;

  // No cookie yet (first login) → skip CSRF check
  if (!cookieToken) {
    next();
    return;
  }

  const headerToken = req.headers['x-csrf-token'] as string | undefined;

  if (!headerToken || cookieToken !== headerToken) {
    res.status(403).json({ error: 'Token CSRF inválido' });
    return;
  }

  next();
}
