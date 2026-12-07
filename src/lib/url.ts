/**
 * Bouwt interne links. In productie: nette URL's (/warmtepompen/).
 * Voor een statische preview (PREVIEW=1) wordt index.html toegevoegd,
 * zodat de site ook zonder webserver-routing werkt.
 */
const preview = import.meta.env.PREVIEW === '1' || process.env.PREVIEW === '1';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(pad: string): string {
  const [p, hash] = pad.split('#');
  let schoon = p.startsWith('/') ? p : `/${p}`;
  if (!schoon.endsWith('/')) schoon += '/';
  if (preview) schoon += 'index.html';
  return `${base}${schoon}${hash ? `#${hash}` : ''}`;
}

export function asset(pad: string): string {
  return `${base}${pad.startsWith('/') ? pad : `/${pad}`}`;
}

/** Concept-artikelen alleen tonen in een preview, nooit in productie. */
export const isPreview = preview;
export function zichtbaar(post: { data: { concept: boolean } }): boolean {
  return isPreview || !post.data.concept;
}
