import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

for (const file of [
  '.env',
  '.env.local',
  '.env.production',
  '.env.production.local',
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

const sentinel = 'ENJUEGO_PRIVATE_BUILD_TEST_SENTINEL';

const production = {
  VITE_APP_ENV: 'production',
  VITE_PUBLIC_APP_URL: 'https://enjuego.example.com',
  VITE_API_BASE_URL: 'https://api.example.com/api/v1',
};

const cases = [
  {
    id: '01',
    name: 'Valid development build',
    env: {
      VITE_APP_ENV: 'development',
      VITE_API_BASE_URL: '/api/v1',
    },
    valid: true,
  },
  {
    id: '02',
    name: 'Valid production build',
    env: production,
    valid: true,
  },
  {
    id: '03',
    name: 'Valid staging build',
    env: {
      VITE_APP_ENV: 'staging',
      VITE_PUBLIC_APP_URL: 'https://staging.example.com',
      VITE_API_BASE_URL: 'https://api-staging.example.com/api/v1',
    },
    valid: true,
  },
  {
    id: '04',
    name: 'Invalid application environment',
    env: {
      VITE_APP_ENV: 'unknown',
    },
    field: 'VITE_APP_ENV',
  },
  {
    id: '05',
    name: 'Production without public URL',
    env: {
      VITE_APP_ENV: 'production',
    },
    field: 'VITE_PUBLIC_APP_URL',
  },
  {
    id: '06',
    name: 'Production with insecure public URL',
    env: {
      ...production,
      VITE_PUBLIC_APP_URL: 'http://enjuego.example.com',
    },
    field: 'VITE_PUBLIC_APP_URL',
  },
  {
    id: '07',
    name: 'Production with insecure API URL',
    env: {
      ...production,
      VITE_API_BASE_URL: 'http://api.example.com/api/v1',
    },
    field: 'VITE_API_BASE_URL',
  },
  {
    id: '08',
    name: 'Malformed API URL',
    env: {
      VITE_API_BASE_URL: 'https:example.com/api/v1',
    },
    field: 'VITE_API_BASE_URL',
  },
  {
    id: '09',
    name: 'Invalid API path',
    env: {
      VITE_API_BASE_URL: 'https://example.com/other/api/v1',
    },
    field: 'VITE_API_BASE_URL',
  },
  {
    id: '10',
    name: 'Invalid proxy target',
    env: {
      DEV_API_PROXY_TARGET: 'http://localhost:5056/api',
    },
    field: 'DEV_API_PROXY_TARGET',
  },
  {
    id: '11',
    name: 'Invalid development port',
    env: {
      DEV_SERVER_PORT: '65536',
    },
    field: 'DEV_SERVER_PORT',
  },
  {
    id: '12',
    name: 'URL credentials confidentiality',
    env: {
      VITE_PUBLIC_APP_URL:
        `https://user:${sentinel}@example.com`,
    },
    field: 'VITE_PUBLIC_APP_URL',
  },
];

const temporaryRoot = mkdtempSync(
  join(tmpdir(), 'enjuego-build-env-')
);

function readArtifacts(directory) {
  return readdirSync(directory, {
    withFileTypes: true,
  }).flatMap((entry) => {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      return readArtifacts(path);
    }

    return [path];
  });
}

let passed = 0;

try {
  for (const test of cases) {
    const outDir = join(temporaryRoot, test.id);

    const result = spawnSync(
      process.execPath,
      [
        resolve('node_modules/vite/bin/vite.js'),
        'build',
        '--outDir',
        outDir,
      ],
      {
        env: {
          ...cleanEnv,
          DATABASE_URL: sentinel,
          JWT_SECRET: sentinel,
          ...test.env,
        },
        encoding: 'utf8',
        timeout: 120000,
        maxBuffer: 8 * 1024 * 1024,
      }
    );

    assert.ifError(result.error);
    assert.equal(result.signal, null);

    const output =
      (result.stdout ?? '') + (result.stderr ?? '');

    assert.ok(
      !output.includes(sentinel),
      `${test.id}: private sentinel exposed in output`
    );

    const index = join(outDir, 'index.html');

    if (test.valid) {
      assert.equal(
        result.status,
        0,
        `${test.id}: valid build failed`
      );

      assert.ok(
        existsSync(index),
        `${test.id}: missing index.html`
      );

      const artifacts = readArtifacts(outDir);

      for (const artifact of artifacts) {
        assert.ok(
          !readFileSync(artifact).includes(sentinel),
          `${test.id}: private sentinel exposed in artifact`
        );
      }

      const configArtifact = artifacts.find(
        (path) =>
          /config-global-.*\.js$/.test(path)
      );

      assert.ok(
        configArtifact,
        `${test.id}: missing public configuration artifact`
      );

      const config = readFileSync(
        configArtifact,
        'utf8'
      );

      for (const value of Object.values(test.env)) {
        assert.ok(
          config.includes(value),
          `${test.id}: expected public configuration missing`
        );
      }
    } else {
      assert.equal(
        result.status,
        1,
        `${test.id}: expected build failure`
      );

      assert.ok(
        !existsSync(index),
        `${test.id}: unexpected application artifact`
      );

      assert.ok(
        !existsSync(outDir) ||
        readdirSync(outDir).length === 0,
        `${test.id}: unexpected output files`
      );

      assert.ok(
        output.includes(test.field),
        `${test.id}: incorrect configuration diagnostic`
      );

      assert.ok(
        output.includes('Invalid frontend configuration:') ||
        output.includes('Invalid Vite configuration:'),
        `${test.id}: unexpected failure reason`
      );
    }

    passed++;

    console.log(
      `PASS: CP-BUILD-${test.id} - ${test.name}`
    );
  }

  assert.equal(passed, cases.length);

  console.log(
    `PASS: ${passed}/${cases.length} build environment checks`
  );
} finally {
  rmSync(temporaryRoot, {
    recursive: true,
    force: true,
  });
}
