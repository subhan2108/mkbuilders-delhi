import { Building2, FileText, Layers, Award } from 'lucide-react';
import { COMPANY, IMAGES } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { useReveal } from '../hooks/useReveal';

const ABOUT_HIGHLIGHTS = [
  {
    icon: Award,
    title: '20+ Years of Experience',
    subtitle: 'Proven dedication to Delhi construction work',
  },
  {
    icon: Building2,
    title: 'Residential & Commercial Construction',
    subtitle: 'Houses, kothis, shops, floors & warehouses',
  },
  {
    icon: Layers,
    title: 'Construction With Material',
    subtitle: 'Convenient end-to-end building delivery',
  },
  {
    icon: FileText,
    title: 'Agreement-Based Work',
    subtitle: 'Clear understanding of mutually agreed terms',
  },
] as const;

export function AboutSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`bg-white py-20 lg:py-28 reveal-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Image Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] overflow-hidden rounded-sm bg-[#F5F6F8]">
              <SafeImage
                src={IMAGES.outdoorRenovation}
                alt="Representative architectural photograph of a modern residential building exterior"
                className="h-full w-full object-cover object-center"
              />
              {/* Crisp Bottom Caption Strip inside image frame */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#041B3C]/95 via-[#041B3C]/75 to-transparent p-6 pt-16 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFB000]">
                  Proprietor
                </p>
                <p className="mt-1 font-display text-xl font-bold">{COMPANY.proprietor}</p>
                <p className="mt-0.5 text-sm text-slate-200">{COMPANY.addressShort}</p>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062858]">
              Who We Are
            </p>
            <div className="mt-2 h-[3px] w-14 bg-[#FFB000]" aria-hidden="true" />

            <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-[#062858]">
              About M A Builders Delhi NV
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#374151] max-w-2xl">
              <p>
                M A BUILDERS DELHI NV is a construction and renovation company based in
                Nihal Vihar, Nangloi, Delhi.
              </p>
              <p>
                With 20 years of experience in the construction industry, we are committed
                to delivering quality construction and renovation services for residential
                and commercial properties.
              </p>
              <p>
                From building houses, shops, floors, kothis and warehouses to indoor and
                outdoor renovation, we focus on quality workmanship, professional service
                and customer satisfaction.
              </p>
              <p>
                We also provide construction work with material, making the construction
                process convenient for our clients.
              </p>
              <p className="font-medium text-[#062858]">
                All work is undertaken with agreement conditions for clear understanding
                between the company and the client.
              </p>
            </div>

            {/* 4 Key Pillars Grid */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-slate-200">
              {ABOUT_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-sm bg-[#F5F6F8] p-4 border border-slate-200/80"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#062858] text-[#FFB000]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#062858] tabular-nums">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#4B5563]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
