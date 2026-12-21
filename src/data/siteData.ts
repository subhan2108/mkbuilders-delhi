export const COMPANY = {
  name: 'M A BUILDERS DELHI NV',
  proprietor: 'Mr. Maksood',
  experience: '20 Years of Experience',
  phoneDisplay: '9818387071',
  phoneHref: 'tel:+919818387071',
  whatsappNumber: '919818387071',
  whatsappDefaultMessage:
    'Hello M A BUILDERS DELHI NV, I am interested in your construction and renovation services. Please share more details.',
  address: 'Nihal Vihar, Nangloi, Delhi – 110041, India',
  addressShort: 'Nihal Vihar, Nangloi, Delhi – 110041',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Nihal+Vihar,+Nangloi,+Delhi+110041,+India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Nihal%20Vihar,%20Nangloi,%20Delhi%20110041&t=&z=14&ie=UTF8&iwloc=&output=embed',
  logo: '/assets/aistudio/MA_Builders_Delhi_NV_Logo_f1c52198.png',
} as const;

export function getWhatsAppUrl(message?: string): string {
  const text = encodeURIComponent(message || COMPANY.whatsappDefaultMessage);
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${text}`;
}

export const IMAGES = {
  heroResidential: '/src/assets/images/hero_residential_build_1797772155590.jpg',
  residentialConstruction: '/src/assets/images/service_residential_construction.jpg',
  commercialShop: '/src/assets/images/service_commercial_shop_1797772156567.jpg',
  commercialConstruction: '/src/assets/images/commercial-construction-in-delhi.avif',
  indoorRenovation: '/src/assets/images/service_indoor_renovation_1797772154772.jpg',
  homeRenovation: '/src/assets/images/service_home_renovation.webp',
  homeRenovationCard: '/src/assets/images/service_home_renovation.jpg',
  outdoorRenovation: '/src/assets/images/service_outdoor_renovation_1797772157038.jpg',
  warehouseFloor: '/src/assets/images/service_warehouse_floor.webp',
  constructionMaterial: '/src/assets/images/construction_with_material_1797772160549.jpg',
  materialSite: '/src/assets/images/material_construction_site.jpg',
  multiStoreyBuild: '/src/assets/images/multi_storey_structural_build.jpg',
  proprietor: '/src/assets/images/proprietor_maksood.jpg',
} as const;

import type { PageId } from '../utils/router';

export const NAV_LINKS: { label: string; href: string; page: PageId }[] = [
  { label: 'Home', href: '#/', page: 'home' },
  { label: 'About Us', href: '#/about', page: 'about' },
  { label: 'Services', href: '#/services', page: 'services' },
  { label: 'Our Work', href: '#/our-work', page: 'our-work' },
  { label: 'Contact Us', href: '#/contact', page: 'contact' },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: 'home' | 'store' | 'interior' | 'exterior' | 'renovation' | 'warehouse';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-construction',
    number: '01',
    title: 'Residential Construction',
    description:
      'Complete house construction services for your dream home, from foundation to finishing, with material.',
    image: IMAGES.residentialConstruction,
    alt: 'Residential house construction facade with balconies, tiled elevation, and ground floor entrance by M A BUILDERS DELHI NV',
    icon: 'home',
  },
  {
    id: 'commercial-construction',
    number: '02',
    title: 'Commercial Construction',
    description:
      'Construction services for shops, commercial properties and business spaces with a focus on quality and functionality.',
    image: IMAGES.commercialConstruction,
    alt: 'Commercial building construction in Delhi by M A BUILDERS DELHI NV',
    icon: 'store',
  },
  {
    id: 'indoor-renovation',
    number: '03',
    title: 'Indoor Renovation',
    description:
      'Transform your interiors with professional renovation services, improving the look, comfort and functionality of your space.',
    image: IMAGES.homeRenovation,
    alt: 'Before and after indoor renovation showing restored walls, ceiling, and wooden flooring',
    icon: 'interior',
  },
  {
    id: 'outdoor-renovation',
    number: '04',
    title: 'Outdoor Renovation',
    description:
      "Upgrade your property's exterior with professional outdoor renovation and improvement services.",
    image: IMAGES.outdoorRenovation,
    alt: 'Representative residential exterior renovation featuring boundary wall, gate, and facade lighting',
    icon: 'exterior',
  },
  {
    id: 'home-renovation',
    number: '05',
    title: 'Home Renovation',
    description:
      'Give your home a fresh new look with comprehensive renovation solutions tailored to your requirements.',
    image: IMAGES.homeRenovationCard,
    alt: 'Home renovation in progress showing drywall preparation, ladder, paint roller, and wooden flooring',
    icon: 'renovation',
  },
  {
    id: 'warehouse-construction',
    number: '06',
    title: 'Warehouse Construction',
    description:
      'Construction services for warehouses, godowns, and industrial storage spaces with strong structures and spacious layouts.',
    image: IMAGES.warehouseFloor,
    alt: 'Spacious industrial warehouse and godown interior with steel roof structure and concrete flooring',
    icon: 'warehouse',
  },
  {
    id: 'floor-construction',
    number: '07',
    title: 'Floor Construction',
    description:
      'Construction services for new and additional floors with solid RCC structural work, brickwork, and quality finishing.',
    image: IMAGES.multiStoreyBuild,
    alt: 'Multi-storey floor construction and structural RCC work by M A BUILDERS DELHI NV',
    icon: 'exterior',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: '20 Years of Experience',
    description:
      'Two decades of practical experience in residential and commercial construction across Delhi.',
    icon: 'award',
  },
  {
    title: 'Quality Construction Work',
    description:
      'Strong focus on solid workmanship, structural care, and neat finishing across every stage.',
    icon: 'shield',
  },
  {
    title: 'Construction With Material',
    description:
      'End-to-end building work with material arranged for a simpler, more convenient construction process.',
    icon: 'layers',
  },
  {
    title: 'Residential & Commercial Projects',
    description:
      'Experience handling houses (makaan), kothis, shops (dukaan), floors, and warehouses (godown).',
    icon: 'building',
  },
  {
    title: 'Work With Agreement Conditions',
    description:
      'Clear communication and mutually agreed terms documented through agreement conditions.',
    icon: 'file',
  },
  {
    title: 'Professional Customer Service',
    description:
      'Direct coordination with proprietor Mr. Maksood and attentive support from planning to completion.',
    icon: 'users',
  },
] as const;

export const GALLERY_CATEGORIES = [
  'All',
  'House Construction',
  'Shop Construction',
  'Building & Floor Construction',
  'Indoor Renovation',
  'Outdoor Renovation',
  'Commercial Construction',
  'Warehouse Construction',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'All'>;
  title: string;
  caption: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'house-construction',
    category: 'House Construction',
    title: 'Modern Residential House & Kothi',
    caption: 'Sample architectural reference for full house and kothi construction.',
    image: IMAGES.heroResidential,
    alt: 'Sample architectural visual of a modern residential house and kothi exterior',
    objectPosition: 'center center',
  },
  {
    id: 'shop-construction',
    category: 'Shop Construction',
    title: 'Retail Shopfront & Commercial Row',
    caption: 'Sample architectural reference for ground-floor shop and dukaan construction.',
    image: IMAGES.commercialShop,
    alt: 'Sample architectural visual of ground-floor retail shops with clean glass storefronts',
    objectPosition: 'left bottom',
  },
  {
    id: 'building-floor',
    category: 'Building & Floor Construction',
    title: 'Multi-Storey Floor & Structural Build',
    caption: 'Multi-storey floor construction and structural RCC work.',
    image: IMAGES.multiStoreyBuild,
    alt: 'Multi-storey floor and structural building construction by M A BUILDERS DELHI NV',
    objectPosition: 'center 55%',
  },
  {
    id: 'indoor-renovation',
    category: 'Indoor Renovation',
    title: 'Contemporary Living Interior',
    caption: 'Sample architectural reference for flooring, ceiling, and wall paneling upgrades.',
    image: IMAGES.indoorRenovation,
    alt: 'Sample architectural visual of indoor living room renovation with marble floors and cove lighting',
    objectPosition: 'center center',
  },
  {
    id: 'outdoor-renovation',
    category: 'Outdoor Renovation',
    title: 'Exterior Facade, Gate & Boundary',
    caption: 'Sample architectural reference for front elevation, boundary wall, and courtyard updates.',
    image: IMAGES.outdoorRenovation,
    alt: 'Sample architectural visual of residential outdoor renovation and paved driveway',
    objectPosition: 'center center',
  },
  {
    id: 'commercial-construction',
    category: 'Commercial Construction',
    title: 'Mixed-Use Commercial Building',
    caption: 'Sample architectural reference for commercial property and workspace development.',
    image: IMAGES.commercialShop,
    alt: 'Sample architectural visual of a modern multi-storey commercial complex in Delhi',
    objectPosition: 'right top',
  },
  {
    id: 'warehouse-construction',
    category: 'Warehouse Construction',
    title: 'Industrial Warehouse & Godown',
    caption: 'Sample architectural reference for concrete godown and wide-bay storage buildings.',
    image: IMAGES.warehouseFloor,
    alt: 'Sample architectural visual of a modern warehouse and godown facility with loading bays',
    objectPosition: 'center center',
  },
];

export const PROPERTY_TYPES = [
  { name: 'Houses', localTerm: 'Makaan' },
  { name: 'Shops', localTerm: 'Dukaan' },
  { name: 'Floors', localTerm: 'Additional & New Floors' },
  { name: 'Kothis', localTerm: 'Independent Villas' },
  { name: 'Warehouses', localTerm: 'Godown' },
] as const;
