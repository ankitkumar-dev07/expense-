import { test } from 'node:test';
import assert from 'node:assert/strict';
import app from '../app.js';
import { createServer } from 'node:http';
test('health endpoint responds', async () => {
  const s = createServer(app);
  await new Promise((r) => s.listen(0, r));
  const { port } = s.address();
  const response = await fetch(`http://127.0.0.1:${port}/health`);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).status, 'ok');
  await new Promise((r) => s.close(r));
});
