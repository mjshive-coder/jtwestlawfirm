import { site } from './site';

export const firm = {
  name: site.name,
  phone: site.phone,
  phoneHref: site.phoneHref,
  email: site.email,
  url: site.url,
  attorney: site.attorney,
  areaServed: ['North Idaho', 'Kootenai County', 'Idaho', 'Texas'],
};

export const legalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': ['LegalService', 'Attorney'],
  '@id': `${site.url}/#legalservice`,
  name: site.name,
  alternateName: site.aka,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/images/letterhead.jpg`,
  logo: `${site.url}/images/logo-letterhead.png`,
  areaServed: firm.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
  founder: {
    '@type': 'Person',
    name: site.attorney,
    jobTitle: 'Attorney',
  },
  knowsAbout: ['Estate Planning', 'Probate', 'Power of Attorney', 'Health Care Directives'],
};
