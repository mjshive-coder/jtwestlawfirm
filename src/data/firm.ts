import { officePublished, site } from './site';

export const firm = {
  name: site.name,
  phone: site.phone,
  phoneHref: site.phoneHref,
  email: site.email,
  url: site.url,
  attorney: site.attorney,
  areaServed: ['Kootenai County', 'North Idaho', 'Idaho', 'Texas'],
};

const address = officePublished
  ? {
      '@type': 'PostalAddress',
      streetAddress: site.office.street,
      addressLocality: site.office.city,
      addressRegion: site.office.region,
      postalCode: site.office.postalCode,
      addressCountry: 'US',
    }
  : undefined;

const geo =
  officePublished && site.office.latitude && site.office.longitude
    ? {
        '@type': 'GeoCoordinates',
        latitude: site.office.latitude,
        longitude: site.office.longitude,
      }
    : undefined;

export const legalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LegalService', 'Attorney'],
  '@id': `${site.url}/#legalservice`,
  name: site.name,
  alternateName: site.aka,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/images/letterhead.jpg`,
  logo: `${site.url}/images/logo-letterhead.png`,
  areaServed: firm.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
  sameAs: site.sameAs,
  ...(address ? { address } : {}),
  ...(geo ? { geo } : {}),
  founder: {
    '@type': 'Person',
    name: site.attorney,
    jobTitle: 'Attorney',
  },
  knowsAbout: ['Estate Planning', 'Probate', 'Power of Attorney', 'Health Care Directives'],
};

export const attorneyPersonSchema = {
  '@context': 'https://schema.org',
  '@type': ['Person', 'Attorney'],
  '@id': `${site.url}/about/#james-west`,
  name: 'James West',
  jobTitle: 'Principal attorney',
  worksFor: { '@id': `${site.url}/#legalservice` },
  url: `${site.url}/about/`,
  description:
    'James West is the principal of J. West Law Firm, PLLC. The firm site states that he is licensed in Idaho, Texas, and Oklahoma, began practicing estate law in Amarillo, Texas, in 2002, and has assisted families with estates since 2003.',
};
