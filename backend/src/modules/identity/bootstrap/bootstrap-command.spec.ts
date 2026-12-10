import { vi } from 'vitest';

import type { BootstrapResult } from './bootstrap.service.js';

import {
  BootstrapAlreadyInitializedError,
  BootstrapUnsafeStateError,
} from './bootstrap.service.js';

import { BootstrapCancelledError, runBootstrapCommand } from './bootstrap-command.js';

const password = 'Fixture CLI private password';

const result: BootstrapResult = {
  userId: '550e8400-e29b-41d4-a716-446655440001',
  assignmentId: '550e8400-e29b-41d4-a716-446655440002',
  requestId: '550e8400-e29b-41d4-a716-446655440003',
  role: 'SUPER_ADMIN',
  scope: 'GLOBAL',
};

function fixture(
  answers = ['Test', 'Administrator', 'ADMIN@EXAMPLE.TEST', password, password, 'si']
) {
  const pending = [...answers];

  const ask = vi.fn(async (_label: string, _hidden = false) => pending.shift() ?? '');

  const write = vi.fn();

  const initialize = vi.fn().mockResolvedValue(result);

  return {
    ask,
    write,
    initialize,
  };
}

describe('HU-011 bootstrap command', () => {
  it('initializes after explicit confirmation', async () => {
    const io = fixture();

    await expect(runBootstrapCommand(io)).resolves.toBe(0);

    expect(io.initialize).toHaveBeenCalledTimes(1);

    expect(io.initialize).toHaveBeenCalledWith({
      firstName: 'Test',
      lastName: 'Administrator',
      email: 'ADMIN@EXAMPLE.TEST',
      password,
      confirmPassword: password,
    });

    expect(io.write).toHaveBeenCalledWith('SUPER_ADMIN creado correctamente.');

    expect(io.write).toHaveBeenCalledWith(`Referencia: ${result.requestId}`);
  });

  it('requests both passwords without echo', async () => {
    const io = fixture();

    await runBootstrapCommand(io);

    expect(io.ask).toHaveBeenCalledWith('Contraseña: ', true);

    expect(io.ask).toHaveBeenCalledWith('Confirmar contraseña: ', true);

    expect(JSON.stringify(io.write.mock.calls)).not.toContain(password);
  });

  it.each(['no', '', 'yes'])(
    'does not persist without explicit confirmation: %s',
    async (confirmation) => {
      const io = fixture([
        'Test',
        'Administrator',
        'admin@example.test',
        password,
        password,
        confirmation,
      ]);

      await expect(runBootstrapCommand(io)).resolves.toBe(0);

      expect(io.initialize).not.toHaveBeenCalled();

      expect(io.write).toHaveBeenCalledWith('Inicialización cancelada.');
    }
  );

  it('rejects invalid email before persistence', async () => {
    const io = fixture(['Test', 'Administrator', 'invalid-email', password, password, 'si']);

    await expect(runBootstrapCommand(io)).resolves.toBe(1);

    expect(io.initialize).not.toHaveBeenCalled();
  });

  it('rejects mismatched password confirmation', async () => {
    const io = fixture([
      'Test',
      'Administrator',
      'admin@example.test',
      password,
      'Different fixture password',
      'si',
    ]);

    await expect(runBootstrapCommand(io)).resolves.toBe(1);

    expect(io.initialize).not.toHaveBeenCalled();
  });

  it('rejects blocked passwords before persistence', async () => {
    const io = fixture([
      'Test',
      'Administrator',
      'admin@example.test',
      'passwordpassword',
      'passwordpassword',
      'si',
    ]);

    await expect(runBootstrapCommand(io)).resolves.toBe(1);

    expect(io.initialize).not.toHaveBeenCalled();
  });

  it('handles interrupted input safely', async () => {
    const io = fixture();

    io.ask.mockRejectedValueOnce(new BootstrapCancelledError());

    await expect(runBootstrapCommand(io)).resolves.toBe(130);

    expect(io.initialize).not.toHaveBeenCalled();
  });

  it.each([new BootstrapAlreadyInitializedError(), new BootstrapUnsafeStateError()])(
    'returns controlled initialization errors',
    async (error) => {
      const io = fixture();

      io.initialize.mockRejectedValueOnce(error);

      await expect(runBootstrapCommand(io)).resolves.toBe(1);

      expect(io.write).toHaveBeenCalledWith(error.message);
    }
  );

  it('never exposes unknown internal error details', async () => {
    const io = fixture();

    io.initialize.mockRejectedValueOnce(new Error('Private fixture database secret'));

    await expect(runBootstrapCommand(io)).resolves.toBe(1);

    expect(JSON.stringify(io.write.mock.calls)).not.toContain('Private fixture database secret');
  });
});
