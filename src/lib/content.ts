import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

type PostName = 'lab' | 'notes' | 'devlog';

/** Gepubliceerde posts, nieuwste eerst. Concepten (`draft`) verschijnen alleen in `astro dev`. */
export async function published<N extends PostName>(name: N): Promise<CollectionEntry<N>[]> {
  const items = await getCollection(name, (e) => !import.meta.env.PROD || !e.data.draft);
  return items.sort((a, b) => +b.data.date - +a.data.date);
}

/** Eén post, of undefined als hij ontbreekt of in productie nog een concept is. */
export async function publishedEntry<N extends PostName>(name: N, id: string) {
  const e = await getEntry(name, id);
  return e && (!import.meta.env.PROD || !e.data.draft) ? e : undefined;
}

type SiteName = 'home' | 'settings' | 'wishlists';

/** Het ene bestand van een site-collectie (home, settings, wishlists). */
export async function getSingleton<N extends SiteName>(name: N): Promise<CollectionEntry<N>['data']> {
  const e = await getEntry(name, name);
  if (!e) throw new Error(`src/content/site/${name}.yml ontbreekt`);
  return e.data as CollectionEntry<N>['data'];
}
