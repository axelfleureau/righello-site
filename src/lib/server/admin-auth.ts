import type { Cookies } from '@sveltejs/kit';
import { createHash } from 'crypto';
import { env } from '$env/dynamic/private';

const COOKIE_NAME = 'righello_admin';

/**
 * Senza `ADMIN_SECRET_KEY` l'area riservata e' CHIUSA: prima il token era l'hash di «righello_admin_undefined», quindi
 * chiunque poteva falsificarlo dove la chiave mancava (anteprime). Ora nessuna password e nessun cookie sono validi.
 */
const hasKey = () => typeof env.ADMIN_SECRET_KEY === 'string' && env.ADMIN_SECRET_KEY.length >= 16;

function computeToken(): string {
  return createHash('sha256')
    .update(`righello_admin_${env.ADMIN_SECRET_KEY}`)
    .digest('hex');
}

export function checkAdminPassword(password: string): boolean {
  return hasKey() && password === env.ADMIN_SECRET_KEY;
}

export function getAdminToken(): string {
  return computeToken();
}

export function isAdminAuthenticated(cookies: { get: (name: string) => string | undefined }): boolean {
  if (!hasKey()) return false;
  const token = cookies.get(COOKIE_NAME);
  if (!token) return false;
  return token === computeToken();
}

export function setAdminCookie(cookies: Pick<Cookies, 'set'>): void {
  cookies.set(COOKIE_NAME, computeToken(), {
    path: '/',
    httpOnly: true,
    sameSite: 'strict',
    secure: true,
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function deleteAdminCookie(cookies: Pick<Cookies, 'delete'>): void {
  cookies.delete(COOKIE_NAME, { path: '/' });
}

export { COOKIE_NAME };
