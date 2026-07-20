export const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'identity', label: 'Identity' },
  { id: 'problem', label: 'Problem' },
  { id: 'mission', label: 'Mission' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'services', label: 'Services' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'promise', label: 'Promise' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof sections)[number]['id'];
