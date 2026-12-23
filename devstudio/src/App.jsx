import { useState, useEffect } from 'react';
import { useBodyScrollLock } from './hooks/useBodyScrollLock';
import { useTemporaryState } from './hooks/useTemporaryState';
import { useFirebaseAuth } from './hooks/useFirebaseAuth';
import { useInquiryForm } from './hooks/useInquiryForm';
import { scrollToSection } from './utils/inquiry';
import { downloadProfile } from './utils/profile';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Work from './components/sections/Work';
import Process from './components/sections/Process';
import TechStack from './components/sections/TechStack';
import WhyMe from './components/sections/WhyMe';
import Contact from './components/sections/Contact';
import Faq from './components/sections/Faq';
import ProjectModal from './components/ui/ProjectModal';

export default function App() {
  const user = useFirebaseAuth();
  const form = useInquiryForm(user);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [profileDownloaded, flashProfileDownloaded] = useTemporaryState(3000);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onResize = () => window.innerWidth >= 768 && setMobileMenuOpen(false);
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setMobileMenuOpen(false);
      setSelectedProject(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  useBodyScrollLock(Boolean(selectedProject || mobileMenuOpen));

  const navigateToSection = (id) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };
  const handleDownloadProfile = () => {
    downloadProfile();
    flashProfileDownloaded();
  };
  const shared = { navigateToSection, handleDownloadProfile, profileDownloaded };

  return (
    <div className="min-h-screen bg-[#05070B] text-slate-200 font-sans antialiased selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden">
      {/* Custom subtle animations */}
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        @keyframes floatDelayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(7px); }
        }
        .animate-float-slow { animation: floatSlow 6s ease-in-out infinite; }
        .animate-float-delayed { animation: floatDelayed 7s ease-in-out infinite; }
      `}</style>

      {/* Ambient Background Radial Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[520px] h-[520px] rounded-full bg-indigo-600/10 blur-[130px]" />
        <div className="absolute top-1/3 -right-32 w-[460px] h-[460px] rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute bottom-0 left-1/3 w-[500px] h-[500px] rounded-full bg-violet-600/8 blur-[140px]" />
      </div>
      <Navbar {...shared} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} scrolled={scrolled} />
      <main id="top" className="relative z-10">
        <Hero {...shared} />
        <About {...shared} />
        <Services />
        <Work setSelectedProject={setSelectedProject} />
        <Process />
        <TechStack />
        <WhyMe />
        <Contact {...form} />
        <Faq />
      </main>
      <Footer navigateToSection={navigateToSection} />
      {selectedProject && (
        <ProjectModal selectedProject={selectedProject} setSelectedProject={setSelectedProject}
          setFormData={form.setFormData} navigateToSection={navigateToSection} />
      )}
    </div>
  );
}
