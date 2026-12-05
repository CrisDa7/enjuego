import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { resolveConfig } from 'vite';

try {
  const config = await resolveConfig(
    {
      configFile: resolve('vite.config.ts'),
      mode: 'environment-check',
    },
    'build'
  );

  const env = JSON.parse(config.define.__ENJUEGO_ENV__);

  assert.ok(env.VITE_APP_NAME);

  assert.ok(Number.isInteger(config.server.port));

  assert.equal(config.server.strictPort, true);

  assert.equal(config.preview.port, config.server.port);

  console.log(
    JSON.stringify({
      env,
      port: config.server.port,
      host: config.server.host,
      proxy: config.server.proxy['/api'].target,
    })
  );

  process.exit(0);
} catch (error) {
  const message = error instanceof Error ? error.message : '';

  if (
    message.startsWith('Invalid frontend configuration:') ||
    message.startsWith('Invalid Vite configuration:')
  ) {
    console.error(message);
    process.exit(2);
  }

  console.error('Unexpected configuration resolution failure');
  process.exit(1);
}
