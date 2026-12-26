import express from 'express';
import cors from 'cors';
import { readFile, writeFile, rename } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export function createApp(dataPath = fileURLToPath(new URL('../client/src/data/links.json', import.meta.url))) {
  const app = express();
  const allowed = /^http:\/\/(localhost|127\.0\.0\.1):5173$/;
  app.use((req, res, next) => {
    if (req.headers.origin && !allowed.test(req.headers.origin)) return res.status(403).json({ error: 'Origin is not allowed.' });
    next();
  });
  app.use(cors({ origin: (origin, callback) => callback(null, !origin || allowed.test(origin)) }));
  app.use(express.json({ limit: '64kb' }));
  const read = async () => JSON.parse(await readFile(dataPath, 'utf8'));
  let queue = Promise.resolve();
  const mutate = task => {
    const result = queue.then(async () => {
      const links = await read();
      const value = task(links);
      const temp = `${dataPath}.${randomUUID()}.tmp`;
      await writeFile(temp, JSON.stringify(links, null, 2) + '\n');
      await rename(temp, dataPath);
      return value;
    });
    queue = result.catch(() => {});
    return result;
  };
  function validate(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw Object.assign(new Error('Invalid resource.'), { status: 400 });
    for (const [key, max] of [['title', 150], ['url', 2048], ['description', 1000], ['category', 50]]) {
      if (typeof body[key] !== 'string' || !body[key].trim() || body[key].length > max) throw Object.assign(new Error(`Invalid ${key}.`), { status: 400 });
    }
    let url;
    try { url = new URL(body.url); } catch { throw Object.assign(new Error('Enter a valid URL.'), { status: 400 }); }
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw Object.assign(new Error('Use an HTTP or HTTPS URL without credentials.'), { status: 400 });
    if (!Array.isArray(body.tags) || body.tags.length > 20 || body.tags.some(t => typeof t !== 'string' || !t.trim() || t.length > 50) || typeof body.isPinned !== 'boolean') throw Object.assign(new Error('Invalid tags or pin state.'), { status: 400 });
    const resourceType = body.resourceType ?? 'website';
    if (!['website', 'youtube', 'telegram', 'movie', 'book', 'github'].includes(resourceType)) throw Object.assign(new Error('Invalid resource type.'), { status: 400 });
    return { resourceType, title: body.title.trim(), url: body.url.trim(), description: body.description.trim(), category: body.category.trim(), tags: [...new Set(body.tags.map(t => t.trim().replace(/^#/, '')))], isPinned: body.isPinned };
  }
  app.get('/api/links', async (req, res) => res.set('Cache-Control', 'no-store').json(await read()));
  app.post('/api/links', async (req, res) => {
    const input = validate(req.body);
    res.status(201).json(await mutate(links => { const link = { id: randomUUID(), ...input, createdAt: new Date().toISOString() }; links.push(link); return link; }));
  });
  app.put('/api/links/:id', async (req, res) => {
    const input = validate(req.body);
    res.json(await mutate(links => { const index = links.findIndex(l => l.id === req.params.id); if (index < 0) throw Object.assign(new Error('Resource not found.'), { status: 404 }); return links[index] = { ...links[index], ...input }; }));
  });
  app.delete('/api/links/:id', async (req, res) => {
    await mutate(links => { const index = links.findIndex(l => l.id === req.params.id); if (index < 0) throw Object.assign(new Error('Resource not found.'), { status: 404 }); links.splice(index, 1); });
    res.status(204).end();
  });
  app.use((req, res) => res.status(404).json({ error: 'Endpoint not found.' }));
  app.use((error, req, res, next) => { console.error(error.message); res.status(error.status || 500).json({ error: error.status ? error.message : 'Unable to read or save resources. Please try again.' }); });
  return app;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) createApp().listen(5000, '127.0.0.1', () => console.log('Javon API: http://localhost:5000'));
