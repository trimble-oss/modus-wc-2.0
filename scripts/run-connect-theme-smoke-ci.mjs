/* eslint-env node */
/** Start `serve dist`, run check:connect-theme, then exit. */
import { spawn } from 'node:child_process';
import { createConnection } from 'node:net';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const PORT = Number(process.env.MODUS_DIST_PORT ?? 6010);
const BASE = `http://127.0.0.1:${PORT}`;

function waitForPort(port, timeoutMs = 60000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    const tryOnce = () => {
      const socket = createConnection({ port, host: '127.0.0.1' }, () => {
        socket.end();
        resolve();
      });
      socket.on('error', () => {
        if (Date.now() - start > timeoutMs) {
          reject(new Error(`port ${port} not ready within ${timeoutMs}ms`));
          return;
        }
        setTimeout(tryOnce, 250);
      });
    };
    tryOnce();
  });
}

const serve = spawn('npx', ['serve', 'dist', '-l', `tcp://127.0.0.1:${PORT}`], {
  cwd: root,
  stdio: 'inherit',
  shell: true,
});

let smokeCode = 1;
try {
  await waitForPort(PORT);
  const smoke = spawn(
    process.execPath,
    ['scripts/connect-theme-storybook-smoke.mjs'],
    {
      cwd: root,
      stdio: 'inherit',
      env: { ...process.env, MODUS_DIST_URL: BASE },
    }
  );
  smokeCode = await new Promise((resolve) => {
    smoke.on('exit', (code) => resolve(code ?? 1));
  });
} finally {
  serve.kill('SIGTERM');
}

process.exit(smokeCode);
