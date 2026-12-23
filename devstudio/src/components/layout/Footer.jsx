import { Code2, Mail, MessageSquare } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin, FaXTwitter as Twitter } from 'react-icons/fa6';
import { NAV_LINKS, SERVICES, CONTACT_EMAIL, whatsappUrl } from '../../data/content';

export default function Footer({ navigateToSection }) {
  
  return (
    <>
      <footer className="relative z-10 border-t border-white/[0.08] bg-[#04060A] pt-16 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/[0.08]">
            {/* Brand */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 p-[1px]">
                  <div className="w-full h-full rounded-[7px] bg-[#0B0F17] flex items-center justify-center">
                    <Code2 className="w-4 h-4 text-indigo-400" />
                  </div>
                </div>
                <span className="text-base font-bold text-white">
                  DevStudio<span className="text-indigo-400">.</span>
                </span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Independent Freelance Web Developer crafting custom websites, e-commerce stores,
                and full-stack web applications for growing businesses.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X / Twitter"
                  className="p-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToSection(link.href);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Services
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                {SERVICES.slice(0, 5).map((s) => (
                  <li key={s.title}>
                    <a
                      href="#services"
                      onClick={(e) => {
                        e.preventDefault();
                        navigateToSection('#services');
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-white mb-4">
                Contact
              </h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 text-indigo-400" />
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                    WhatsApp Direct Chat
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} DevStudio. All rights reserved.</p>
            <p>Built with React, JavaScript & Tailwind CSS.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
