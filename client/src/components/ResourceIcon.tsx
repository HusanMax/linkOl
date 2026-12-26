import { BookOpen, Film, Github, Globe } from 'lucide-react';
import type { ResourceType } from '../types';

/** Shared type icons keep navigation, cards, and dialogs visually consistent. */
export function ResourceIcon({ type = 'website', size = 20 }: { type?: ResourceType; size?: number }) {
  if (type === 'telegram') {
    return <svg className="resource-icon" data-resource-type={type} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="11" fill="currentColor"/>
      <path d="m6.1 11.6 10.5-4.1c.5-.2.9.1.7.8l-1.8 8.3c-.1.6-.5.7-1 .4l-2.8-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-2.9 5.2-4.7c.2-.2 0-.3-.3-.1l-6.4 4-2.8-.9c-.6-.2-.6-.6.3-.9Z" fill="white"/>
    </svg>;
  }
  if (type === 'youtube') {
    return <svg className="resource-icon" data-resource-type={type} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="1" y="4" width="22" height="16" rx="5" fill="currentColor"/>
      <path d="m10 8 6 4-6 4V8Z" fill="white"/>
    </svg>;
  }
  const Icon = type === 'github' ? Github : type === 'movie' ? Film : type === 'book' ? BookOpen : Globe;
  return <Icon className="resource-icon" data-resource-type={type} size={size} strokeWidth={1.8} aria-hidden="true"/>;
}
