import { describe, expect, it, vi } from 'vitest';

/** Senza chiave l'area riservata resta chiusa: il token non e' falsificabile (difetto trovato il 18/12/2026 impostando le credenziali sull'anteprima). */
describe('admin-auth senza ADMIN_SECRET_KEY', () => {
  it('rifiuta password e cookie, anche quello calcolato con «undefined»', async () => {
    vi.resetModules();
    vi.doMock('$env/dynamic/private', () => ({ env: {} }));
    const { checkAdminPassword, isAdminAuthenticated } = await import('./admin-auth');
    const { createHash } = await import('node:crypto');
    const forged = createHash('sha256').update('righello_admin_undefined').digest('hex');
    expect(checkAdminPassword('undefined')).toBe(false);
    expect(checkAdminPassword('')).toBe(false);
    expect(isAdminAuthenticated({ get: () => forged })).toBe(false);
  });

  it('con una chiave vera accetta solo quella', async () => {
    vi.resetModules();
    vi.doMock('$env/dynamic/private', () => ({ env: { ADMIN_SECRET_KEY: 'una-chiave-di-prova-lunga-abbastanza' } }));
    const { checkAdminPassword } = await import('./admin-auth');
    expect(checkAdminPassword('una-chiave-di-prova-lunga-abbastanza')).toBe(true);
    expect(checkAdminPassword('altra')).toBe(false);
  });
});
