import { ArrowRight, FileCheck2, Phone } from 'lucide-react';
import { COMPANY, IMAGES } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { useReveal } from '../hooks/useReveal';
import type { PageId } from '../utils/router';

interface ExperienceAndAgreementProps {
  onNavigate: (page: PageId) => void;
}

export function ExperienceAndAgreement({ onNavigate }: ExperienceAndAgreementProps) {
  const { ref: expRef, visible: expVisible } = useReveal<HTMLElement>();
  const { ref: agrRef, visible: agrVisible } = useReveal<HTMLElement>();

  return (
    <>
      {/* H. OUR EXPERIENCE */}
      <section
        id="experience"
        ref={expRef}
        className={`relative w-full overflow-hidden bg-[#041B3C] text-white py-24 lg:py-32 reveal-section ${
          expVisible ? 'is-visible' : ''
        }`}
      >
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.commercialShop}
            alt="Representative modern commercial and residential building architecture in Delhi"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(4, 27, 60, 0.88) 0%, rgba(6, 40, 88, 0.90) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="mx-auto mb-6 h-[3px] w-16 bg-[#FFB000]" aria-hidden="true" />
          <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#FFB000]">
            {COMPANY.name}
          </p>
          <h2
            className="mt-4 font-bold tracking-tight text-white tabular-nums leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            20 Years of Experience in Construction
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-100/90">
            Experience, commitment and quality workmanship are the foundation of our
            services. We aim to provide dependable construction and renovation solutions
            for every project.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-[#FFB000] px-7 py-3 text-sm font-bold text-[#062858] hover:bg-[#E59E00] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm border border-white/50 px-7 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#062858] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {COMPANY.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* I. WORK WITH AGREEMENT */}
      <section
        id="agreement"
        ref={agrRef}
        className={`bg-white py-20 lg:py-24 border-b border-slate-200/80 reveal-section ${
          agrVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm bg-[#F5F6F8] border border-slate-200 p-8 sm:p-12 lg:p-14">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-10">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm bg-[#062858] text-[#FFB000]">
                <FileCheck2 className="h-8 w-8" aria-hidden="true" />
              </div>

              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062858]">
                  Transparent Working Conditions
                </p>
                <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#062858]">
                  Your Project. Clear Terms. Work With Agreement.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#374151] max-w-2xl">
                  We believe in clear communication and transparent working conditions. All
                  work is undertaken with agreement conditions so that project requirements
                  and mutually agreed terms are clearly understood.
                </p>
                <p className="mt-4 inline-block rounded-sm border-l-4 border-[#FFB000] bg-[#FFF8E6] px-4 py-2.5 text-sm font-semibold text-[#062858]">
                  Working Condition: We only work with material ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
