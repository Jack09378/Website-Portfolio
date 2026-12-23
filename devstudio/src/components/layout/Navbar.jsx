import { Code2, Download, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../../data/content';

export default function Navbar({ mobileMenuOpen, setMobileMenuOpen, scrolled, navigateToSection, handleDownloadProfile }) {
  
  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 p-[1px] shadow-lg shadow-indigo-500/20">
              <div className="w-full h-full rounded-[11px] bg-[#0B0F17] flex items-center justify-center">
                <Code2 className="w-4 h-4 text-indigo-400 group-hover:text-cyan-300 transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-white leading-none">
                DevStudio<span className="text-indigo-400">.</span>
              </span>
              <span className="text-[10px] text-slate-400 tracking-wider uppercase mt-0.5">
                Web Development
              </span>
            </div>
          </a>

          {/* Desktop Floating Pill Nav */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden md:flex items-center gap-1 p-1.5 rounded-full border transition-all duration-300 ${
              scrolled
                ? 'bg-[#0D1117]/90 border-white/12 shadow-2xl shadow-black/50 backdrop-blur-xl'
                : 'bg-[#0D1117]/70 border-white/8 backdrop-blur-md'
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
                className="px-4 py-2 rounded-full text-sm font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-all"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => navigateToSection('#contact')}
              className="ml-1.5 px-5 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400 shadow-lg shadow-indigo-500/25 transition-all cursor-pointer"
            >
              Start a Project
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="md:hidden p-2.5 rounded-full bg-[#0D1117]/90 border border-white/10 text-slate-200 hover:text-white hover:border-white/20 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-[#0D1117] border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-base font-bold text-white">
                  DevStudio<span className="text-indigo-400">.</span>
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-full bg-white/5 text-slate-300 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col space-y-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToSection(link.href);
                    }}
                    className="px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-6 border-t border-white/10">
              <button
                onClick={() => navigateToSection('#contact')}
                className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/20"
              >
                Start a Project
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleDownloadProfile();
                }}
                className="w-full py-2.5 px-4 rounded-xl text-sm font-medium text-slate-300 bg-white/[0.04] border border-white/10 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
