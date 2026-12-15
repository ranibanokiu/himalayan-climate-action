#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  raw += chunk;
});
process.stdin.on('end', () => {
  try {
    const payload = raw ? JSON.parse(raw) : {};
    if (payload.continuationActive || payload.terminationReason !== 'NO_TOOL_CALL') {
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      return;
    }

    const cwd = payload.cwd || path.resolve(__dirname, '..', '..');
    const pkgPath = path.join(cwd, 'package.json');
    if (!fs.existsSync(pkgPath) || !fs.existsSync(path.join(cwd, 'node_modules'))) {
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      return;
    }

    const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    const failures = [];

    const lint = spawnSync(npmCmd, ['run', 'lint'], {
      cwd,
      encoding: 'utf8',
      shell: process.platform === 'win32',
    });
    if (lint.status !== 0) {
      failures.push(`ESLint failed:\n${(lint.stdout || '') + (lint.stderr || '')}`.slice(0, 1200));
    }

    const build = spawnSync(npmCmd, ['run', 'build'], {
      cwd,
      encoding: 'utf8',
      shell: process.platform === 'win32',
    });
    if (build.status !== 0) {
      failures.push(
        `Production build failed:\n${(build.stdout || '') + (build.stderr || '')}`.slice(0, 1200)
      );
    }

    if (failures.length > 0) {
      process.stdout.write(
        JSON.stringify({
          decision: 'continue',
          reason: `Stop verification hook detected errors. Fix before finishing:\n\n${failures.join('\n\n')}`,
        })
      );
      return;
    }

    process.stdout.write(JSON.stringify({ decision: 'allow' }));
  } catch (err) {
    process.stdout.write(
      JSON.stringify({
        decision: 'continue',
        reason: `Stop verification hook error: ${err instanceof Error ? err.message : String(err)}`,
      })
    );
  }
});
