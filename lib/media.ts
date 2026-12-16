/**
 * Where videos, posters and sounds are served from.
 * Empty (default) = this site's own /public folder.
 * Set NEXT_PUBLIC_MEDIA_BASE (e.g. a CDN URL for the GitHub repo) to serve them from elsewhere.
 */
export const MEDIA_BASE = (process.env.NEXT_PUBLIC_MEDIA_BASE ?? "").replace(/\/$/, "");

export function media(path: string): string {
  return `${MEDIA_BASE}${path}`;
}
