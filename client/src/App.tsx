import { useEffect, useState } from 'react';
import { Pin } from 'lucide-react';
import { ResourceTypeNav } from './components/ResourceTypeNav';
import { Starfield } from './components/Starfield';
import { Navbar } from './components/Navbar';
import { FilterBar } from './components/FilterBar';
import { LinkCard } from './components/LinkCard';
import { LinkModal, Dialog } from './components/LinkModal';
import { ResourceDetailsModal } from './components/ResourceDetailsModal';
import { EmptyState } from './components/EmptyState';
import { Bookshelf } from './components/Bookshelf';
import { MovieShelf } from './components/MovieShelf';
import { useLinks } from './hooks/useLinks';
import { isLocal, resourceTypes, resourceTypeLabel, writable, type ResourceType, type Resource } from './types';
export default function App() {
  const { links, loading, error, busy, reload, save, remove } = useLinks();
  const [selectedType, setSelectedType] = useState<ResourceType | 'all'>('website');
  const [query, setQuery] = useState(''); const [filter, setFilter] = useState('All');
  const [view, setView] = useState<'grid' | 'list'>(() => { try { return localStorage.getItem('linkol-view') === 'list' ? 'list' : 'grid'; } catch { return 'grid'; } });
  const [modal, setModal] = useState<Resource | null | undefined>(); const [deleting, setDeleting] = useState<Resource | null>(null); const [deleteError, setDeleteError] = useState('');
  const [details, setDetails] = useState<Resource | null>(null);
  useEffect(() => {
    setDetails(current => current ? links.find(link => link.id === current.id) ?? null : null);
  }, [links]);
  const [toast, setToast] = useState('');
  useEffect(() => { if (toast) { const timer = setTimeout(() => setToast(''), 2600); return () => clearTimeout(timer); } }, [toast]);
  function matches(link: Resource, name: string) {
    if (name === 'All') return true; if (name === 'Pinned') return link.isPinned; if (name === 'Localhost') return isLocal(link.url);
    return link.category === name;
  }
  const scopedLinks = links.filter(link => selectedType === 'all' || (link.resourceType || 'website') === selectedType);
  const allCategoryOptions = [...new Set(links.map(link => link.category))];
  const resourceCategories = [...new Set(scopedLinks.map(link => link.category))].sort((a, b) => a.localeCompare(b));
  const filterNames = ['All', 'Pinned', ...resourceCategories.filter(name => !['All', 'Pinned', 'Localhost'].includes(name)), ...(scopedLinks.some(link => isLocal(link.url)) ? ['Localhost'] : [])];
  useEffect(() => {
    if (!['All', 'Pinned', 'Localhost'].includes(filter) && !links.some(link => link.category === filter)) setFilter('All');
  }, [links, filter]);
  const allSearched = links.filter(l => `${l.title} ${l.url} ${l.description} ${l.tags.join(' ')} ${l.category} ${resourceTypeLabel(l.resourceType)}`.toLowerCase().includes(query.trim().toLowerCase()));
  const typeCounts = Object.fromEntries([['all', allSearched.length], ...resourceTypes.map(type => [type.value, allSearched.filter(link => (link.resourceType || 'website') === type.value).length])]) as Record<ResourceType | 'all', number>;
  const searched = allSearched.filter(link => selectedType === 'all' || (link.resourceType || 'website') === selectedType);
  const visible = searched.filter(l => matches(l, filter));
  async function copy(url: string) { try { await navigator.clipboard.writeText(url); setToast('Copied to clipboard!'); } catch { setToast('Unable to copy. Please check clipboard permissions.'); } }
  async function pin(link: Resource) { try { await save({ ...link, isPinned: !link.isPinned }, link.id); setToast(link.isPinned ? 'Unpinned resource' : 'Pinned to top'); } catch (e) { setToast(e instanceof Error ? e.message : 'Unable to save.'); } }
  const content = selectedType === 'book' && !query && filter === 'All' ? <Bookshelf books={visible} showDetails={setDetails}/> : selectedType === 'movie' && !query && filter === 'All' ? <MovieShelf movies={visible} showDetails={setDetails}/> : <>{[true, false].map(pinned => { const items = visible.filter(l => l.isPinned === pinned); return items.length > 0 && <section className="resource-section" key={String(pinned)} aria-label={pinned ? 'Pinned Resources' : 'All Resources'}><h2>{pinned && <Pin size={16} className="emerald"/>}{pinned ? 'Pinned Resources' : 'All Resources'}<span>{items.length}</span></h2><div className={`resource-grid ${view}`}>{items.map(link => <LinkCard key={link.id} link={link} showDetails={setDetails} busy={busy} copy={copy} edit={setModal} pin={pin} remove={resource => { setDeleteError(''); setDeleting(resource); }}/>)}</div></section>; })}{visible.length === 0 && <EmptyState title={scopedLinks.length === 0 ? 'Bu bo‘limda hali resurs yo‘q' : undefined} description={scopedLinks.length === 0 ? 'Lokal rejimda + Add Link orqali shu turdagi resurs qo‘shishingiz mumkin.' : undefined} reset={() => { setQuery(''); setFilter('All'); }}/>}</>;
  return <><Starfield/><Navbar query={query} onSearch={setQuery} onAdd={() => setModal(null)}/><main><ResourceTypeNav selected={selectedType} counts={typeCounts} select={type => { setSelectedType(type); setFilter('All'); }}/><FilterBar filters={filterNames.map(c => [c, searched.filter(l => matches(l, c)).length])} selected={filter} select={setFilter} view={view} setView={value => { setView(value); try { localStorage.setItem('linkol-view', value); } catch { /* Storage is optional. */ } }}/>{loading ? <div className="empty-state" role="status">Loading resources…</div> : error ? <div className="empty-state" role="alert"><h2>Couldn’t load your resources</h2><p>{error}</p><button className="secondary" onClick={() => void reload()}>Try again</button></div> : content}</main>{details && modal === undefined && !deleting && <ResourceDetailsModal resource={details} close={() => setDetails(null)} copy={copy} busy={busy} edit={setModal} remove={resource => { setDeleteError(''); setDeleting(resource); }}/>} {writable && modal !== undefined && <LinkModal defaultType={selectedType === 'all' ? 'website' : selectedType} categoryOptions={allCategoryOptions} resource={modal} busy={busy} save={async (input, id) => { await save(input, id); setToast(id ? 'Resource updated' : 'Resource added'); }} close={() => setModal(undefined)}/>} {writable && deleting && <Dialog title="Resurs o‘chirilsinmi?" busy={busy} close={() => setDeleting(null)}><p>“{deleting.title}” saqlangan resurslar ro‘yxatidan o‘chiriladi.</p>{deleteError && <p role="alert" className="error">{deleteError}</p>}<div className="modal-buttons"><button className="secondary" disabled={busy} onClick={() => setDeleting(null)}>Cancel</button><button className="delete-button" disabled={busy} onClick={async () => { try { await remove(deleting.id); setDeleting(null); setToast('Resource deleted'); } catch (e) { setDeleteError(e instanceof Error ? e.message : 'Unable to delete.'); } }}>{busy ? 'O‘chirilmoqda…' : 'O‘chirish'}</button></div></Dialog>}{toast && <div className="toast" role="status"><span className="dot"/>{toast}</div>}</>;
}
