import { createInterface } from 'node:readline/promises';
import { type Readable, Writable } from 'node:stream';

import { BootstrapCancelledError, runBootstrapCommand } from './bootstrap-command.js';

import type { BootstrapResult } from './bootstrap.service.js';

export type BootstrapTerminalOptions = {
  input: Readable & { isTTY?: boolean };
  output: Writable & { isTTY?: boolean };
  args: readonly string[];
  initialize: (input: unknown) => Promise<BootstrapResult>;
};

export async function runBootstrapTerminal(options: BootstrapTerminalOptions): Promise<number> {
  if (!options.input.isTTY || !options.output.isTTY) {
    options.output.write('Se requiere una terminal interactiva.\n');

    return 1;
  }

  if (options.args.length !== 0) {
    options.output.write('No se admiten argumentos de inicialización.\n');

    return 1;
  }

  let muted = true;

  const output = new Writable({
    write(chunk: Buffer | string, _encoding, callback) {
      if (!muted) {
        options.output.write(chunk);
      }

      callback();
    },
  });

  const controller = new AbortController();

  const terminal = createInterface({
    input: options.input,
    output,
    terminal: true,
    historySize: 0,
  });

  terminal.on('SIGINT', () => {
    controller.abort();
  });

  terminal.once('close', () => {
    controller.abort();
  });

  try {
    return await runBootstrapCommand({
      ask: async (label, hidden = false) => {
        if (controller.signal.aborted) {
          throw new BootstrapCancelledError();
        }

        muted = hidden;

        if (hidden) {
          options.output.write(label);
        }

        try {
          const answer = await terminal.question(hidden ? '' : label, {
            signal: controller.signal,
          });

          if (controller.signal.aborted) {
            throw new BootstrapCancelledError();
          }

          return answer;
        } catch (error) {
          if (controller.signal.aborted) {
            throw new BootstrapCancelledError();
          }

          throw error;
        } finally {
          muted = true;

          if (hidden) {
            options.output.write('\n');
          }
        }
      },

      write: (message) => {
        options.output.write(`${message}\n`);
      },

      initialize: async (input) => {
        if (controller.signal.aborted) {
          throw new BootstrapCancelledError();
        }

        terminal.close();

        return options.initialize(input);
      },
    });
  } finally {
    terminal.close();
    output.end();
  }
}
