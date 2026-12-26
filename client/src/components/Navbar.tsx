import { Search } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { writable } from '../types';
export function Navbar({ query, onSearch, onAdd }: { query: string; onSearch: (value: string) => void; onAdd: () => void }) {
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { const listener = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); input.current?.focus(); } }; document.addEventListener('keydown', listener); return () => document.removeEventListener('keydown', listener); }, []);
  return <header className="navbar"><div className="nav-inner"><a href="#" className="brand"><span className="brand-wordmark"><img src="/javon_logo.png" alt="Javon" width="2048" height="2048"/></span></a><form role="search" className="search" onSubmit={e => e.preventDefault()}><Search size={18}/><input ref={input} aria-label="Search resources" type="search" placeholder="Search resources, titles, or tags..." value={query} onChange={e => onSearch(e.target.value)}/><kbd>Ctrl + K</kbd></form><div className="nav-action">{writable && <button className="primary" onClick={onAdd}>+ Add Link</button>}</div></div></header>;
}
