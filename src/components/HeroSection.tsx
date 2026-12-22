import { ArrowRight, Check, Phone } from 'lucide-react';
import { COMPANY, IMAGES } from '../data/siteData';
import type { PageId } from '../utils/router';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-[#041B3C] text-white"
    >
      {/* Full-Bleed Architectural Background Photograph */}
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.heroResidential}
          alt="Modern contemporary Indian residential house and kothi architecture at twilight"
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        {/* Light Navy Overlay so the background house remains bright and clearly visible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(6, 40, 88, 0.72) 0%, rgba(6, 40, 88, 0.48) 46%, rgba(6, 40, 88, 0.14) 76%, rgba(6, 40, 88, 0.04) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(4, 27, 60, 0.42) 0%, rgba(4, 27, 60, 0.0) 40%)',
          }}
        />
      </div>

      {/* Top Golden Structural Line */}
      <div className="relative z-10 h-[3px] w-full bg-[#FFB000]" aria-hidden="true" />

      {/* Text Overlaid Directly on Full-Width Hero */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36 xl:py-40">
        <div className="max-w-2xl">
          <p className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#FFB000] drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)]">
            <span>{COMPANY.name}</span>
            <span aria-hidden="true" className="text-white/60">
              ·
            </span>
            <span className="text-white normal-case tracking-normal font-medium">
              Nihal Vihar, Nangloi, Delhi – 110041
            </span>
          </p>

          <h1
            className="font-bold tracking-tight text-white leading-[1.08] drop-shadow-[0_2px_10px_rgba(4,27,60,0.65)]"
            style={{ fontSize: 'clamp(2.15rem, 4.4vw, 3.85rem)' }}
          >
            Building Your Dreams With Quality &amp; Trust
          </h1>

          <p className="mt-5 max-w-xl text-lg sm:text-xl font-semibold leading-snug text-[#FFB000] drop-shadow-[0_1px_6px_rgba(4,27,60,0.8)]">
            For building houses, shops, floors, kothis, and factories — complete
            construction with material Per Square-Fit Rate.
          </p>

          <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-white/95 drop-shadow-[0_1px_6px_rgba(4,27,60,0.75)]">
            M A BUILDERS DELHI NV provides professional construction and renovation
            services backed by 20 years of experience.
          </p>

          {/* Highlighted Core Commitments */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-y border-white/35 py-4 max-w-2xl drop-shadow-[0_1px_4px_rgba(4,27,60,0.65)]">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#FFB000] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-white tabular-nums">
                20 Years of Experience
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#FFB000] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-white">
                Construction With Material
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#FFB000] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-white">
                Work With Agreement
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-[#FFB000] shrink-0" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#FFB000]">
                We Only Work With Material Ready
              </span>
            </div>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-[#FFB000] px-7 py-3 text-sm sm:text-base font-bold text-[#062858] shadow-md hover:bg-[#E59E00] transition-colors whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#062858]"
            >
              <span>Get a Free Consultation</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>

            <a
              href={COMPANY.phoneHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-sm border border-white/80 bg-[#062858]/45 backdrop-blur-[2px] px-7 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white hover:text-[#062858] transition-colors whitespace-nowrap tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB000]"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Call Now – {COMPANY.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

    </section>
  );
}
