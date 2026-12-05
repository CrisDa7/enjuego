import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';

for (const file of [
  '.env',
  '.env.local',
  '.env.environment-check',
  '.env.environment-check.local',
]) {
  assert.ok(!existsSync(file), `Environment check requires isolation from ${file}`);
}

const cleanEnv = Object.fromEntries(
  Object.entries(process.env).filter(
    ([key]) =>
      !key.startsWith('VITE_') &&
      !key.startsWith('DEV_') &&
      key !== 'NODE_ENV' &&
      key !== 'NODE_OPTIONS'
  )
);

const cases = [
  {
    name: 'Default configuration',
    env: {},
    expected: {
      port: 3039,
      host: '127.0.0.1',
      proxy: 'http://127.0.0.1:5056',
    },
  },
  {
    name: 'Invalid application environment',
    env: { VITE_APP_ENV: 'unknown' },
    field: 'VITE_APP_ENV',
  },
  {
    name: 'Invalid API URL',
    env: { VITE_API_BASE_URL: 'invalid-url' },
    field: 'VITE_API_BASE_URL',
  },
  {
    name: 'Port above maximum',
    env: { DEV_SERVER_PORT: '65536' },
    field: 'DEV_SERVER_PORT',
  },
  {
    name: 'Invalid proxy target',
    env: { DEV_API_PROXY_TARGET: 'invalid-url' },
    field: 'DEV_API_PROXY_TARGET',
  },
  {
    name: 'Production without public URL',
    env: { VITE_APP_ENV: 'production' },
    field: 'VITE_PUBLIC_APP_URL',
  },
  {
    name: 'Production with HTTP public URL',
    env: {
      VITE_APP_ENV: 'production',
      VITE_PUBLIC_APP_URL: 'http://example.com',
    },
    field: 'VITE_PUBLIC_APP_URL',
  },
  {
    name: 'Valid HTTPS production configuration',
    env: {
      VITE_APP_ENV: 'production',
      VITE_PUBLIC_APP_URL: 'https://example.com',
      VITE_API_BASE_URL: 'https://api.example.com/api/v1',
    },
  },
  {
    name: 'Valid custom development port',
    env: { DEV_SERVER_PORT: '3040' },
    expected: { port: 3040 },
  },
  {
    name: 'Non-numeric development port',
    env: { DEV_SERVER_PORT: 'abc' },
    field: 'DEV_SERVER_PORT',
  },
  {
    name: 'Zero development port',
    env: { DEV_SERVER_PORT: '0' },
    field: 'DEV_SERVER_PORT',
  },
  {
    name: 'Invalid development host',
    env: { DEV_SERVER_HOST: 'invalid-host' },
    field: 'DEV_SERVER_HOST',
  },
  {
    name: 'Valid custom proxy',
    env: {
      DEV_API_PROXY_TARGET: 'http://127.0.0.1:3000',
    },
    expected: {
      proxy: 'http://127.0.0.1:3000',
    },
  },
  {
    name: 'Production with insecure API URL',
    env: {
      VITE_APP_ENV: 'production',
      VITE_PUBLIC_APP_URL: 'https://example.com',
      VITE_API_BASE_URL: 'http://api.example.com/api/v1',
    },
    field: 'VITE_API_BASE_URL',
  },
  {
    name: 'Staging without public URL',
    env: { VITE_APP_ENV: 'staging' },
    field: 'VITE_PUBLIC_APP_URL',
  },
  {
    name: 'Private variables excluded from public configuration',
    env: {
      DATABASE_URL: 'PRIVATE_TEST_SENTINEL',
      JWT_SECRET: 'PRIVATE_TEST_SENTINEL',
      VITE_UNKNOWN_SECRET: 'PRIVATE_TEST_SENTINEL',
    },
    privateCheck: true,
  },
];

let passed = 0;

for (const [index, test] of cases.entries()) {
  const id = `CP-ENV-F${String(index + 1).padStart(2, '0')}`;

  const result = spawnSync(process.execPath, [resolve('scripts/resolve-environment.mjs')], {
    cwd: process.cwd(),
    env: {
      ...cleanEnv,
      ...test.env,
    },
    encoding: 'utf8',
    timeout: 30000,
  });

  assert.ifError(result.error);

  assert.equal(result.signal, null);

  if (test.field) {
    assert.equal(result.status, 2, `${id}: expected validation failure`);

    assert.ok(result.stderr.includes(test.field), `${id}: expected validation field missing`);
  } else {
    assert.equal(result.status, 0, `${id}: valid configuration rejected`);

    const config = JSON.parse(result.stdout.trim().split('\n').at(-1));

    assert.ok(config.env.VITE_APP_NAME);

    assert.equal(config.env.VITE_APP_ENV, test.env.VITE_APP_ENV ?? 'development');

    assert.equal(config.env.VITE_API_BASE_URL, test.env.VITE_API_BASE_URL ?? '/api/v1');

    for (const [key, value] of Object.entries(test.expected ?? {})) {
      assert.equal(config[key], value);
    }

    if (test.privateCheck) {
      assert.ok(!JSON.stringify(config).includes('PRIVATE_TEST_SENTINEL'));

      assert.equal(config.env.DATABASE_URL, undefined);
      assert.equal(config.env.JWT_SECRET, undefined);
      assert.equal(config.env.VITE_UNKNOWN_SECRET, undefined);
    }
  }

  passed++;

  console.log(`PASS: ${id} - ${test.name}`);
}

console.log(`PASS: ${passed}/${cases.length} environment checks`);
