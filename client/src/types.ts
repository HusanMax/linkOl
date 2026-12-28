export const resourceTypes = [
  { value: 'website', label: 'Websites' },
  { value: 'youtube', label: 'YouTube' },
  { value: 'telegram', label: 'Telegram' },
  { value: 'movie', label: 'Movies' },
  { value: 'book', label: 'Books' },
  { value: 'github', label: 'GitHub Repos' },
] as const;
export type ResourceType = typeof resourceTypes[number]['value'];
export const resourceTypeLabel = (value: ResourceType = 'website') => resourceTypes.find(type => type.value === value)?.label || 'Websites';
export interface Resource { id: string; resourceType?: ResourceType; title: string; url: string; description: string; category: string; tags: string[]; isPinned: boolean; createdAt: string; cover?: string; image?: string; rating?: number; pdf?: string; audio?: string; audioEmbed?: string; author?: string; year?: number }
export type ResourceInput = Omit<Resource, 'id' | 'createdAt'>;
export const writable = import.meta.env.DEV;
export const categories = ['AI Tools', 'Analytics', 'Automation', 'Design', 'Design Inspiration', 'Dev Tools', 'Entertainment', 'Learning', 'Marketing', 'Online Tools', 'Productivity', 'Security', 'Web Builders'];
export function isLocal(url: string) { try { return ['localhost', '127.0.0.1', '[::1]'].includes(new URL(url, window.location.origin).hostname); } catch { return false; } }
