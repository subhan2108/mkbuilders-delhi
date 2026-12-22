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
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { MaterialSection } from './components/MaterialSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { GallerySection } from './components/GallerySection';
import { ExperienceAndAgreement } from './components/ExperienceAndAgreement';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { SERVICES } from './data/siteData';
import {
  PAGE_ROUTES,
  PAGE_TITLES,
  getServiceRoute,
  parseHashToRoute,
  type PageId,
  type RouteState,
} from './utils/router';

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window !== 'undefined' ? parseHashToRoute(window.location.hash) : { page: 'home' }
  );
  const [selectedService, setSelectedService] = useState<string>(
    'Residential Construction'
  );

  const activePage = route.page;
  const activeServiceItem =
    activePage === 'service-detail' && route.serviceId
      ? SERVICES.find((s) => s.id === route.serviceId)
      : undefined;

  const navigate = useCallback((page: PageId) => {
    if (page === 'service-detail') return;
    setRoute({ page });
    const nextHash = PAGE_ROUTES[page];
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openService = useCallback((serviceId: string) => {
    setRoute({ page: 'service-detail', serviceId });
    const nextHash = getServiceRoute(serviceId);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (activePage === 'service-detail' && activeServiceItem) {
      document.title = `${activeServiceItem.title} | M A Builders Delhi NV`;
    } else if (activePage === 'service-detail') {
      document.title = PAGE_TITLES.services;
    } else {
      document.title = PAGE_TITLES[activePage];
    }
  }, [activePage, activeServiceItem]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1D36]">
      <Header
        activePage={activePage === 'service-detail' ? 'services' : activePage}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage onNavigate={navigate} onOpenService={openService} />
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
              subtitle="Comprehensive construction and renovation services for houses, shops, kothis, floors, and factories."
              breadcrumbLabel="Services"
              onNavigate={navigate}
            />
            <ServicesSection onOpenService={openService} />
            <MaterialSection
              onDiscussProject={() => setSelectedService('Construction With Material')}
              onNavigate={navigate}
            />
          </>
        )}

        {activePage === 'service-detail' &&
          (activeServiceItem ? (
            <ServiceDetailPage
              service={activeServiceItem}
              onNavigate={navigate}
              onOpenService={openService}
            />
          ) : (
            <>
              <PageBanner
                title="Our Services"
                subtitle="Comprehensive construction and renovation services for houses, shops, kothis, floors, and factories."
                breadcrumbLabel="Services"
                onNavigate={navigate}
              />
              <ServicesSection onOpenService={openService} />
              <MaterialSection
                onDiscussProject={() => setSelectedService('Construction With Material')}
                onNavigate={navigate}
              />
            </>
          ))}

        {activePage === 'our-work' && (
          <>
            <PageBanner
              title="Our Work"
              subtitle="Representative architectural visuals showcasing the residential, commercial, renovation, and factory categories we handle."
              breadcrumbLabel="Our Work"
              onNavigate={navigate}
            />
            <GallerySection />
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
