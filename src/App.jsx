import { useEffect, useState } from 'react';
import { useBodyScrollLock, useTemporaryState } from './hooks';
import { useInquiryForm } from './hooks/useInquiryForm';
import { scrollToSection } from './lib/inquiry';
import { downloadProfile } from './lib/profile';
import { CONTACT_EMAIL, WHATSAPP_NUMBER } from './data/siteData';
import AmbientBackground from './components/AmbientBackground';
import Header from './components/Header';
import MobileMenu from './components/MobileMenu';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import Work from './sections/Work';
import Process from './sections/Process';
import Technologies from './sections/Technologies';
import WhyWorkWithMe from './sections/WhyWorkWithMe';
import Contact from './sections/Contact';
import FAQ from './sections/FAQ';

export default function App() {
  const inquiry = useInquiryForm();
  const [motionEnabled, setMotionEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = (event) => setMotionEnabled(!event.matches);
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.motion = motionEnabled ? 'on' : 'off';
    if (!motionEnabled) return;
    const elements = document.querySelectorAll('main section:not(.hero-section) h2, main article');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('cinematic-reveal');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [motionEnabled]);

  // Navigation & UI state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const [emailCopied, flashEmailCopied] = useTemporaryState(2500);
  const [profileDownloaded, flashProfileDownloaded] = useTemporaryState(3000);

  // Track scroll for navbar elevation
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useBodyScrollLock(Boolean(selectedProject || mobileMenuOpen));

  // Smooth scroll helper
  const navigateToSection = (id) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  // Copy email helper
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      flashEmailCopied();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      flashEmailCopied();
    }
  };


  const handleDownloadProfile = () => {
    downloadProfile();
    flashProfileDownloaded();
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hi! I visited your portfolio and would like to discuss a website project.'
  )}`;

  return (
    <div className="min-h-screen bg-[#100d0b] text-stone-200 font-sans antialiased selection:bg-copper-500/30 selection:text-copper-200 overflow-x-hidden">
      <AmbientBackground />
      <button type="button" className="motion-control hidden lg:inline-flex" aria-pressed={motionEnabled} onClick={() => setMotionEnabled(value => !value)}>Motion {motionEnabled ? 'on' : 'off'}</button>
      <Header
        scrolled={scrolled}
        navigateToSection={navigateToSection}
        setMobileMenuOpen={setMobileMenuOpen}
        motionEnabled={motionEnabled}
        onToggleMotion={() => setMotionEnabled(value => !value)}
      />
      <MobileMenu
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        navigateToSection={navigateToSection}
        handleDownloadProfile={handleDownloadProfile}
      />
      <main id="top" className="relative z-10">
        <Hero
          navigateToSection={navigateToSection}
          handleDownloadProfile={handleDownloadProfile}
          profileDownloaded={profileDownloaded}
          motionEnabled={motionEnabled}
        />
        <About
          handleDownloadProfile={handleDownloadProfile}
          profileDownloaded={profileDownloaded}
        />
        <Services />
        <Work setSelectedProject={setSelectedProject} />
        <Process />
        <Technologies />
        <WhyWorkWithMe />
        <Contact
          inquiry={inquiry}
          whatsappUrl={whatsappUrl}
          handleCopyEmail={handleCopyEmail}
          emailCopied={emailCopied}
        />
        <FAQ />
      </main>
      <Footer navigateToSection={navigateToSection} whatsappUrl={whatsappUrl} />
      <ProjectModal
        selectedProject={selectedProject}
        setSelectedProject={setSelectedProject}
        setFormData={inquiry.setFormData}
        navigateToSection={navigateToSection}
      />
    </div>
  );
}
