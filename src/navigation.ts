import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'Services', href: getPermalink('/services') },
    { text: 'About', href: getPermalink('/about') },
    { text: 'FAQ', href: getPermalink('/faq') },
    { text: 'Contact', href: getPermalink('/contact') },
  ],
  actions: [{ text: 'Call Today 888-413-2595', href: 'tel:888-413-2595' }],
};

export const footerData = {
  links: [
    {
      title: 'Firm',
      links: [
        { text: 'Services', href: getPermalink('/services') },
        { text: 'About', href: getPermalink('/about') },
        { text: 'FAQ', href: getPermalink('/faq') },
        { text: 'Contact', href: getPermalink('/contact') },
      ],
    },
    {
      title: 'Practice',
      links: [
        { text: 'Estate Planning', href: getPermalink('/services') + '#estate-planning' },
        { text: 'Probate', href: getPermalink('/services') + '#probate' },
        { text: 'Power of Attorney', href: getPermalink('/services') + '#power-of-attorney' },
        { text: 'Adoption', href: getPermalink('/services') + '#adoption' },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [],
  footNote: `
    J. West Law Firm, PLLC · Call <a class="underline" href="tel:888-413-2595">888-413-2595</a>
    · <a class="underline" href="mailto:info@JWestLawFirm.com">info@JWestLawFirm.com</a>
  `,
};
