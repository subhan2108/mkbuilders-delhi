import { ArrowRight, MessageCircle } from 'lucide-react';
import { COMPANY, SERVICES, getWhatsAppUrl } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { useReveal } from '../hooks/useReveal';

interface ServicesSectionProps {
  onOpenService: (serviceId: string) => void;
}

export function ServicesSection({ onOpenService }: ServicesSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      className={`bg-[#F5F6F8] py-20 lg:py-28 border-t border-slate-200/70 reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062858]">
            What We Build
          </p>
          <div className="mt-2 h-[3px] w-14 bg-[#FFB000]" aria-hidden="true" />
          <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-[#062858]">
            Our Construction &amp; Renovation Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Complete residential, commercial, renovation, and factory construction
            solutions available with material and agreement conditions across Delhi.
          </p>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-sm bg-white border border-slate-200/90 transition-all duration-200 hover:-translate-y-1 hover:border-[#062858]/30 hover:shadow-md"
            >
              {/* 4:3 Photograph */}
              <button
                type="button"
                onClick={() => onOpenService(service.id)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#062858] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFB000]"
                aria-label={`View ${service.title} photos`}
              >
                <SafeImage
                  src={service.image}
                  alt={service.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041B3C]/50 via-transparent to-transparent" />
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <button
                  type="button"
                  onClick={() => onOpenService(service.id)}
                  className="text-left cursor-pointer focus:outline-none focus-visible:underline"
                >
                  <h3 className="text-xl font-bold text-[#062858] leading-snug group-hover:text-[#0B408F] transition-colors">
                    {service.title}
                  </h3>
                </button>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] flex-1">
                  {service.description}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenService(service.id)}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm bg-[#062858] px-3 py-2.5 text-sm font-semibold text-white hover:bg-[#0B408F] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858]"
                  >
                    <span>View Photos</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${COMPANY.name}, I would like to contact you regarding ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm bg-[#F5F6F8] px-3 py-2.5 text-sm font-semibold text-[#062858] hover:bg-[#16A34A] hover:text-white transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Contact Us</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
