/** Structured data (schema.org JSON-LD) for the pages that have it. */
import { SITE_NAME, socialLinks } from '../data/site';

const context = 'https://schema.org';

/** Tony, for the home and about pages. */
export function person(site: URL, image: string) {
  return {
    '@context': context,
    '@type': 'Person',
    name: SITE_NAME,
    url: site.href,
    image: new URL(image, site).href,
    jobTitle: 'Science communicator and market developer',
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Warwick Business School' },
    memberOf: [
      { '@type': 'Organization', name: 'European Industrial Hemp Association', url: 'https://eiha.org/' },
      { '@type': 'Organization', name: 'Cannabis Industry Council', url: 'https://www.cicouncil.org.uk/' },
    ],
    ...(socialLinks.length && { sameAs: socialLinks.map(({ href }) => href) }),
  };
}
