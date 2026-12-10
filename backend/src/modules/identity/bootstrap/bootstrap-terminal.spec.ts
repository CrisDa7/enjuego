import { PassThrough, Writable } from 'node:stream';

import { vi } from 'vitest';

import type { BootstrapResult } from './bootstrap.service.js';
import { runBootstrapTerminal } from './bootstrap-terminal.js';

const password = 'Fixture private terminal password 2026';

const result: BootstrapResult = {
  userId: '550e8400-e29b-41d4-a716-446655440001',
  assignmentId: '550e8400-e29b-41d4-a716-446655440002',
  requestId: '550e8400-e29b-41d4-a716-446655440003',
  role: 'SUPER_ADMIN',
  scope: 'GLOBAL',
};

function createHarness(inputTTY = true, outputTTY = true, args: string[] = []) {
  let transcript = '';

  const input = Object.assign(new PassThrough(), { isTTY: inputTTY });

  const output = Object.assign(
    new Writable({
      write(chunk: Buffer, _encoding, callback) {
        transcript += chunk.toString('utf8');
        callback();
      },
    }),
    { isTTY: outputTTY }
  );

  const initialize = vi.fn().mockResolvedValue(result);

  function run() {
    return runBootstrapTerminal({
      input,
      output,
      args,
      initialize,
    });
  }

  async function waitForPrompt(label: string) {
    await vi.waitFor(() => {
      expect(transcript).toContain(label);
    });
  }

  async function answer(label: string, value: string) {
    await waitForPrompt(label);

    input.write(`${value}\r`);
  }

  async function enterIdentity() {
    await answer('Nombre: ', 'Test');
    await answer('Apellido: ', 'Administrator');
    await answer('Correo: ', 'ADMIN@EXAMPLE.TEST');
  }

  async function enterCredentials(confirmation = password) {
    await enterIdentity();

    await answer('Contraseña: ', password);

    await answer('Confirmar contraseña: ', confirmation);
  }

  return {
    input,
    output,
    initialize,
    run,
    waitForPrompt,
    answer,
    enterIdentity,
    enterCredentials,
    transcript: () => transcript,
  };
}

describe('HU-011 interactive bootstrap terminal', () => {
  it.each([
    [false, true],
    [true, false],
  ])('rejects non-interactive streams', async (inputTTY, outputTTY) => {
    const io = createHarness(inputTTY, outputTTY);

    await expect(io.run()).resolves.toBe(1);

    expect(io.initialize).not.toHaveBeenCalled();

    expect(io.transcript()).toContain('Se requiere una terminal interactiva.');
  });

  it('rejects command line arguments without exposing them', async () => {
    const io = createHarness(true, true, ['fixture-sensitive-argument']);

    await expect(io.run()).resolves.toBe(1);

    expect(io.initialize).not.toHaveBeenCalled();

    expect(io.transcript()).toContain('No se admiten argumentos de inicialización.');

    expect(io.transcript()).not.toContain('fixture-sensitive-argument');
  });

  it('accepts interactive confirmation without echoing passwords', async () => {
    const io = createHarness();

    const done = io.run();

    await io.enterCredentials();

    await io.answer('¿Confirmar creación? (si/no): ', 'si');

    await expect(done).resolves.toBe(0);

    expect(io.initialize).toHaveBeenCalledTimes(1);

    expect(io.initialize).toHaveBeenCalledWith({
      firstName: 'Test',
      lastName: 'Administrator',
      email: 'ADMIN@EXAMPLE.TEST',
      password,
      confirmPassword: password,
    });

    expect(io.transcript()).toContain('SUPER_ADMIN creado correctamente.');

    expect(io.transcript()).not.toContain(password);
  });

  it('cancels without connecting to the database', async () => {
    const io = createHarness();

    const done = io.run();

    await io.enterCredentials();

    await io.answer('¿Confirmar creación? (si/no): ', 'no');

    await expect(done).resolves.toBe(0);

    expect(io.initialize).not.toHaveBeenCalled();

    expect(io.transcript()).toContain('Inicialización cancelada.');

    expect(io.transcript()).not.toContain(password);
  });

  it('rejects different passwords without displaying them', async () => {
    const io = createHarness();

    const done = io.run();

    const confirmation = 'Different private fixture password';

    await io.enterCredentials(confirmation);

    await expect(done).resolves.toBe(1);

    expect(io.initialize).not.toHaveBeenCalled();

    expect(io.transcript()).not.toContain(password);

    expect(io.transcript()).not.toContain(confirmation);
  });

  it('handles Ctrl+C during visible input', async () => {
    const io = createHarness();

    const done = io.run();

    await io.waitForPrompt('Nombre: ');

    io.input.write('\x03');

    await expect(done).resolves.toBe(130);

    expect(io.initialize).not.toHaveBeenCalled();
  });

  it('handles Ctrl+C during hidden password input', async () => {
    const io = createHarness();

    const done = io.run();

    await io.enterIdentity();

    await io.waitForPrompt('Contraseña: ');

    io.input.write(password);
    io.input.write('\x03');

    await expect(done).resolves.toBe(130);

    expect(io.initialize).not.toHaveBeenCalled();

    expect(io.transcript()).not.toContain(password);
  });

  it('handles end of input without persistence', async () => {
    const io = createHarness();

    const done = io.run();

    await io.waitForPrompt('Nombre: ');

    io.input.end();

    await expect(done).resolves.toBe(130);

    expect(io.initialize).not.toHaveBeenCalled();
  });

  it('does not expose errors from database initialization', async () => {
    const io = createHarness();

    io.initialize.mockRejectedValueOnce(new Error('Private fixture database details'));

    const done = io.run();

    await io.enterCredentials();

    await io.answer('¿Confirmar creación? (si/no): ', 'si');

    await expect(done).resolves.toBe(1);

    expect(io.transcript()).not.toContain('Private fixture database details');

    expect(io.transcript()).not.toContain(password);
  });
});
