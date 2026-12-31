export const firm = {
  name: 'J. West Law Firm, PLLC',
  phone: '888-413-2595',
  phoneHref: 'tel:888-413-2595',
  email: 'info@JWestLawFirm.com',
  url: 'https://www.jwestlawfirm.com',
  attorney: 'James West',
  areaServed: ['Idaho', 'Texas', 'Oklahoma', 'North Idaho', 'Kootenai County'],
};

export const legalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': ['LegalService', 'Attorney'],
  '@id': 'https://www.jwestlawfirm.com/#legalservice',
  name: firm.name,
  url: firm.url,
  telephone: firm.phone,
  email: firm.email,
  image: 'https://www.jwestlawfirm.com/images/letterhead.jpg',
  logo: 'https://www.jwestlawfirm.com/images/logo.png',
  areaServed: firm.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })),
  founder: {
    '@type': 'Person',
    name: 'James West',
    jobTitle: 'Attorney',
  },
  knowsAbout: [
    'Estate Planning',
    'Probate',
    'Power of Attorney',
    'Guardianship',
    'Conservatorship',
    'Adoption',
  ],
};
