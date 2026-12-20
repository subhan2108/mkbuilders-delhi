import { Award, Building2, FileText, Layers, ShieldCheck, Users } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

const ICON_MAP = {
  award: Award,
  shield: ShieldCheck,
  layers: Layers,
  building: Building2,
  file: FileText,
  users: Users,
} as const;

export function WhyChooseUsSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="why-choose-us"
      ref={ref}
      className={`bg-[#F5F6F8] py-20 lg:py-28 border-b border-slate-200/70 reveal-section ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062858]">
            Our Commitment
          </p>
          <div className="mt-2 h-[3px] w-14 bg-[#FFB000]" aria-hidden="true" />
          <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-[#062858]">
            Why Choose M A Builders Delhi NV
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
            Built on practical experience, quality workmanship, and clear working
            conditions for every homeowner and commercial property owner we serve.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-sm bg-white p-7 border border-slate-200/90 transition-all duration-200 hover:border-[#FFB000] hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-[#062858] text-[#FFB000]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-sm font-bold text-[#062858]/35 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#062858] tabular-nums">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
