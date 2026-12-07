import { spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));

if (!process.argv[2]) {
  throw new Error('An audit report directory is required');
}

const output = resolve(process.argv[2]);

mkdirSync(output, { recursive: true, mode: 0o700 });

const projects = [
  ['root', root],
  ['frontend', resolve(root, 'frontend')],
  ['backend', resolve(root, 'backend')],
];

const results = [];
let failed = false;

for (const [project, cwd] of projects) {
  for (const scope of ['all', 'production']) {
    const name = `${project}-${scope}`;

    const args = [
      'audit',
      '--json',
      '--package-lock-only',
      '--audit-level=high',
      scope === 'production' ? '--omit=dev' : '--include=dev',
    ];

    const execution = spawnSync('npm', args, {
      cwd,
      encoding: 'utf8',
      timeout: 120000,
      maxBuffer: 16 * 1024 * 1024,
    });

    const stdout = execution.stdout ?? '';

    writeFileSync(resolve(output, `${name}.json`), stdout);

    try {
      const report = JSON.parse(stdout);
      const counts = report.metadata?.vulnerabilities;

      const valid =
        !report.error &&
        counts &&
        ['info', 'low', 'moderate', 'high', 'critical', 'total'].every(
          (key) => Number.isInteger(counts[key]) && counts[key] >= 0
        );

      if (!valid) {
        throw new Error('Invalid audit report');
      }

      const passed =
        !execution.error && execution.status === 0 && counts.high === 0 && counts.critical === 0;

      results.push({
        project,
        scope,
        ...counts,
        status: passed ? 'PASS' : 'FAIL',
      });

      if (!passed) failed = true;
    } catch {
      results.push({ project, scope, status: 'AUDIT_ERROR' });
      failed = true;
    }
  }
}

console.table(results);

writeFileSync(resolve(output, 'summary.json'), JSON.stringify(results, null, 2) + '\n');

if (failed) {
  process.exitCode = 1;
} else {
  console.log('PASS: all six security audits completed');
}
