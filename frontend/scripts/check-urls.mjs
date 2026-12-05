import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

for (const file of [
  '.env',
  '.env.local',
  '.env.environment-check',
  '.env.environment-check.local',
]) {
  assert.ok(
    !existsSync(file),
    `Archivo de entorno interfiere con pruebas: ${file}`
  );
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
  // API: configuraciones validas.
  ['API-01', 'VITE_API_BASE_URL', '/api/v1', true],
  ['API-02', 'VITE_API_BASE_URL', 'https://api.example.com/api/v1', true],
  ['API-03', 'VITE_API_BASE_URL', 'http://127.0.0.1:5056/api/v1', true],
  ['API-04', 'VITE_API_BASE_URL', 'http://[::1]:5056/api/v1', true],

  // API: configuraciones invalidas.
  ['API-05', 'VITE_API_BASE_URL', 'https:example.com/api/v1', false],
  ['API-06', 'VITE_API_BASE_URL', 'https:///example.com/api/v1', false],
  ['API-07', 'VITE_API_BASE_URL', 'https://example.com/../api/v1', false],
  ['API-08', 'VITE_API_BASE_URL', 'https://example.com/%2e/api/v1', false],
  ['API-09', 'VITE_API_BASE_URL', 'https://example.com/api/v1?', false],
  ['API-10', 'VITE_API_BASE_URL', 'https://example.com/api/v1#', false],
  ['API-11', 'VITE_API_BASE_URL', 'https://example.com/other/api/v1', false],
  ['API-12', 'VITE_API_BASE_URL', 'https://user:password@example.com/api/v1', false],
  ['API-13', 'VITE_API_BASE_URL', ' https://example.com/api/v1', false],
  ['API-14', 'VITE_API_BASE_URL', 'https://example.com/api/v1 ', false],
  ['API-15', 'VITE_API_BASE_URL', 'https://example.com/api/v1/', false],
  ['API-16', 'VITE_API_BASE_URL', '//example.com/api/v1', false],
  ['API-17', 'VITE_API_BASE_URL', 'https://example.com//api/v1', false],
  ['API-18', 'VITE_API_BASE_URL', 'https://example.com\\api/v1', false],
  ['API-19', 'VITE_API_BASE_URL', 'ftp://example.com/api/v1', false],
  ['API-20', 'VITE_API_BASE_URL', 'https://example.com:65536/api/v1', false],

  // URL publica.
  ['PUB-01', 'VITE_PUBLIC_APP_URL', 'https://enjuego.example.com', true],
  ['PUB-02', 'VITE_PUBLIC_APP_URL', 'http://localhost:3039', true],
  ['PUB-03', 'VITE_PUBLIC_APP_URL', 'https://example.com/enjuego/', true],
  ['PUB-04', 'VITE_PUBLIC_APP_URL', 'https:example.com', false],
  ['PUB-05', 'VITE_PUBLIC_APP_URL', 'https://example.com?', false],
  ['PUB-06', 'VITE_PUBLIC_APP_URL', 'https://example.com#', false],
  ['PUB-07', 'VITE_PUBLIC_APP_URL', 'https://example.com/a/../b', false],
  ['PUB-08', 'VITE_PUBLIC_APP_URL', 'https://example.com/%2f', false],
  ['PUB-09', 'VITE_PUBLIC_APP_URL', 'https://user:password@example.com', false],
  ['PUB-10', 'VITE_PUBLIC_APP_URL', 'javascript:alert(1)', false],
  ['PUB-11', 'VITE_PUBLIC_APP_URL', 'https://example.com/%252e', false],
  ['PUB-12', 'VITE_PUBLIC_APP_URL', 'https://example.com/ ', false],

  // Proxy de desarrollo.
  ['PROXY-01', 'DEV_API_PROXY_TARGET', 'http://127.0.0.1:5056', true],
  ['PROXY-02', 'DEV_API_PROXY_TARGET', 'https://api.example.com', true],
  ['PROXY-03', 'DEV_API_PROXY_TARGET', 'http://localhost:3000/', true],
  ['PROXY-04', 'DEV_API_PROXY_TARGET', 'http://localhost:3000/api', false],
  ['PROXY-05', 'DEV_API_PROXY_TARGET', 'http:localhost:3000', false],
  ['PROXY-06', 'DEV_API_PROXY_TARGET', 'http://localhost:3000?', false],
  ['PROXY-07', 'DEV_API_PROXY_TARGET', 'http://localhost:3000#', false],
  ['PROXY-08', 'DEV_API_PROXY_TARGET', 'http://user:password@localhost:3000', false],
  ['PROXY-09', 'DEV_API_PROXY_TARGET', 'http://localhost:3000/../', false],
  ['PROXY-10', 'DEV_API_PROXY_TARGET', 'http://localhost:3000/%2e', false],
];

let passed = 0;

for (const [id, field, value, valid] of cases) {
  const result = spawnSync(
    process.execPath,
    [resolve('scripts/resolve-environment.mjs')],
    {
      env: {
        ...cleanEnv,
        VITE_APP_ENV: 'development',
        [field]: value,
      },
      encoding: 'utf8',
      timeout: 30000,
    }
  );

  assert.ifError(result.error);
  assert.equal(result.signal, null, `${id}: proceso interrumpido`);

  const output = (result.stdout ?? '') + (result.stderr ?? '');

  assert.ok(
    !output.includes('user:password@'),
    `${id}: credenciales ficticias expuestas`
  );

  if (valid) {
    assert.equal(
      result.status,
      0,
      `${id}: URL valida rechazada`
    );

    const data = JSON.parse(
      result.stdout.trim().split('\n').at(-1)
    );

    if (field === 'DEV_API_PROXY_TARGET') {
      assert.equal(data.proxy, value, `${id}: proxy inesperado`);
    } else {
      assert.equal(data.env[field], value, `${id}: URL inesperada`);
    }
  } else {
    assert.equal(
      result.status,
      2,
      `${id}: se esperaba rechazo de configuracion`
    );

    assert.ok(
      result.stderr.includes(field),
      `${id}: campo incorrecto en diagnostico`
    );

    assert.ok(
      result.stderr.includes('Invalid frontend configuration:') ||
      result.stderr.includes('Invalid Vite configuration:'),
      `${id}: diagnostico inesperado`
    );
  }

  passed++;

  console.log(
    `PASS: CP-URL-${id} - ${field} - ${valid ? 'aceptada' : 'rechazada'}`
  );
}

assert.equal(passed, cases.length);

console.log(`PASS: ${passed}/${cases.length} pruebas estrictas de URL`);
