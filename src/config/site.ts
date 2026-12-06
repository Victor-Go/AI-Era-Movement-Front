/**
 * Central, environment-specific configuration.
 * Nothing here depends on a particular host (Vercel, AWS, ...).
 */
export const siteConfig = {
  name: 'AI Era Movement',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.org').replace(/\/$/, ''),
  // Override with NEXT_PUBLIC_CONTACT_EMAIL.
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? 'contact@aieramovement.com',
  // Set NEXT_PUBLIC_ALLOW_INDEXING=false for staging/preview deployments.
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'false',
  declaration: {
    version: 'Draft 0.1',
    // Chapter kind drives the "framing / open question / invitation" tag.
    chapterKinds: ['framing', 'question', 'question', 'question', 'question', 'invitation'] as const,
  },
} as const;

/** Research domains: slug + the declaration chapters (0-based) they relate to. */
export const domains = [
  { slug: 'economic-transformation', chapters: [0, 2] },
  { slug: 'ownership-wealth', chapters: [2, 4] },
  { slug: 'governance-democracy', chapters: [3] },
  { slug: 'rights-freedom', chapters: [1] },
  { slug: 'life-potential', chapters: [1, 4] },
  { slug: 'global-justice', chapters: [4, 5] },
] as const;

export const principleSlugs = ['dignity', 'freedom', 'equality', 'justice', 'autonomy'] as const;
