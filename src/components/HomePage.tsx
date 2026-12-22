import { ArrowRight, Building2, FileCheck2, Layers, Award, MessageCircle, Phone } from 'lucide-react';
import { COMPANY, SERVICES, getWhatsAppUrl } from '../data/siteData';
import type { PageId } from '../utils/router';
import { HeroSection } from './HeroSection';
import { WhyChooseUsSection } from './WhyChooseUsSection';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenService: (serviceId: string) => void;
}

const HOME_PILLARS = [
  {
    icon: Award,
    title: '20 Years Experience',
    text: 'Practical construction expertise across Delhi.',
  },
  {
    icon: Layers,
    title: 'With Material',
    text: 'Convenient complete building work with material.',
  },
  {
    icon: Building2,
    title: 'All Property Types',
    text: 'Houses, shops, kothis, floors & factories.',
  },
  {
    icon: FileCheck2,
    title: 'Work With Agreement',
    text: 'Clear, mutually agreed working conditions.',
  },
] as const;

export function HomePage({ onNavigate, onOpenService }: HomePageProps) {
  const featuredServices = SERVICES.slice(0, 3);

  return (
    <>
      <HeroSection onNavigate={onNavigate} />

      {/* Core Highlights Strip */}
      <section className="bg-white border-b border-slate-200/80 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-sm bg-[#F5F6F8] p-5 border border-slate-200/80"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#062858] text-[#FFB000]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-[#062858] tabular-nums">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-sm border-l-4 border-[#FFB000] bg-[#FFF8E6] px-5 py-3.5 text-sm text-[#062858]">
            <Layers className="h-4 w-4 shrink-0 text-[#062858]" aria-hidden="true" />
            <p>
              <strong className="font-bold">Working Condition:</strong> We only work with
              material ready.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="bg-[#F5F6F8] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062858]">
                What We Build
              </p>
              <div className="mt-2 h-[3px] w-14 bg-[#FFB000]" aria-hidden="true" />
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold tracking-tight text-[#062858]">
                Featured Services
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#062858] hover:text-[#FFB000] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>View All {SERVICES.length} Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-sm bg-white border border-slate-200 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => onOpenService(service.id)}
                  aria-label={`View ${service.title} photos`}
                  className="aspect-[4/3] w-full overflow-hidden bg-[#062858] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFB000]"
                >
                  <SafeImage
                    src={service.image}
                    alt={service.alt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </button>
                <div className="flex flex-1 flex-col p-6">
                  <button
                    type="button"
                    onClick={() => onOpenService(service.id)}
                    className="text-left cursor-pointer focus:outline-none focus-visible:underline"
                  >
                    <h3 className="text-lg font-bold text-[#062858] group-hover:text-[#0B408F] transition-colors">
                      {service.title}
                    </h3>
                  </button>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563] flex-1">
                    {service.description}
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenService(service.id)}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm bg-[#062858] px-3 text-sm font-semibold text-white hover:bg-[#0B408F] transition-colors cursor-pointer whitespace-nowrap"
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
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm bg-[#F5F6F8] px-3 text-sm font-semibold text-[#062858] hover:bg-[#16A34A] hover:text-white transition-colors whitespace-nowrap"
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

      {/* Why Choose Us included directly on Home Page */}
      <WhyChooseUsSection />

      {/* Explore Pages Directory & Direct Contact CTA */}
      <section className="bg-white py-16 lg:py-20 border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm bg-[#062858] p-8 sm:p-12 text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFB000]">
                Ready To Start Your Project?
              </p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Explore Our Company, Gallery &amp; Working Terms
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-200">
                Learn more about {COMPANY.name}, led by {COMPANY.proprietor}, view sample
                architectural categories, or get in touch directly for a consultation.
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="text-[#FFB000] hover:underline underline-offset-4 cursor-pointer"
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="text-[#FFB000] hover:underline underline-offset-4 cursor-pointer"
                >
                  All Services
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('our-work')}
                  className="text-[#FFB000] hover:underline underline-offset-4 cursor-pointer"
                >
                  Our Work Gallery
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#16A34A] px-7 py-3 text-sm font-bold text-white hover:bg-[#15803D] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Contact Us</span>
              </a>
              <a
                href={COMPANY.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-white/40 px-7 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#062858] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
