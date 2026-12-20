import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { COMPANY, IMAGES, PROPERTY_TYPES } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { useReveal } from '../hooks/useReveal';

import type { PageId } from '../utils/router';

interface MaterialSectionProps {
  onDiscussProject: () => void;
  onNavigate: (page: PageId) => void;
}

export function MaterialSection({ onDiscussProject, onNavigate }: MaterialSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  const handleClick = () => {
    onDiscussProject();
    onNavigate('contact');
  };

  return (
    <section
      id="with-material"
      ref={ref}
      className={`bg-[#062858] text-white py-20 lg:py-28 reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFB000]">
              Turnkey Convenience
            </p>
            <div className="mt-2 h-[3px] w-14 bg-[#FFB000]" aria-hidden="true" />

            <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Complete Construction With Material
            </h2>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl">
              Planning to build your house, shop, kothi, floor or warehouse? M A BUILDERS
              DELHI NV provides construction services with material to help make your
              building project easier and more convenient.
            </p>

            {/* Property Types Covered (clean hairline list) */}
            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FFB000] mb-4">
                Property Types We Build
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {PROPERTY_TYPES.map((item) => (
                  <li key={item.name} className="flex items-center gap-2.5 text-sm text-white">
                    <CheckCircle2
                      className="h-4 w-4 text-[#FFB000] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-semibold">{item.name}</span>
                    <span className="text-slate-300">({item.localTerm})</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={handleClick}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-[#FFB000] px-7 py-3 text-sm font-bold text-[#062858] hover:bg-[#E59E00] transition-colors cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#062858]"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={COMPANY.phoneHref}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-white/35 px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#062858] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {COMPANY.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Architectural Construction Image Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative h-full min-h-[320px] sm:min-h-[420px] overflow-hidden rounded-sm border border-white/15">
              <SafeImage
                src={IMAGES.constructionMaterial}
                alt="Orderly multi-storey RCC construction site with brick masonry and structural materials"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
