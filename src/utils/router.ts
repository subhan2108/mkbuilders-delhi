export type PageId = 'home' | 'about' | 'services' | 'service-detail' | 'our-work' | 'contact';

export interface RouteState {
  page: PageId;
  serviceId?: string;
}

export const PAGE_ROUTES: Record<Exclude<PageId, 'service-detail'>, string> = {
  home: '#/',
  about: '#/about',
  services: '#/services',
  'our-work': '#/our-work',
  contact: '#/contact',
};

export function getServiceRoute(serviceId: string): string {
  return `#/services/${serviceId}`;
}

export const PAGE_TITLES: Record<Exclude<PageId, 'service-detail'>, string> = {
  home: 'M A Builders Delhi NV | Construction & Renovation in Nangloi',
  about: 'About Us | M A Builders Delhi NV',
  services: 'Our Services | M A Builders Delhi NV',
  'our-work': 'Our Work | M A Builders Delhi NV',
  contact: 'Contact Us | M A Builders Delhi NV',
};

export function parseHashToRoute(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase();
  if (cleaned.startsWith('services/') && cleaned.length > 'services/'.length) {
    const serviceId = cleaned.slice('services/'.length).trim();
    if (serviceId) {
      return { page: 'service-detail', serviceId };
    }
  }
  return { page: parseHashToPage(hash) };
}

export function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase();
  if (cleaned.startsWith('services/')) {
    return 'service-detail';
  }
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
