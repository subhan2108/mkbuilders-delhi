import { useEffect, useState } from 'react';
import { Expand, Info, MessageCircle, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  getWhatsAppUrl,
  type GalleryCategory,
  type GalleryItem,
} from '../data/siteData';
import { SafeImage } from './SafeImage';
import { useReveal } from '../hooks/useReveal';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const { ref, visible } = useReveal<HTMLElement>();

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxItem]);

  return (
    <section
      id="our-work"
      ref={ref}
      className={`bg-white py-20 lg:py-28 reveal-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062858]">
              Construction &amp; Renovation Showcase
            </p>
            <div className="mt-2 h-[3px] w-14 bg-[#FFB000]" aria-hidden="true" />
            <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-[#062858]">
              Our Work &amp; Service Gallery
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Explore construction and renovation categories across residential,
              commercial, indoor, outdoor, and warehouse work.
            </p>
          </div>

          {/* Transparent Notice about Sample Architectural Imagery */}
          <p className="flex items-start gap-2 text-xs leading-relaxed text-[#4B5563] max-w-sm rounded-sm bg-[#F5F6F8] border border-slate-200 px-4 py-3">
            <Info className="h-4 w-4 text-[#062858] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Images shown below are representative sample architectural visuals used to
              illustrate service categories, not photographs of completed company sites.
            </span>
          </p>
        </div>

        {/* Interactive Category Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter gallery by construction category"
          className="mt-10 flex flex-wrap gap-2 pb-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] rounded-sm px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858] ${
                  isActive
                    ? 'bg-[#062858] text-white'
                    : 'bg-[#F5F6F8] text-[#062858] hover:bg-slate-200/80 border border-slate-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Gallery Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group relative flex flex-col overflow-hidden rounded-sm bg-[#F5F6F8] border border-slate-200 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858] focus-visible:ring-offset-2"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#062858]">
                <SafeImage
                  src={item.image}
                  alt={item.alt}
                  objectPosition={item.objectPosition}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#041B3C]/0 transition-colors duration-200 group-hover:bg-[#041B3C]/35 flex items-center justify-center">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#FFB000] text-[#062858] opacity-0 scale-95 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100">
                    <Expand className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="p-5 bg-white border-t border-slate-100 flex-1 flex flex-col">
                <p className="text-xs font-semibold text-[#062858]/70">
                  {item.category} · Sample Visual
                </p>
                <h3 className="mt-1.5 text-base font-bold text-[#062858] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041B3C]/90 p-4 sm:p-6 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-sm bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#062858]/90 text-white hover:bg-[#FFB000] hover:text-[#062858] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#062858]">
              <SafeImage
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                objectPosition={lightboxItem.objectPosition}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#062858]/70">
                  {lightboxItem.category} · Representative Architectural Visual
                </p>
                <h3 id="lightbox-title" className="mt-1 text-lg font-bold text-[#062858]">
                  {lightboxItem.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#4B5563]">{lightboxItem.caption}</p>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Hello M A BUILDERS DELHI NV, I would like to contact you regarding ${lightboxItem.title} (${lightboxItem.category}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setLightboxItem(null)}
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#16A34A] px-5 py-2 text-sm font-bold text-white hover:bg-[#15803D] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Contact Now</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
