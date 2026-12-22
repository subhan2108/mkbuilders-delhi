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

export interface ServicePhoto {
  src: string;
  label: string;
  alt: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  overview: string;
  highlights: string[];
  image: string;
  alt: string;
  icon: 'home' | 'store' | 'interior' | 'exterior' | 'renovation' | 'warehouse';
  gallery: ServicePhoto[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-construction',
    number: '01',
    title: 'Residential Construction',
    description:
      'Complete house construction services for your dream home, from foundation to finishing, with material.',
    overview:
      'We construct durable residential houses (makaan) and kothis in Delhi with complete supervision from layout and foundation through RCC framing, brickwork, plastering, and final finishing. Every residential project is carried out under clear agreement conditions with material ready.',
    highlights: [
      'Complete foundation, RCC columns, beams, and slab work',
      'Quality brickwork, plastering, plumbing, and electrical coordination',
      'Front elevation, balconies, doors, windows, and finishing work',
      'Direct supervision by Mr. Maksood with material ready',
    ],
    image: '/src/assets/images/services/residential-construction-1.jpg',
    alt: 'Multi-storey residential house under construction by M A BUILDERS DELHI NV',
    icon: 'home',
    gallery: [
      {
        src: '/src/assets/images/services/residential-construction-1.jpg',
        label: 'Residential Construction – Part 1',
        alt: 'Multi-storey residential house brickwork and RCC slab work by M A BUILDERS DELHI NV',
      },
      {
        src: IMAGES.residentialConstruction,
        label: 'Residential Construction – Part 2',
        alt: 'Residential house front elevation with tiled balconies and ground floor gate',
      },
    ],
  },
  {
    id: 'commercial-construction',
    number: '02',
    title: 'Commercial Construction',
    description:
      'Construction services for shops, commercial properties and business spaces with a focus on quality and functionality.',
    overview:
      'From ground-floor retail shops (dukaan) to multi-storey commercial buildings, we build practical, long-lasting business spaces designed for daily operations and strong structural reliability across Nihal Vihar, Nangloi, and Delhi.',
    highlights: [
      'Shops, showrooms, offices, and mixed-use commercial builds',
      'Heavy-duty shutter openings, flooring, and strong structural framing',
      'Functional multi-floor layouts tailored to your business needs',
      'Agreement-based execution with material ready',
    ],
    image: '/src/assets/images/services/commercial-construction-1.jpg',
    alt: 'Commercial multi-storey shop and building construction in Delhi by M A BUILDERS DELHI NV',
    icon: 'store',
    gallery: [
      {
        src: '/src/assets/images/services/commercial-construction-1.jpg',
        label: 'Commercial Construction – Part 1',
        alt: 'Commercial building with ground floor shutter shop and upper floors in Nihal Vihar, Delhi',
      },
    ],
  },
  {
    id: 'complete-renovation',
    number: '03',
    title: 'Complete Renovation',
    description:
      'Upgrade your property inside and out with complete renovation and improvement services tailored to your requirements.',
    overview:
      'Transform older properties into modern, well-finished spaces with our end-to-end renovation service. We handle structural repairs, brickwork modifications, exterior facade upgrades, stone cladding, railings, gates, and interior finishing.',
    highlights: [
      'Full front elevation makeover, cladding, paint, and lighting',
      'Structural repair, plastering, window framing, and balcony work',
      'Interior flooring, wall finishing, and modern gate installation',
      'Clear project terms under agreement with material ready',
    ],
    image: '/src/assets/images/services/complete-renovation-1.jpg',
    alt: 'Completed modern residential facade renovation with dark gate and lighting by M A BUILDERS DELHI NV',
    icon: 'exterior',
    gallery: [
      {
        src: '/src/assets/images/services/complete-renovation-1.jpg',
        label: 'Complete Renovation – Part 1',
        alt: 'Finished modern multi-storey home exterior renovation with stone cladding, railings, and main gate',
      },
      {
        src: '/src/assets/images/services/complete-renovation-2.jpg',
        label: 'Complete Renovation – Part 2',
        alt: 'Scaffolding erected for exterior plastering and facade renovation work',
      },
      {
        src: '/src/assets/images/services/complete-renovation-3.jpg',
        label: 'Complete Renovation – Part 3',
        alt: 'Multi-storey brickwork, window frames, and balcony structural renovation',
      },
      {
        src: '/src/assets/images/services/complete-renovation-4.jpg',
        label: 'Complete Renovation – Part 4',
        alt: 'Upper floor brick masonry and slab shuttering support during complete renovation',
      },
    ],
  },
  {
    id: 'home-rebuild',
    number: '04',
    title: 'Home Rebuild',
    description:
      'Give your home a fresh new look with comprehensive rebuild solutions tailored to your requirements.',
    overview:
      'When your existing plot or older structure needs a fresh start, we manage complete home rebuilding—from foundation footings and steel reinforcement cages to full brickwork, staircase construction, and floor-by-floor completion.',
    highlights: [
      'Plot preparation, foundation footing, and steel column erection',
      'Ground-to-top masonry, staircase building, and door framing',
      'Strong RCC structural alignment inspected at every stage',
      'Complete rebuild work with material ready under agreement',
    ],
    image: '/src/assets/images/services/home-rebuild-1.jpg',
    alt: 'Home rebuild foundation and RCC column steel work by M A BUILDERS DELHI NV',
    icon: 'renovation',
    gallery: [
      {
        src: '/src/assets/images/services/home-rebuild-1.jpg',
        label: 'Home Rebuild – Part 1',
        alt: 'Foundation excavation, brick footing, and vertical RCC column reinforcement bars',
      },
      {
        src: '/src/assets/images/services/home-rebuild-2.jpg',
        label: 'Home Rebuild – Part 2',
        alt: 'First floor brick wall masonry, staircase structure, and door frame installation',
      },
      {
        src: '/src/assets/images/services/home-rebuild-3.jpg',
        label: 'Home Rebuild – Part 3',
        alt: 'Plot preparation with vertical steel column cages and side brick walls',
      },
      {
        src: '/src/assets/images/services/home-rebuild-4.jpg',
        label: 'Home Rebuild – Part 4',
        alt: 'On-site supervision of column reinforcement alignment during home rebuild',
      },
      {
        src: '/src/assets/images/services/home-rebuild-5.jpg',
        label: 'Home Rebuild – Part 5',
        alt: 'Inspection of RCC steel column structure and plot foundation during rebuild',
      },
    ],
  },
  {
    id: 'factory-construction',
    number: '05',
    title: 'Factory Construction',
    description:
      'Construction services for factories, godowns, and industrial spaces with strong structures and spacious layouts.',
    overview:
      'We construct spacious, sturdy factories and industrial facilities built to handle heavy loads, wide bays, and easy movement. Every build focuses on solid foundations, durable flooring, and reliable structural strength.',
    highlights: [
      'Wide-bay layouts for factory, manufacturing, and industrial use',
      'Heavy-duty concrete flooring and strong structural columns',
      'Loading entrances, rolling shutters, and high-clearance roofing',
      'Delivered under clear agreement conditions with material ready',
    ],
    image: '/src/assets/images/services/factory-construction-1.jpg',
    alt: 'Multi-storey industrial factory building with rolling shutters constructed by M A BUILDERS DELHI NV',
    icon: 'warehouse',
    gallery: [
      {
        src: '/src/assets/images/services/factory-construction-1.jpg',
        label: 'Factory Construction – Part 1',
        alt: 'Multi-storey industrial factory building with rolling shutters and loading platform in Delhi',
      },
    ],
  },
  {
    id: 'floor-construction',
    number: '06',
    title: 'Floor Construction',
    description:
      'Construction services for new and additional floors with solid RCC structural work, brickwork, and quality finishing.',
    overview:
      'Need to add an extra floor or construct multiple floors on your building? We specialize in new and additional floor construction with proper structural integration, neat brickwork, balcony slabs, and complete finishing.',
    highlights: [
      'New multi-storey floors and upper-floor extensions',
      'Reinforced RCC slab casting, beams, and column extensions',
      'Balanced brickwork, windows, balconies, and exterior plaster',
      'Experienced execution with material ready under agreement',
    ],
    image: IMAGES.multiStoreyBuild,
    alt: 'Multi-storey floor construction and structural RCC work by M A BUILDERS DELHI NV',
    icon: 'exterior',
    gallery: [
      {
        src: IMAGES.multiStoreyBuild,
        label: 'Floor Construction – Part 1',
        alt: 'Multi-storey floor construction and structural RCC work by M A BUILDERS DELHI NV',
      },
    ],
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
      'Experience handling houses (makaan), kothis, shops (dukaan), floors, and factories.',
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
  'Complete Renovation',
  'Commercial Construction',
  'Factory Construction',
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
    id: 'complete-renovation',
    category: 'Complete Renovation',
    title: 'Exterior Facade, Gate & Boundary',
    caption: 'Sample architectural reference for complete renovation, boundary wall, and courtyard updates.',
    image: IMAGES.outdoorRenovation,
    alt: 'Sample architectural visual of residential complete renovation and paved driveway',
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
    id: 'factory-construction',
    category: 'Factory Construction',
    title: 'Industrial Factory & Storage Build',
    caption: 'Multi-storey factory building with rolling shutters and loading platform.',
    image: '/src/assets/images/services/factory-construction-1.jpg',
    alt: 'Multi-storey industrial factory building constructed by M A BUILDERS DELHI NV',
    objectPosition: 'center center',
  },
];

export const PROPERTY_TYPES = [
  { name: 'Houses', localTerm: 'Makaan' },
  { name: 'Shops', localTerm: 'Dukaan' },
  { name: 'Floors', localTerm: 'Additional & New Floors' },
  { name: 'Kothis', localTerm: 'Independent Villas' },
  { name: 'Factories', localTerm: 'Industrial & Storage' },
] as const;
