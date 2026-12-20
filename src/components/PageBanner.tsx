import { ChevronRight } from 'lucide-react';
import { COMPANY } from '../data/siteData';
import type { PageId } from '../utils/router';

interface PageBannerProps {
  title: string;
  subtitle: string;
  breadcrumbLabel: string;
  onNavigate: (page: PageId) => void;
}

export function PageBanner({
  title,
  subtitle,
  breadcrumbLabel,
  onNavigate,
}: PageBannerProps) {
  return (
    <section className="relative bg-[#062858] text-white border-b-4 border-[#FFB000]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#FFB000] transition-colors cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="font-medium text-[#FFB000]">{breadcrumbLabel}</span>
        </nav>

        <h1
          className="mt-4 font-bold tracking-tight text-white leading-tight"
          style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)' }}
        >
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200">
          {subtitle}
        </p>
        <p className="mt-4 text-xs font-medium text-slate-300/90">
          {COMPANY.name} · {COMPANY.addressShort}
        </p>
      </div>
    </section>
  );
}
