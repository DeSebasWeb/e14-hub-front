import type { AuthUser, LoginCredentials } from '../types/auth.ts';
import { apiFetch } from './apiClient.ts';

export async function login(credentials: LoginCredentials): Promise<AuthUser> {
  return apiFetch<AuthUser>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export async function logout(): Promise<void> {
  await apiFetch<{ success: boolean }>('/auth/logout', {
    method: 'POST',
  });
}

export async function checkAuth(): Promise<AuthUser> {
  const data = await apiFetch<AuthUser & { authenticated: boolean }>('/auth/me', {
    skipAuthRedirect: true,
  });
  if (!data.authenticated) {
    throw new Error('No autenticado');
  }
  return { username: data.username, rol: data.rol, expiresAt: data.expiresAt };
}
