import { runBootstrapTerminal } from './bootstrap-terminal.js';

void runBootstrapTerminal({
  input: process.stdin,
  output: process.stderr,
  args: process.argv.slice(2),

  initialize: async (input) => {
    const { initializeBootstrap } = await import('./bootstrap.module.js');

    return initializeBootstrap(input);
  },
})
  .then((code) => {
    process.exitCode = code;
  })
  .catch(() => {
    process.stderr.write('No se pudo completar el comando administrativo.\n');

    process.exitCode = 1;
  });
