import { useCallback, useEffect, useState } from 'react';
import seed from '../data/links.json';
import { writable, type Resource, type ResourceInput } from '../types';
const API = 'http://localhost:5000/api/links';
export function useLinks() {
  const [links, setLinks] = useState<Resource[]>(writable ? [] : seed as Resource[]);
  const [loading, setLoading] = useState(writable);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const reload = useCallback(async () => {
    setLoading(true); setError('');
    try { const response = await fetch(API); if (!response.ok) throw new Error('Unable to load resources.'); setLinks(await response.json()); }
    catch (e) { setError(e instanceof Error ? e.message + ' Make sure the local API is running.' : 'Unable to connect.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { if (writable) void reload(); }, [reload]);
  async function mutate(method: string, id?: string, input?: ResourceInput) {
    if (!writable) throw new Error('This hub is read-only.');
    setBusy(true);
    try {
      const response = await fetch(`${API}${id ? '/' + encodeURIComponent(id) : ''}`, { method, headers: { 'Content-Type': 'application/json' }, body: input ? JSON.stringify(input) : undefined });
      if (!response.ok) { const body = await response.json(); throw new Error(body.error || 'Unable to save changes.'); }
      if (method === 'DELETE') setLinks(items => items.filter(l => l.id !== id));
      else { const saved: Resource = await response.json(); setLinks(items => method === 'POST' ? [...items, saved] : items.map(l => l.id === id ? saved : l)); }
    } finally { setBusy(false); }
  }
  return { links, loading, error, busy, reload, save: (input: ResourceInput, id?: string) => mutate(id ? 'PUT' : 'POST', id, input), remove: (id: string) => mutate('DELETE', id) };
}
