import {
  assertPasswordAllowed,
  isPasswordShapeValid,
  PasswordPolicyError,
} from './password-policy.js';

describe('HU-011 password policy', () => {
  it.each([
    'Example-private-passphrase',
    '  valid test passphrase  ',
    '🔑🔒'.repeat(8),
    'a'.repeat(14) + 'b',
  ])('accepts valid test passwords', (password) => {
    expect(isPasswordShapeValid(password)).toBe(true);

    expect(() => assertPasswordAllowed(password)).not.toThrow();
  });

  it.each([
    '',
    'short',
    'a'.repeat(129),
    ' '.repeat(20),
    'valid-password\n',
    'valid-password\uD800',
  ])('rejects invalid password shapes', (password) => {
    expect(isPasswordShapeValid(password)).toBe(false);

    expect(() => assertPasswordAllowed(password)).toThrow(PasswordPolicyError);
  });

  it.each([
    '123456789012345',
    'PASSWORDPASSWORD',
    ' adminadminadmin ',
    'enjuego123456789',
    'a'.repeat(32),
    '🔑'.repeat(15),
  ])('rejects locally blocked passwords', (password) => {
    expect(isPasswordShapeValid(password)).toBe(true);

    expect(() => assertPasswordAllowed(password)).toThrow(PasswordPolicyError);
  });
});
