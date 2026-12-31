/** Single source for firm contact details. Leave office fields empty until the client confirms them. */
export const site = {
  name: 'J. West Law Firm, PLLC',
  shortName: 'J. West Law Firm',
  aka: 'Idaho Estate and Probate',
  url: 'https://www.jwestlawfirm.com',
  phone: '888-413-2595',
  phoneHref: 'tel:888-413-2595',
  email: 'info@JWestLawFirm.com',
  attorney: 'James West',
  responsibleAttorney: 'James West, J. West Law Firm, PLLC',
  base: "Coeur d'Alene, Idaho",
  sameAs: ['https://www.facebook.com/IdahoEstateandProbate'],
  // TODO(client): publish a real office street address and hours before relying on local NAP. Do not invent these.
  office: {
    street: '',
    city: '',
    region: '',
    postalCode: '',
    hours: '',
    latitude: '',
    longitude: '',
  },
  /** Flip to true only after the attorney approves the checklist PDF for public download. */
  checklistApproved: false,
};

export const officePublished = Boolean(site.office.street && site.office.city && site.office.region);

export const officeAddressLine = officePublished
  ? `${site.office.street}, ${site.office.city}, ${site.office.region} ${site.office.postalCode}`.trim()
  : '';

export const formDisclaimer =
  'Submitting this form does not create an attorney-client relationship. Please do not send confidential information until the firm has agreed in writing to represent you.';

export const footerDisclaimer =
  'Attorney advertising. The information on this website is general and not legal advice. Contacting the firm does not create an attorney-client relationship.';
