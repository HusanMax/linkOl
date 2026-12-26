import type { CSSProperties } from 'react';
const categoryColors: Record<string, string> = {
  'AI Tools': '#b5a3cf', Analytics: '#93b8c2', Automation: '#aaa5cd',
  Design: '#c3a0b5', 'Design Inspiration': '#c2af91', 'Dev Tools': '#96adca',
  Entertainment: '#b3a3c8', Learning: '#c4b18d', Marketing: '#c1a0a2',
  'Online Tools': '#91b5a9', Productivity: '#9ab3a0', Security: '#c5a68e',
  'Web Builders': '#a3abcd',
};
export function categoryStyle(category: string): CSSProperties {
  return { '--category-color': categoryColors[category] || '#a3b0bf' } as CSSProperties;
}
