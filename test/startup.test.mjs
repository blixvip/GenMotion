import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SERVER = fileURLToPath(new URL('../server/index.mjs', import.meta.url));

test('a busy port exits with one readable line and no stack trace', async () => {
  const blocker = createServer();
  await new Promise(r => blocker.listen(0, '127.0.0.1', r));
  const port = blocker.address().port;
  try {
    const child = spawn(process.execPath, [SERVER], { env: { ...process.env, PORT: String(port) }, stdio: ['ignore', 'pipe', 'pipe'] });
    let stderr = '';
    child.stderr.on('data', d => { stderr += d; });
    const code = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => { child.kill(); reject(new Error('server did not exit')); }, 15000);
      child.on('exit', c => { clearTimeout(timer); resolve(c); });
    });
    assert.equal(code, 1);
    assert.doesNotMatch(stderr, /EADDRINUSE|\n\s+at /);
    assert.match(stderr, new RegExp(`port ${port}\\b`));
    assert.match(stderr, /PORT=/);
  } finally {
    blocker.close();
  }
});
