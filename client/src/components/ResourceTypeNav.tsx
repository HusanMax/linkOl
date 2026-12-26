import { FolderOpen } from 'lucide-react';
import { ResourceIcon } from './ResourceIcon';
import { resourceTypes, type ResourceType } from '../types';
export function ResourceTypeNav({ selected, select, counts }: {
  selected: ResourceType | 'all';
  select: (type: ResourceType | 'all') => void;
  counts: Record<ResourceType | 'all', number>;
}) {
  return <nav className="resource-type-nav" aria-label="Resurs turlari">
    <button className={selected === 'all' ? 'selected' : ''} aria-pressed={selected === 'all'} onClick={() => select('all')}><FolderOpen size={18}/><span>All Resources</span><span className="type-count">{counts.all}</span></button>
    {resourceTypes.map(({ value, label }) => { return <button key={value} className={selected === value ? 'selected' : ''} aria-pressed={selected === value} onClick={() => select(value)}><ResourceIcon type={value} size={22}/><span>{label}</span><span className="type-count">{counts[value]}</span></button>; })}
  </nav>;
}
