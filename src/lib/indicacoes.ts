import type { CollectionEntry } from 'astro:content';

// Route slug for a recommendation: its file id without the markdown extension.
export function indicacaoSlug(entry: CollectionEntry<'indicacoes'>): string {
  return entry.id.replace(/\.(md|mdx)$/i, '');
}
