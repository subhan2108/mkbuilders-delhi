import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { COMPANY, SERVICES, getWhatsAppUrl, type ServiceItem } from '../data/siteData';
import type { PageId } from '../utils/router';
import { SafeImage } from './SafeImage';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (page: PageId) => void;
  onOpenService: (serviceId: string) => void;
}

export function ServiceDetailPage({
  service,
  onNavigate,
  onOpenService,
}: ServiceDetailPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photos = service.gallery;
  const frontPhoto = photos[0];
  const galleryPhotos = photos.slice(1);
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  useEffect(() => {
    setLightboxIndex(null);
  }, [service.id]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, photos.length]);

  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <>
      {/* Compact Navy Header Banner */}
      <section className="relative w-full overflow-hidden bg-[#062858] text-white border-b-4 border-[#FFB000]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#FFB000] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-[#FFB000] transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[#FFB000] font-semibold">{service.title}</li>
            </ol>
          </nav>

          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-200 hover:text-[#FFB000] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Services</span>
          </button>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {service.title}
          </h1>
        </div>
      </section>

      {/* Main Split Section: Front Image Left, Service Details Right */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Side: Front Image */}
            <div className="lg:col-span-6">
              {frontPhoto && (
                <button
                  type="button"
                  onClick={() => setLightboxIndex(0)}
                  aria-label={`View ${frontPhoto.label} full screen`}
                  className="group relative block w-full overflow-hidden rounded-sm bg-[#062858] border border-slate-200 shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858] focus-visible:ring-offset-2"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SafeImage
                      src={frontPhoto.src}
                      alt={frontPhoto.alt}
                      loading="eager"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-[#041B3C]/0 transition-colors duration-200 group-hover:bg-[#041B3C]/30 flex items-center justify-center">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-[#FFB000] text-[#062858] opacity-0 scale-95 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100">
                      <Expand className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="absolute left-3 top-3 rounded-sm bg-[#062858]/90 px-3 py-1 text-xs font-bold text-[#FFB000]">
                    Part 1
                  </span>
                </button>
              )}
            </div>

            {/* Right Side: About This Service */}
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062858]">
                Service Details
              </p>
              <div className="mt-2 h-[3px] w-14 bg-[#FFB000]" aria-hidden="true" />

              <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#062858]">
                About {service.title}
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#374151]">
                {service.overview}
              </p>

              <ul className="mt-6 space-y-3">
                {service.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#062858]">
                    <CheckCircle2
                      className="h-4 w-4 text-[#FFB000] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{point}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 rounded-sm border-l-4 border-[#FFB000] bg-[#FFF8E6] px-4 py-3 text-sm font-semibold text-[#062858]">
                Working Condition: We only work with material ready.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <a
                  href={getWhatsAppUrl(
                    `Hello ${COMPANY.name}, I would like to contact you regarding ${service.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#16A34A] px-6 py-3 text-sm font-bold text-white hover:bg-[#15803D] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Us on WhatsApp</span>
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#062858]/25 bg-[#F5F6F8] px-6 py-3 text-sm font-semibold text-[#062858] hover:bg-[#062858] hover:text-white transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {COMPANY.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Below: Remaining Images */}
      <section className="bg-[#F5F6F8] py-16 lg:py-20 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062858]">
                Project Gallery
              </p>
              <div className="mt-2 h-[3px] w-14 bg-[#FFB000]" aria-hidden="true" />
              <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-[#062858]">
                More Photos of {service.title}
              </h2>
            </div>
            {galleryPhotos.length > 0 && (
              <p className="text-sm text-[#4B5563]">
                Showing {galleryPhotos.length} additional{' '}
                {galleryPhotos.length === 1 ? 'photo' : 'photos'} — click any image to view
                full screen.
              </p>
            )}
          </div>

          {galleryPhotos.length > 0 ? (
            <div
              className={`mt-10 grid grid-cols-1 gap-6 ${
                galleryPhotos.length === 1
                  ? 'max-w-xl'
                  : galleryPhotos.length === 2
                    ? 'sm:grid-cols-2'
                    : 'sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {galleryPhotos.map((photo, idx) => {
                const fullIndex = idx + 1;
                return (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setLightboxIndex(fullIndex)}
                    className="group flex flex-col overflow-hidden rounded-sm bg-white border border-slate-200 text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#062858]">
                      <SafeImage
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#041B3C]/0 transition-colors duration-200 group-hover:bg-[#041B3C]/35 flex items-center justify-center">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#FFB000] text-[#062858] opacity-0 scale-95 transition-all duration-200 group-hover:opacity-100 group-hover:scale-100">
                          <Expand className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                      <span className="text-sm font-bold text-[#062858]">
                        {photo.label}
                      </span>
                      <span className="rounded-sm bg-[#062858] px-2.5 py-1 text-xs font-bold text-[#FFB000] shrink-0 tabular-nums">
                        Part {fullIndex + 1}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="mt-8 rounded-sm border border-slate-200 bg-white p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <p className="text-base font-bold text-[#062858]">
                  More site photos coming soon
                </p>
                <p className="mt-1 text-sm text-[#4B5563]">
                  Want to see more recent {service.title.toLowerCase()} work? Message us
                  directly on WhatsApp.
                </p>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Hello ${COMPANY.name}, please share more photos of your ${service.title} work.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#16A34A] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#15803D] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="bg-white py-16 lg:py-20 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#062858]">Explore Other Services</h2>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherServices.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onOpenService(other.id)}
                className="group flex items-center gap-4 rounded-sm border border-slate-200 bg-[#F5F6F8] p-3.5 text-left hover:border-[#FFB000] hover:bg-white transition-colors cursor-pointer"
              >
                <div className="h-16 w-20 shrink-0 overflow-hidden rounded-sm bg-[#062858]">
                  <SafeImage
                    src={other.image}
                    alt={other.alt}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold text-[#062858] truncate">{other.title}</p>
                  <p className="mt-0.5 text-xs text-[#4B5563]">
                    {other.gallery.length}{' '}
                    {other.gallery.length === 1 ? 'photo' : 'photos'}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-[#062858]/60 group-hover:text-[#062858] group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.label}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041B3C]/92 p-4 sm:p-6 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-sm bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close image preview"
              className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#062858]/90 text-white hover:bg-[#FFB000] hover:text-[#062858] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex items-center justify-center bg-[#041B3C] max-h-[70vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#062858]/85 text-white hover:bg-[#FFB000] hover:text-[#062858] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#062858]/85 text-white hover:bg-[#FFB000] hover:text-[#062858] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#062858]/70 tabular-nums">
                  {service.title} · Part {lightboxIndex + 1} of {photos.length}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#062858]">
                  {activePhoto.label}
                </h3>
              </div>
              <a
                href={getWhatsAppUrl(
                  `Hello ${COMPANY.name}, I would like to contact you regarding ${service.title} (${activePhoto.label}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#16A34A] px-5 py-2 text-sm font-bold text-white hover:bg-[#15803D] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Contact Us</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
