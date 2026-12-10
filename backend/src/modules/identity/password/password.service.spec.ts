import { PasswordService } from './password.service.js';
import { PasswordPolicyError } from './password-policy.js';

const password = 'fixture password only for tests';

const referenceHash =
  '$argon2id$v=19$m=65536,t=3,p=1$AAECAwQFBgcICQoLDA0ODw$53bH/7wF3UITrtKVpgtnG4UsLuh59YRW2q0VZJ9Z5Yk';

describe('HU-011 password service', () => {
  const service = new PasswordService();

  it('creates a PHC encoded Argon2id hash', async () => {
    const hash = await service.hash(password);

    expect(hash).toMatch(
      /^\$argon2id\$v=19\$m=65536,t=3,p=1\$[A-Za-z0-9+/]{22}\$[A-Za-z0-9+/]{43}$/
    );

    expect(hash).not.toContain(password);
  });

  it('generates a different salt for each hash', async () => {
    const first = await service.hash(password);
    const second = await service.hash(password);

    expect(first.split('$')[4]).not.toBe(second.split('$')[4]);

    expect(first).not.toBe(second);
  });

  it('verifies a newly generated password hash', async () => {
    const hash = await service.hash(password);

    await expect(service.verify(password, hash)).resolves.toBe(true);
  });

  it('matches an independent reference vector', async () => {
    await expect(service.verify(password, referenceHash)).resolves.toBe(true);
  });

  it('rejects an incorrect password', async () => {
    await expect(service.verify('incorrect fixture password', referenceHash)).resolves.toBe(false);
  });

  it('preserves Unicode and whitespace exactly', async () => {
    const value = '  Contraseña de prueba 🔑  ';
    const hash = await service.hash(value);

    await expect(service.verify(value, hash)).resolves.toBe(true);

    await expect(service.verify(value.trim(), hash)).resolves.toBe(false);
  });

  it('rejects blocked passwords before hashing', async () => {
    await expect(service.hash('passwordpassword')).rejects.toThrow(PasswordPolicyError);
  });

  it.each(['', 'short', 'a'.repeat(129)])('rejects invalid verification input', async (value) => {
    await expect(service.verify(value, referenceHash)).resolves.toBe(false);
  });

  it.each([
    '',
    'not-a-hash',
    referenceHash.replace('argon2id', 'argon2i'),
    referenceHash.replace('v=19', 'v=16'),
    referenceHash.replace('m=65536', 'm=999999999'),
    referenceHash.replace('t=3', 't=1'),
    referenceHash.replace('p=1', 'p=8'),
    referenceHash.slice(0, -1),
    referenceHash + '\n',
    referenceHash.replace('DA0ODw$', 'DA0ODx$'),
    referenceHash.slice(0, -1) + 'l',
  ])('rejects malformed or unsupported hashes', async (hash) => {
    await expect(service.verify(password, hash)).resolves.toBe(false);
  });
});
