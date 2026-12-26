import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, writeFile, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createApp } from './index.js';
test('CRUD persists valid resources, rejects unsafe inputs and serializes concurrent writes', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'linkol-')); const file = join(dir, 'links.json'); await writeFile(file, '[]\n');
  const server = createApp(file).listen(0, '127.0.0.1'); await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}/api/links`;
  const request = (method, path = '', body, origin) => fetch(base + path, { method, headers: { 'Content-Type': 'application/json', ...(origin ? { Origin: origin } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const input = { title: 'Test', url: 'http://localhost:3000', description: 'Example', category: 'Dev Tools', tags: ['test'], isPinned: false };
  try {
    assert.equal((await request('GET', '', undefined, 'https://untrusted.example')).status, 403);
    assert.equal((await request('POST', '', { ...input, url: 'javascript:alert(1)' })).status, 400);
    assert.equal((await request('POST', '', { ...input, tags: [null] })).status, 400);
    assert.equal((await request('POST', '', { ...input, resourceType: 'invalid' })).status, 400);
    const typed = await request('POST', '', { ...input, resourceType: 'github', url: 'https://github.com/vitejs/vite' });
    assert.equal(typed.status, 201);
    const repository = await typed.json();
    assert.equal(repository.resourceType, 'github');
    const changedType = await request('PUT', '/' + repository.id, { ...input, resourceType: 'book' });
    assert.equal((await changedType.json()).resourceType, 'book');
    await request('DELETE', '/' + repository.id);
    const created = await Promise.all(Array.from({ length: 5 }, () => request('POST', '', input).then(async r => { assert.equal(r.status, 201); return r.json(); })));
    assert.equal((await (await request('GET')).json()).length, 5);
    assert.equal(created[0].resourceType, 'website');
    const updated = await request('PUT', '/' + created[0].id, { ...input, isPinned: true }); assert.equal((await updated.json()).isPinned, true);
    assert.equal((await request('DELETE', '/' + created[0].id)).status, 204);
    assert.equal((await request('DELETE', '/missing')).status, 404);
    const contents = await readFile(file, 'utf8'); assert.equal(JSON.parse(contents).length, 4); assert.equal(contents, JSON.stringify(JSON.parse(contents), null, 2) + '\n');
  } finally { await new Promise(resolve => server.close(resolve)); await rm(dir, { recursive: true }); }
});
