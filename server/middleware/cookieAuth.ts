import type { Request, Response, NextFunction } from 'express';

export function cookieAuth(req: Request, _res: Response, next: NextFunction): void {
  const token = req.cookies?.e14_token as string | undefined;
  if (token) {
    req.headers['authorization'] = `Bearer ${token}`;
  }
  next();
}
