import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Pricing } from './components/Pricing';
import { Portfolio } from './components/Portfolio';
import { Process } from './components/Process';
import { TechStack } from './components/TechStack';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { CaseStudyModal } from './components/CaseStudyModal';
import { AdminConsole } from './components/AdminConsole';
import { AdminAuthModal, AdminSession } from './components/AdminAuthModal';
import { LogoIntroAnimation } from './components/LogoIntroAnimation';
import { ScrollProgress } from './components/ScrollProgress';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ThemeProvider } from './context/ThemeContext';
import { Project, Service, ClientInquiry } from './types';
import { getStoredInquiries, saveStoredInquiries } from './data/mockInquiries';
import { signOut } from 'firebase/auth';
import { auth } from './firebase';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [searchOpen, setSearchOpen] = useState(false);
  const [adminAuthOpen, setAdminAuthOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminSession, setAdminSession] = useState<AdminSession | null>(null);
  const [inquiries, setInquiries] = useState<ClientInquiry[]>(() => getStoredInquiries());
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<Project | null>(null);
  const [contactInitialService, setContactInitialService] = useState<string | undefined>(undefined);
  const [contactInitialProjectTitle, setContactInitialProjectTitle] = useState<string | undefined>(undefined);
  const [contactInitialBudget, setContactInitialBudget] = useState<string | undefined>(undefined);

  // Global key combo: Cmd+K for search, plus dynamic canonical & og:url SEO tags
  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;

    const handleGlobalKeys = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        if (adminSession) {
          setAdminOpen((prev) => !prev);
        } else {
          setAdminAuthOpen((prev) => !prev);
        }
      }
    };
    window.addEventListener('keydown', handleGlobalKeys);
    return () => window.removeEventListener('keydown', handleGlobalKeys);
  }, [adminSession]);

  const handleOpenAdminGate = () => {
    if (adminSession) {
      setAdminOpen(true);
    } else {
      setAdminAuthOpen(true);
    }
  };

  const handleAdminAuthenticated = (session: AdminSession) => {
    setAdminSession(session);
    setAdminAuthOpen(false);
    setAdminOpen(true);
  };

  const handleAdminSignOut = async () => {
    if (adminSession?.method === 'gmail') {
      try {
        await signOut(auth);
      } catch (err) {
        console.error('Sign out error:', err);
      }
    }
    setAdminSession(null);
    setAdminOpen(false);
  };

  const handleReplayIntro = () => {
    setShowIntro(true);
  };

  const handleUpdateInquiries = (updated: ClientInquiry[]) => {
    setInquiries(updated);
    saveStoredInquiries(updated);
  };

  const handleNewInquirySubmitted = (newInquiry: ClientInquiry) => {
    setInquiries((prev) => [newInquiry, ...prev.filter((i) => i.id !== newInquiry.id)]);
  };

  const scrollToContact = (serviceName?: string, projectTitle?: string, budget?: string) => {
    if (serviceName) setContactInitialService(serviceName);
    if (projectTitle) setContactInitialProjectTitle(projectTitle);
    if (budget) setContactInitialBudget(budget);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPortfolio = () => {
    const el = document.getElementById('portfolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectService = (service: Service) => {
    scrollToContact(service.title, undefined, undefined);
  };

  const handleInquireProject = (project: Project) => {
    scrollToContact(project.categoryLabel, project.title, undefined);
  };

  const handleSelectPlan = (planName: string, budgetRange: string) => {
    scrollToContact(planName, undefined, budgetRange);
  };

  const newInquiriesCount = inquiries.filter((i) => i.status === 'new').length;

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-[#090d14] text-slate-900 dark:text-[#e2e8f0] selection:bg-[#00E5B3]/25 selection:text-[#00E5B3] transition-colors duration-200">
        {/* Thin Fixed Scroll Progress Indicator */}
        <ScrollProgress />

        {/* Logo Entrance Streaking Animation */}
        {showIntro && (
          <LogoIntroAnimation onComplete={() => setShowIntro(false)} />
        )}

        {/* Navigation Top Bar */}
        <Navbar
          onOpenSearch={() => setSearchOpen(true)}
          onInquireClick={() => scrollToContact()}
          onOpenAdmin={handleOpenAdminGate}
          onReplayIntro={handleReplayIntro}
          newInquiriesCount={newInquiriesCount}
        />

        {/* Main Page Flow with Fluid Scroll Animations */}
        <main>
          {/* 1. Hero & Proposition */}
          <Hero
            onInquireClick={() => scrollToContact()}
            onExploreWorkClick={scrollToPortfolio}
          />

          {/* 2. Core Capabilities & Services */}
          <Services onSelectService={handleSelectService} />

          {/* 3. Realistic Naira Plans & Packages */}
          <Pricing onSelectPlan={handleSelectPlan} />

          {/* 4. Portfolio & Selected Work */}
          <Portfolio
            onSelectProject={(project) => setSelectedCaseStudy(project)}
            onInquireProject={handleInquireProject}
          />

          {/* 5. Execution Framework & Process */}
          <Process />

          {/* 6. Architectural Tech Stack */}
          <TechStack />

          {/* 7. Testimonials & Client Verification */}
          <Testimonials />

          {/* 8. Frequently Asked Questions */}
          <FAQ />

          {/* 9. Contact & Project Inquiry Studio */}
          <ContactForm
            initialService={contactInitialService}
            initialProjectTitle={contactInitialProjectTitle}
            initialBudget={contactInitialBudget}
            onInquirySubmitted={handleNewInquirySubmitted}
          />
        </main>

        {/* Footer */}
        <Footer
          onInquireClick={() => scrollToContact()}
        />

        {/* Global Interactive Search Command Palette */}
        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectProject={(proj) => {
            setSelectedCaseStudy(proj);
          }}
          onNavigateSection={navigateToSection}
        />

        {/* Case Study Deep-Dive Inspection Modal */}
        <CaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
          onInquireProject={handleInquireProject}
        />

        {/* Password or Gmail Verification Gate for Admin Portal */}
        <AdminAuthModal
          isOpen={adminAuthOpen}
          onClose={() => setAdminAuthOpen(false)}
          onAuthenticated={handleAdminAuthenticated}
        />

        {/* Verified Admin Console for Client Requests */}
        {adminOpen && adminSession && (
          <AdminConsole
            inquiries={inquiries}
            onUpdateInquiries={handleUpdateInquiries}
            onClose={() => setAdminOpen(false)}
            session={adminSession}
            onSignOut={handleAdminSignOut}
          />
        )}

        {/* Floating Glowing WhatsApp Action Icon on Bottom-Right */}
        <FloatingWhatsApp phoneNumber="2348136581961" />
      </div>
    </ThemeProvider>
  );
}
