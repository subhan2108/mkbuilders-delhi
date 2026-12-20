/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { PageBanner } from './components/PageBanner';
import { AboutSection } from './components/AboutSection';
import { ProprietorSection } from './components/ProprietorSection';
import { ServicesSection } from './components/ServicesSection';
import { MaterialSection } from './components/MaterialSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { GallerySection } from './components/GallerySection';
import { ExperienceAndAgreement } from './components/ExperienceAndAgreement';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import {
  PAGE_ROUTES,
  PAGE_TITLES,
  parseHashToPage,
  type PageId,
} from './utils/router';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parseHashToPage(window.location.hash) : 'home'
  );
  const [selectedService, setSelectedService] = useState<string>(
    'Residential Construction'
  );

  const navigate = useCallback((page: PageId) => {
    setActivePage(page);
    const nextHash = PAGE_ROUTES[page];
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashToPage(window.location.hash);
      setActivePage(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1D36]">
      <Header activePage={activePage} onNavigate={navigate} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage onNavigate={navigate} onSelectService={setSelectedService} />
        )}

        {activePage === 'about' && (
          <>
            <PageBanner
              title="About Us"
              subtitle="20 years of experience delivering residential and commercial construction and renovation services with material across Delhi."
              breadcrumbLabel="About Us"
              onNavigate={navigate}
            />
            <AboutSection />
            <ProprietorSection />
            <WhyChooseUsSection />
            <ExperienceAndAgreement onNavigate={navigate} />
          </>
        )}

        {activePage === 'services' && (
          <>
            <PageBanner
              title="Our Services"
              subtitle="Comprehensive construction and renovation services for houses, shops, kothis, floors, and warehouses."
              breadcrumbLabel="Services"
              onNavigate={navigate}
            />
            <ServicesSection
              onSelectService={setSelectedService}
              onNavigate={navigate}
            />
            <MaterialSection
              onDiscussProject={() => setSelectedService('Construction With Material')}
              onNavigate={navigate}
            />
          </>
        )}

        {activePage === 'our-work' && (
          <>
            <PageBanner
              title="Our Work"
              subtitle="Representative architectural visuals showcasing the residential, commercial, renovation, and warehouse categories we handle."
              breadcrumbLabel="Our Work"
              onNavigate={navigate}
            />
            <GallerySection onNavigate={navigate} />
          </>
        )}

        {activePage === 'contact' && (
          <>
            <PageBanner
              title="Contact Us"
              subtitle="Get in touch directly with Mr. Maksood for consultations, enquiries, and agreement-based construction work."
              breadcrumbLabel="Contact Us"
              onNavigate={navigate}
            />
            <ContactSection selectedService={selectedService} />
          </>
        )}
      </main>

      <Footer onNavigate={navigate} onSelectService={setSelectedService} />
      <WhatsAppButton />
    </div>
  );
}
