#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const FORMATTABLE_EXTS = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.jsx',
  '.cjs',
  '.mjs',
  '.json',
  '.css',
  '.html',
  '.md',
]);

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  raw += chunk;
});
process.stdin.on('end', () => {
  try {
    const payload = raw ? JSON.parse(raw) : {};
    const args = payload?.toolCall?.args || {};
    const targetPath = args.Path || args.path;
    const cwd = payload?.cwd || path.resolve(__dirname, '..', '..');

    if (
      targetPath &&
      fs.existsSync(targetPath) &&
      FORMATTABLE_EXTS.has(path.extname(targetPath).toLowerCase())
    ) {
      const prettierBin = path.join(
        cwd,
        'node_modules',
        '.bin',
        process.platform === 'win32' ? 'prettier.cmd' : 'prettier'
      );
      if (fs.existsSync(prettierBin)) {
        spawnSync(prettierBin, ['--write', targetPath], {
          cwd,
          stdio: 'ignore',
          shell: process.platform === 'win32',
        });
      }
    }
  } catch {
    // Non-blocking formatter hook
  }
  process.stdout.write('{}');
});
