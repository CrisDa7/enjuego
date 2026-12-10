import { InvalidBootstrapInputError, validateBootstrapInput } from './bootstrap-input.js';

const password = 'fixture password only for tests';

const validInput = {
  firstName: 'Test',
  lastName: 'Administrator',
  email: 'admin@example.test',
  password,
  confirmPassword: password,
};

describe('HU-011 bootstrap input validation', () => {
  it('accepts valid input without returning password confirmation', () => {
    expect(validateBootstrapInput(validInput)).toEqual({
      firstName: 'Test',
      lastName: 'Administrator',
      email: 'admin@example.test',
      password,
    });
  });

  it('normalizes names and email', () => {
    const result = validateBootstrapInput({
      ...validInput,
      firstName: '  Cristian  ',
      lastName: '  Ajila  ',
      email: '  ADMIN@EXAMPLE.TEST  ',
    });

    expect(result.firstName).toBe('Cristian');
    expect(result.lastName).toBe('Ajila');
    expect(result.email).toBe('admin@example.test');
  });

  it('preserves password whitespace exactly', () => {
    const value = `  ${password}  `;

    const result = validateBootstrapInput({
      ...validInput,
      password: value,
      confirmPassword: value,
    });

    expect(result.password).toBe(value);
  });

  it.each([15, 128])('accepts password length boundary %i', (length) => {
    const value = 'a'.repeat(length);

    expect(
      validateBootstrapInput({
        ...validInput,
        password: value,
        confirmPassword: value,
      }).password
    ).toBe(value);
  });

  it('supports Unicode names and password characters', () => {
    const value = '🔐'.repeat(15);

    const result = validateBootstrapInput({
      ...validInput,
      firstName: 'José',
      lastName: 'Muñoz',
      password: value,
      confirmPassword: value,
    });

    expect(result.firstName).toBe('José');
    expect(result.lastName).toBe('Muñoz');
    expect(result.password).toBe(value);
  });

  const invalidCases: [string, unknown][] = [
    ['null input', null],

    ['missing first name', { ...validInput, firstName: undefined }],

    ['blank first name', { ...validInput, firstName: '   ' }],

    ['blank last name', { ...validInput, lastName: '' }],

    ['excessive name length', { ...validInput, firstName: 'a'.repeat(101) }],

    ['name containing control characters', { ...validInput, firstName: 'Test\nUser' }],

    ['invalid email', { ...validInput, email: 'invalid-email' }],

    ['non-ASCII email', { ...validInput, email: 'josé@example.test' }],

    [
      'excessive email length',
      {
        ...validInput,
        email: `${'a'.repeat(255)}@example.test`,
      },
    ],

    [
      'short password',
      {
        ...validInput,
        password: 'a'.repeat(14),
        confirmPassword: 'a'.repeat(14),
      },
    ],

    [
      'excessive password length',
      {
        ...validInput,
        password: 'a'.repeat(129),
        confirmPassword: 'a'.repeat(129),
      },
    ],

    [
      'whitespace-only password',
      {
        ...validInput,
        password: ' '.repeat(20),
        confirmPassword: ' '.repeat(20),
      },
    ],

    [
      'password containing control characters',
      {
        ...validInput,
        password: `${password}\n`,
        confirmPassword: `${password}\n`,
      },
    ],

    [
      'password containing invalid Unicode',
      {
        ...validInput,
        password: `${password}\uD800`,
        confirmPassword: `${password}\uD800`,
      },
    ],

    [
      'password confirmation mismatch',
      {
        ...validInput,
        confirmPassword: 'different password',
      },
    ],

    ['invalid password type', { ...validInput, password: 123456789 }],

    ['injected role', { ...validInput, role: 'SUPER_ADMIN' }],

    ['injected scope', { ...validInput, scope: 'GLOBAL' }],
  ];

  it.each(invalidCases)('rejects %s', (_name, input) => {
    expect(() => validateBootstrapInput(input)).toThrow(InvalidBootstrapInputError);
  });

  it('returns a controlled error without sensitive input', () => {
    expect(() =>
      validateBootstrapInput({
        ...validInput,
        password: 'SECRET_VALUE',
        confirmPassword: 'SECRET_VALUE',
      })
    ).toThrow(/^Los datos de inicialización no son válidos\.$/);
  });
});
