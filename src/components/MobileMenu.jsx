import { Download, X } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';

export default function MobileMenu({ mobileMenuOpen, setMobileMenuOpen, navigateToSection, handleDownloadProfile }) {
  if (!mobileMenuOpen) return null;
  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className="fixed top-0 right-0 bottom-0 w-72 max-w-[85vw] bg-[#1b1713] border-l border-white/10 p-6 flex flex-col justify-between gap-6 overflow-y-auto overscroll-contain shadow-2xl">
        <div>
          <div className="flex items-center justify-between mb-8">
            <span className="text-base font-bold text-white">
              DevStudio<span className="text-copper-400">.</span>
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
              className="p-2 rounded-full bg-white/5 text-stone-300 hover:text-white"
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
                className="px-4 py-3 rounded-xl text-base font-medium text-stone-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-6 border-t border-white/10">
          <button
            onClick={() => navigateToSection('#contact')}
            className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-copper-500 to-clay-500 shadow-lg shadow-copper-500/20"
          >
            Start a Project
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              handleDownloadProfile();
            }}
            className="w-full py-2.5 px-4 rounded-xl text-sm font-medium text-stone-300 bg-white/[0.04] border border-white/10 flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download Profile
          </button>
        </div>
      </div>
    </div>
  );
}
