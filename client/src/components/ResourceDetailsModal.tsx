import { ArrowUpRight, Copy, Globe, Tag, Pencil, Trash2 } from 'lucide-react';
import { ResourceTags } from './ResourceTags';
import { categoryStyle } from '../resourceColors';
import { ResourceIcon } from './ResourceIcon';
import { Dialog } from './LinkModal';
import { writable, resourceTypeLabel, type Resource } from '../types';

export function ResourceDetailsModal({ resource, close, copy, edit, remove, busy }: {
  resource: Resource;
  edit: (resource: Resource) => void;
  remove: (resource: Resource) => void;
  busy: boolean;
  close: () => void;
  copy: (url: string) => void;
}) {
  return (
    <Dialog title={resource.title} close={close} className="resource-details-modal">
      <div className="details-meta">
        <span className="details-type"><ResourceIcon type={resource.resourceType} size={20}/>{resourceTypeLabel(resource.resourceType)}</span>
        <span className="details-category" style={categoryStyle(resource.category)}><Tag size={15}/>{resource.category}</span>
        <span className="details-domain"><Globe size={16}/>{new URL(resource.url).host}</span>
      </div>
      <section className="details-description" aria-label="Resurs haqida">
        <h3>Resurs haqida</h3>
        <p>{resource.description}</p>
      </section>
      {resource.tags.length > 0 && <ResourceTags tags={resource.tags} className="details-tags"/>}
      <div className="details-url"><span>Havola</span><a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.url}</a></div>
      {writable && <div className="details-management" aria-label="Resursni boshqarish"><button className="secondary" disabled={busy} onClick={() => edit(resource)}><Pencil size={16}/>Tahrirlash</button><button className="secondary danger" disabled={busy} onClick={() => remove(resource)}><Trash2 size={16}/>O‘chirish</button></div>}
      <footer className="details-actions">
        <button className="secondary" onClick={() => copy(resource.url)}><Copy size={17}/>Havolani nusxalash</button>
        <a className="primary" href={resource.url} target="_blank" rel="noopener noreferrer">{resource.resourceType === 'github' ? 'Repozitoriyga o‘tish' : resource.resourceType === 'book' ? 'Kitobni ochish' : resource.resourceType === 'movie' ? 'Filmni ochish' : resource.resourceType === 'youtube' ? 'YouTube’da ochish' : resource.resourceType === 'telegram' ? 'Telegram’da ochish' : 'Saytga o‘tish'}<ArrowUpRight size={20}/></a>
      </footer>
    </Dialog>
  );
}
