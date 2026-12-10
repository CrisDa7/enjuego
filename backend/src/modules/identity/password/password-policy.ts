const blockedPasswords = new Set([
  'passwordpassword',
  'password123456789',
  'password12345678',
  '123456789012345',
  '1234567890123456',
  '123456789123456',
  'qwertyuiopasdfgh',
  'qwertyuiop123456',
  'administrator123',
  'adminadminadmin',
  'admin1234567890',
  'contraseñacontraseña',
  'contrasena123456',
  'enjuego123456789',
  'enjuegoenjuegoenjuego',
]);

export function isPasswordShapeValid(value: string): boolean {
  const length = Array.from(value).length;

  return length >= 15 && length <= 128 && value.trim().length > 0 && !/[\p{Cc}\p{Cs}]/u.test(value);
}

export class PasswordPolicyError extends Error {
  constructor() {
    super('La contraseña no cumple la política de seguridad.');

    this.name = 'PasswordPolicyError';
  }
}

export function assertPasswordAllowed(value: string): void {
  if (
    !isPasswordShapeValid(value) ||
    blockedPasswords.has(value.trim().toLowerCase()) ||
    /^(.)\1+$/u.test(value)
  ) {
    throw new PasswordPolicyError();
  }
}
