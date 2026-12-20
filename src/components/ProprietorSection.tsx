import { MapPin, MessageCircle, Phone, UserCheck } from 'lucide-react';
import { COMPANY, getWhatsAppUrl } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

export function ProprietorSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="proprietor"
      ref={ref}
      className={`bg-[#062858] text-white py-20 lg:py-24 reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Proprietor Identity Card (uses original logo on clean white frame—no fabricated headshot) */}
          <div className="lg:col-span-4">
            <div className="rounded-sm bg-white p-7 sm:p-8 text-[#062858] shadow-md border-t-4 border-[#FFB000]">
              <div className="flex items-center justify-center pb-6 border-b border-slate-200">
                <img
                  src={COMPANY.logo}
                  alt={COMPANY.name}
                  className="h-16 w-auto object-contain"
                />
              </div>

              <div className="mt-6 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#062858]/70">
                  Proprietor
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#062858]">
                  {COMPANY.proprietor}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#4B5563]">
                  20 Years of Experience
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 space-y-2.5 text-sm text-[#374151]">
                <div className="flex items-center justify-center gap-2">
                  <MapPin className="h-4 w-4 text-[#062858] shrink-0" aria-hidden="true" />
                  <span className="text-center">{COMPANY.addressShort}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Phone className="h-4 w-4 text-[#062858] shrink-0" aria-hidden="true" />
                  <a
                    href={COMPANY.phoneHref}
                    className="font-bold text-[#062858] hover:text-[#FFB000] transition-colors tabular-nums"
                  >
                    {COMPANY.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Proprietor Description Column */}
          <div className="lg:col-span-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#FFB000]">
              Leadership &amp; Direct Supervision
            </p>
            <div className="mt-2 h-[3px] w-14 bg-[#FFB000]" aria-hidden="true" />

            <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-white">
              About the Proprietor — {COMPANY.proprietor}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-200 max-w-2xl">
              <p>
                <strong className="font-semibold text-white">{COMPANY.proprietor}</strong>{' '}
                leads {COMPANY.name} from Nihal Vihar, Nangloi, Delhi, bringing 20 years
                of practical experience in residential and commercial construction and
                renovation work.
              </p>
              <p>
                With a focus on straightforward communication and quality workmanship, he
                oversees building projects covering houses (makaan), shops (dukaan),
                floors, kothis, warehouses (godown), and complete indoor and outdoor
                renovations—available with material for client convenience.
              </p>
              <p>
                Every project is taken up under clear agreement conditions so that
                clients can speak directly with the proprietor and move forward with
                mutual understanding at every stage.
              </p>
            </div>

            <div className="mt-7 flex items-center gap-2.5 text-sm font-medium text-[#FFB000]">
              <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Direct consultation available with {COMPANY.proprietor}</span>
            </div>

            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#FFB000] px-7 py-3 text-sm font-bold text-[#062858] hover:bg-[#E59E00] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {COMPANY.phoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppUrl(
                  `Hello ${COMPANY.proprietor}, I would like to discuss a construction or renovation project with ${COMPANY.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-white/45 px-7 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#062858] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
