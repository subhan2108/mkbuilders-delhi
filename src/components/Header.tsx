import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY, NAV_LINKS, getWhatsAppUrl } from '../data/siteData';
import type { PageId } from '../utils/router';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Header({ activePage, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (page: PageId) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-shadow duration-200 border-b ${
        scrolled ? 'border-slate-200 shadow-sm' : 'border-slate-100'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-[76px] items-center justify-between gap-4 lg:gap-8">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858] focus-visible:ring-offset-2 rounded-sm"
            aria-label={`${COMPANY.name} – Home`}
          >
            <img
              src={COMPANY.logo}
              alt={COMPANY.name}
              className="h-11 sm:h-12 md:h-14 w-auto object-contain"
            />
          </button>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.page;
              return (
                <button
                  key={link.page}
                  type="button"
                  onClick={() => handleLinkClick(link.page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#FFB000] after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB000] rounded-sm ${
                    isActive
                      ? 'text-[#062858] font-bold after:w-full'
                      : 'text-[#062858]/80 hover:text-[#062858] after:w-0 hover:after:w-full'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Primary CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#FFB000] px-5 py-2.5 text-sm font-semibold text-[#062858] hover:bg-[#E59E00] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858] focus-visible:ring-offset-2"
            >
              Get Free Consultation
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-sm border border-slate-200 text-[#062858] hover:bg-[#F5F6F8] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#062858]"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-slate-200 bg-white shadow-lg"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl px-4 sm:px-6 py-4 flex flex-col"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.page;
              return (
                <button
                  key={link.page}
                  type="button"
                  onClick={() => handleLinkClick(link.page)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between min-h-[46px] px-3 text-left text-base border-b border-slate-100 last:border-b-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F5F6F8] font-bold text-[#062858]'
                      : 'font-medium text-[#062858] hover:bg-[#F5F6F8]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-sm bg-[#FFB000]" aria-hidden="true" />
                  )}
                </button>
              );
            })}

            <div className="pt-4 mt-2 border-t border-slate-200 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#FFB000] px-5 text-sm font-semibold text-[#062858] hover:bg-[#E59E00] transition-colors cursor-pointer"
              >
                Get Free Consultation
              </button>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#062858] px-3 text-sm font-semibold text-[#062858] hover:bg-[#F5F6F8] transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#062858] px-3 text-sm font-semibold text-white hover:bg-[#041B3C] transition-colors"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
