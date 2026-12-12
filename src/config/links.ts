/**
 * Every external destination used by the site.
 * Leave a value as `null` until the real URL exists: the UI then renders it
 * as a clearly marked placeholder instead of a dead or invented link.
 */
export const links: Record<'download' | 'docs' | 'github' | 'privacy' | 'terms', string | null> = {
  download: null,
  docs: null,
  github: null,
  privacy: null,
  terms: null,
}

export type LinkKey = keyof typeof links
