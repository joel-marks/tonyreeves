/** Structured data (schema.org JSON-LD) for the pages that have it. */
import { SITE_NAME, socialLinks } from '../data/site';

const context = 'https://schema.org';

/** Tony, for the home and about pages. */
export function person(site: URL) {
  return {
    '@context': context,
    '@type': 'Person',
    name: SITE_NAME,
    url: site.href,
    ...(socialLinks.length && { sameAs: socialLinks.map(({ href }) => href) }),
  };
}
