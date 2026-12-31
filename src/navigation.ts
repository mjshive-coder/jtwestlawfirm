import { getPermalink } from './utils/permalinks';
import { site } from './data/site';

export const headerData = {
  links: [
    { text: 'Probate', href: getPermalink('/probate') },
    { text: 'Estate Planning', href: getPermalink('/estate-planning') },
    { text: 'Locations', href: getPermalink('/locations') },
    { text: 'Resources', href: getPermalink('/resources') },
    { text: 'About', href: getPermalink('/about') },
    { text: 'Contact', href: getPermalink('/contact') },
  ],
  actions: [{ text: `Call ${site.phone}`, href: site.phoneHref }],
};

export const footerData = {
  links: [
    {
      title: 'Probate',
      links: [
        { text: 'Probate help', href: getPermalink('/probate') },
        { text: 'First steps after a loss', href: getPermalink('/probate/first-steps-after-a-loss') },
        { text: 'Idaho probate process', href: getPermalink('/probate/idaho-probate-process') },
        { text: 'Small estate affidavit', href: getPermalink('/probate/small-estate-affidavit') },
      ],
    },
    {
      title: 'Estate planning',
      links: [
        { text: 'Plan ahead', href: getPermalink('/estate-planning') },
        { text: 'Wills', href: getPermalink('/estate-planning/wills') },
        { text: 'Revocable living trusts', href: getPermalink('/estate-planning/revocable-living-trusts') },
        { text: 'Powers of attorney', href: getPermalink('/estate-planning/powers-of-attorney') },
      ],
    },
    {
      title: 'Firm',
      links: [
        { text: 'Locations', href: getPermalink('/locations') },
        { text: 'Resources', href: getPermalink('/resources') },
        { text: 'FAQ', href: getPermalink('/faq') },
        { text: 'About', href: getPermalink('/about') },
        { text: 'Contact', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Privacy', href: getPermalink('/privacy') },
    { text: 'Disclaimer', href: getPermalink('/disclaimer') },
  ],
  socialLinks: [],
  footNote: '',
};
