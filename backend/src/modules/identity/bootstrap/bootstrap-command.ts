import type { BootstrapResult } from './bootstrap.service.js';

import {
  BootstrapAlreadyInitializedError,
  BootstrapUnsafeStateError,
} from './bootstrap.service.js';

import { InvalidBootstrapInputError, validateBootstrapInput } from './bootstrap-input.js';

import { assertPasswordAllowed, PasswordPolicyError } from '../password/password-policy.js';

export type BootstrapCommandIO = {
  ask: (label: string, hidden?: boolean) => Promise<string>;
  write: (message: string) => void;
  initialize: (input: unknown) => Promise<BootstrapResult>;
};

export class BootstrapCancelledError extends Error {
  constructor() {
    super('Inicialización cancelada.');

    this.name = 'BootstrapCancelledError';
  }
}

export async function runBootstrapCommand(io: BootstrapCommandIO): Promise<number> {
  try {
    io.write('ENJUEGO - SUPER_ADMIN BOOTSTRAP');

    const input = {
      firstName: await io.ask('Nombre: '),
      lastName: await io.ask('Apellido: '),
      email: await io.ask('Correo: '),
      password: await io.ask('Contraseña: ', true),
      confirmPassword: await io.ask('Confirmar contraseña: ', true),
    };

    const validated = validateBootstrapInput(input);

    assertPasswordAllowed(validated.password);

    io.write(`Correo normalizado: ${validated.email}`);
    io.write('Rol: SUPER_ADMIN');
    io.write('Alcance: GLOBAL');

    const confirmation = await io.ask('¿Confirmar creación? (si/no): ');

    if (confirmation.trim().toLowerCase() !== 'si') {
      io.write('Inicialización cancelada.');

      return 0;
    }

    const result = await io.initialize(input);

    io.write('SUPER_ADMIN creado correctamente.');
    io.write(`Identificador: ${result.userId}`);
    io.write(`Referencia: ${result.requestId}`);

    return 0;
  } catch (error) {
    if (error instanceof BootstrapCancelledError) {
      io.write('Inicialización cancelada.');

      return 130;
    }

    if (
      error instanceof InvalidBootstrapInputError ||
      error instanceof PasswordPolicyError ||
      error instanceof BootstrapAlreadyInitializedError ||
      error instanceof BootstrapUnsafeStateError
    ) {
      io.write(error.message);

      return 1;
    }

    io.write('No se pudo confirmar la inicialización. Revise el estado antes de reintentar.');

    return 1;
  }
}
