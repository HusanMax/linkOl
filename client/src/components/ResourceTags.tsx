import type { CSSProperties } from 'react';

// Restrained colors stay stable when tags or cards are reordered.
const tagColors = ['#a5b5c9', '#b5a5cd', '#91b5a9', '#c2ae91', '#b8a0ae', '#91b0bf'];
export function ResourceTags({ tags, className = 'tags' }: { tags: string[]; className?: string }) {
  return <div className={className} aria-label="Teglar">{tags.map(tag => {
    const hash = Array.from(tag.toLowerCase()).reduce((value, letter) => (value * 31 + letter.charCodeAt(0)) >>> 0, 0);
    return <span key={tag} className="resource-tag" style={{ '--tag-color': tagColors[hash % tagColors.length] } as CSSProperties}>#{tag}</span>;
  })}</div>;
}
