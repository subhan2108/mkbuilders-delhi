import { MessageCircle } from 'lucide-react';
import { COMPANY, SERVICES, getWhatsAppUrl } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { useReveal } from '../hooks/useReveal';

export function ServicesSection() {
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
            Complete residential, commercial, renovation, and warehouse construction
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
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#062858]">
                <SafeImage
                  src={service.image}
                  alt={service.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041B3C]/50 via-transparent to-transparent" />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-[#062858] leading-snug">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563] flex-1">
                  {service.description}
                </p>

                <div className="mt-6 pt-5 border-t border-slate-100">
                  <a
                    href={getWhatsAppUrl(
                      `Hello ${COMPANY.name}, I would like to contact you regarding ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm bg-[#F5F6F8] px-4 py-2.5 text-sm font-semibold text-[#062858] hover:bg-[#16A34A] hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858]"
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
