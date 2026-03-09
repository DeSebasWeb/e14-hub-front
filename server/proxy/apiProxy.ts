import { createProxyMiddleware } from 'http-proxy-middleware';
import type { Request } from 'express';

export function createApiProxy(target: string) {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    pathFilter: '/api',
    on: {
      proxyReq: (proxyReq, req) => {
        const token = (req as Request).cookies?.e14_token;

        if (token) {
          proxyReq.setHeader('Authorization', `Bearer ${token}`);
        }

        proxyReq.removeHeader('cookie');
      },
      error: (err, req, res) => {
        console.error(`[proxy] ERROR ${req.method} ${req.url}:`, err.message);
        const response = res as import('http').ServerResponse;
        if (!response.headersSent) {
          response.writeHead(502, { 'Content-Type': 'application/json' });
          response.end(JSON.stringify({ error: 'Servicio backend no disponible' }));
        }
      },
    },
  });
}
