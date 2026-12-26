import { Code2, Menu } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';

export default function Header({ scrolled, navigateToSection, setMobileMenuOpen, motionEnabled, onToggleMotion }) {
  return (
    <header
      className={`site-header fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 header-scrolled' : 'py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: document.documentElement.dataset.motion === 'off' ? 'auto' : 'smooth' });
          }}
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-copper-500 to-sand-500 p-[1px] shadow-lg shadow-copper-500/20">
            <div className="w-full h-full rounded-[11px] bg-[#191410] flex items-center justify-center">
              <Code2 className="w-4 h-4 text-copper-400 group-hover:text-sand-300 transition-colors" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-white leading-none">
              DevStudio<span className="text-copper-400">.</span>
            </span>
            <span className="text-[10px] text-stone-400 tracking-wider uppercase mt-0.5">
              Web Development
            </span>
          </div>
        </a>

        {/* Desktop Floating Pill Nav */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden lg:flex items-center gap-1 p-1.5 rounded-full border transition-all duration-300 ${
            scrolled
              ? 'bg-[#1b1713]/90 border-white/12 shadow-2xl shadow-black/50 backdrop-blur-xl'
              : 'bg-[#1b1713]/70 border-white/8 backdrop-blur-md'
          }`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                navigateToSection(link.href);
              }}
              className="px-4 py-2 rounded-full text-sm font-medium text-stone-300 hover:text-white hover:bg-white/[0.06] transition-all"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => navigateToSection('#contact')}
            className="ml-1.5 px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-copper-500 to-clay-500 hover:from-copper-600 hover:to-clay-600 shadow-lg shadow-copper-500/25 transition-all cursor-pointer"
          >
            Start a Project
          </button>
        </nav>

        {/* Compact mobile controls */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          <button type="button" className="mobile-motion-control" aria-pressed={motionEnabled} onClick={onToggleMotion}>
            Motion {motionEnabled ? 'on' : 'off'}
          </button>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
          className="p-2.5 rounded-full bg-[#1b1713]/90 border border-white/10 text-stone-200 hover:text-white hover:border-white/20 transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        </div>
      </div>
    </header>
  );
}
