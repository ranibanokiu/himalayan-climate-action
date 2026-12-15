#!/usr/bin/env node
'use strict';

const path = require('node:path');

const PROTECTED_PATTERNS = [
  /(^|[\\/])\.env(\..+)?$/i,
  /(^|[\\/])credentials(\.[^\\/]+)?$/i,
  /(^|[\\/])secrets(\.[^\\/]+)?$/i,
  /\.(pem|key|p12|pfx)$/i,
  /(^|[\\/])(package-lock\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb?)$/i,
];

function isProtectedPath(targetPath) {
  if (!targetPath || typeof targetPath !== 'string') return false;
  const normalized = targetPath.trim();
  if (/\.env\.example$/i.test(normalized)) return false;
  return PROTECTED_PATTERNS.some((pattern) => pattern.test(normalized));
}

function isProtectedCommand(cmd) {
  if (!cmd || typeof cmd !== 'string') return false;
  const writesEnv =
    /(>|Set-Content|Out-File|Add-Content|tee|mv|cp|rm|del|Remove-Item)\s+[^\n]*(\.env(\.[a-z0-9_-]+)?\b|credentials|package-lock\.json|yarn\.lock|pnpm-lock\.yaml)/i;
  if (/\.env\.example/i.test(cmd) && !/\.env(?!\.example)/i.test(cmd)) {
    return false;
  }
  return writesEnv.test(cmd);
}

let raw = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  raw += chunk;
});
process.stdin.on('end', () => {
  try {
    const payload = raw ? JSON.parse(raw) : {};
    const toolName = payload?.toolCall?.name || '';
    const args = payload?.toolCall?.args || {};

    if (toolName === 'write_file' || toolName === 'edit_file') {
      const target = args.Path || args.path || '';
      if (isProtectedPath(target)) {
        process.stdout.write(
          JSON.stringify({
            decision: 'deny',
            reason: `Blocked unauthorized modification to protected file: ${path.basename(target)}. Protect secrets, credentials, and lock files.`,
          })
        );
        return;
      }
    }

    if (toolName === 'run_command') {
      const commandLine = args.CommandLine || args.command || '';
      if (isProtectedCommand(commandLine)) {
        process.stdout.write(
          JSON.stringify({
            decision: 'deny',
            reason:
              'Blocked shell command attempting to modify protected .env, credentials, or lock files.',
          })
        );
        return;
      }
    }

    process.stdout.write(JSON.stringify({ decision: 'allow' }));
  } catch {
    process.stdout.write(JSON.stringify({ decision: 'allow' }));
  }
});
