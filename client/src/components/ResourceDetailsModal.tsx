import { ArrowUpRight, Copy, Globe, Tag, Pencil, Trash2, Headphones, FileText, BookOpenText, Languages } from 'lucide-react';
import { ResourceTags } from './ResourceTags';
import { categoryStyle } from '../resourceColors';
import { ResourceIcon } from './ResourceIcon';
import { Dialog } from './LinkModal';
import { writable, resourceTypeLabel, type Resource } from '../types';
import { useState } from 'react';

export function ResourceDetailsModal({ resource, close, copy, edit, remove, busy }: {
  resource: Resource;
  edit: (resource: Resource) => void;
  remove: (resource: Resource) => void;
  busy: boolean;
  close: () => void;
  copy: (url: string) => void;
}) {
  const [audioLoaded, setAudioLoaded] = useState(false);
  return (
    <Dialog title={resource.title} close={close} className="resource-details-modal">
      <div className="details-meta">
        <span className="details-type"><ResourceIcon type={resource.resourceType} size={20}/>{resourceTypeLabel(resource.resourceType)}</span>
        <span className="details-category" style={categoryStyle(resource.category)}><Tag size={15}/>{resource.category}</span>
        <span className="details-domain"><Globe size={16}/>{(() => { try { return new URL(resource.url, window.location.origin).host; } catch { return 'Local file'; } })()}</span>
      </div>
      {resource.resourceType === 'book' && <div className="book-modal-heading"><span className="book-modal-icon"><BookOpenText size={21}/></span><span className="book-modal-kicker">BOOK DETAILS</span></div>}
      <section className="details-description" aria-label="Resurs haqida">
        <h3>{resource.resourceType === 'book' ? 'Kitob haqida' : 'Resurs haqida'}</h3>
        <p>{resource.description}</p>
      </section>
      {resource.tags.length > 0 && <ResourceTags tags={resource.tags} className="details-tags"/>}
      {resource.resourceType === 'book' && <section className="book-media-actions" aria-label="Kitob fayllari">
        {resource.cover && <img src={resource.cover} alt={`${resource.title} cover`} className="book-modal-cover"/>}
        <div className="book-media-buttons">
          {(resource.author || resource.year) && <p className="book-byline">{resource.author}{resource.author && resource.year && ' · '}{resource.year}</p>}
          <div className="book-file-status"><span className={resource.pdf ? 'available' : ''}><FileText size={14}/> PDF {resource.pdf ? 'mavjud' : 'yo‘q'}</span><span className={resource.audio || resource.audioEmbed ? 'available' : ''}><Headphones size={14}/> Audio {resource.audio || resource.audioEmbed ? 'mavjud' : 'yo‘q'}</span></div>
          {resource.pdf && <div className="book-file-actions"><a className="primary" href={resource.pdf} target="_blank" rel="noopener noreferrer"><FileText size={17}/> O‘qishni boshlash</a><a className="secondary" href={resource.pdf} download><FileText size={16}/> PDF yuklash</a></div>}
          {(resource.audio || resource.audioEmbed) && <div className="book-audio"><div className="book-audio-heading"><Headphones size={17}/><span>Audio kitob</span>{resource.audioEmbed && <a className="audio-external" href={resource.audioEmbed} target="_blank" rel="noopener noreferrer">Archive.org’da ochish</a>}</div>{resource.audio ? <audio controls preload="metadata" src={resource.audio}/> : <div className="audio-frame-wrap">{!audioLoaded && <div className="audio-skeleton"><span className="skeleton-pulse"/>Audio yuklanmoqda…</div>}<iframe className="archive-audio" src={resource.audioEmbed} width="560" height="30" frameBorder="0" title={`${resource.title} audio`} allow="autoplay; fullscreen" allowFullScreen onLoad={() => setAudioLoaded(true)}/></div>}</div>}
          {!resource.pdf && !resource.audio && !resource.audioEmbed && <p className="subtle">Bu kitob uchun hozircha PDF yoki audio fayl qo‘shilmagan.</p>}
        </div>
      </section>}
      <div className="details-url"><span>Havola</span><a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.url}</a></div>
      {writable && <div className="details-management" aria-label="Resursni boshqarish"><button className="secondary" disabled={busy} onClick={() => edit(resource)}><Pencil size={16}/>Tahrirlash</button><button className="secondary danger" disabled={busy} onClick={() => remove(resource)}><Trash2 size={16}/>O‘chirish</button></div>}
      <footer className="details-actions">
        <button className="secondary" onClick={() => copy(resource.url)}><Copy size={17}/>Havolani nusxalash</button>
        {resource.resourceType === 'movie' && <a className="secondary" href={`https://www.google.com/search?q=${encodeURIComponent(`${resource.title} o'zbek tilida tarjima`)}`} target="_blank" rel="noopener noreferrer"><Languages size={17}/>O‘zbekchasini qidirish</a>}
        {resource.resourceType !== 'book' && <a className="primary" href={resource.url} target="_blank" rel="noopener noreferrer">{resource.resourceType === 'github' ? 'Repozitoriyga o‘tish' : resource.resourceType === 'movie' ? 'Filmni ochish' : resource.resourceType === 'youtube' ? 'YouTube’da ochish' : resource.resourceType === 'telegram' ? 'Telegram’da ochish' : 'Saytga o‘tish'}<ArrowUpRight size={20}/></a>}
      </footer>
    </Dialog>
  );
}
