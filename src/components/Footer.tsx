import { MapPin, Phone, User } from 'lucide-react';
import { COMPANY, NAV_LINKS, SERVICES } from '../data/siteData';
import type { PageId } from '../utils/router';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({ onNavigate, onSelectService }: FooterProps) {
  return (
    <footer className="bg-[#041B3C] text-white border-t-4 border-[#FFB000]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-block rounded-sm bg-white px-3.5 py-2.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB000]"
              aria-label={`${COMPANY.name} – Home`}
            >
              <img
                src={COMPANY.logo}
                alt={COMPANY.name}
                className="h-14 w-auto object-contain"
              />
            </button>
            <h3 className="mt-5 font-display text-lg font-bold text-white">
              {COMPANY.name}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 max-w-xs">
              Professional construction and renovation contractor in Nihal Vihar, Nangloi,
              Delhi with 20 years of experience. All work done with agreement conditions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-[#FFB000]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.page}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.page)}
                    className="text-sm text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-[#FFB000]">
              Our Services
            </h4>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectService(service.title);
                      onNavigate('services');
                    }}
                    className="text-sm text-slate-300 hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-[#FFB000]">
              Contact Details
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <User className="h-4 w-4 text-[#FFB000] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Proprietor: {COMPANY.proprietor}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#FFB000] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={COMPANY.phoneHref}
                  className="font-semibold text-white hover:text-[#FFB000] transition-colors tabular-nums"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#FFB000] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">{COMPANY.addressShort}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-300">
          <p>© 2026 {COMPANY.name}. All Rights Reserved.</p>
          <p>Construction With Material · Work With Agreement</p>
        </div>
      </div>
    </footer>
  );
}
