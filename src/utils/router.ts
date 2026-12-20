export type PageId = 'home' | 'about' | 'services' | 'our-work' | 'contact';

export const PAGE_ROUTES: Record<PageId, string> = {
  home: '#/',
  about: '#/about',
  services: '#/services',
  'our-work': '#/our-work',
  contact: '#/contact',
};

export const PAGE_TITLES: Record<PageId, string> = {
  home: 'M A Builders Delhi NV | Construction & Renovation in Nangloi',
  about: 'About Us | M A Builders Delhi NV',
  services: 'Our Services | M A Builders Delhi NV',
  'our-work': 'Our Work | M A Builders Delhi NV',
  contact: 'Contact Us | M A Builders Delhi NV',
};

export function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase();
  switch (cleaned) {
    case 'about':
    case 'about-us':
    case 'why-choose-us':
    case 'agreement':
    case 'experience':
      return 'about';
    case 'services':
    case 'with-material':
      return 'services';
    case 'our-work':
    case 'gallery':
      return 'our-work';
    case 'contact':
    case 'contact-us':
      return 'contact';
    default:
      return 'home';
  }
}
