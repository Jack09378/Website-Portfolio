import { Download } from 'lucide-react';
import { ABOUT_PILLARS } from '../data/siteData';

export default function About({ handleDownloadProfile, profileDownloaded }) {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-copper-400">
              <span className="w-6 h-[1px] bg-copper-400" />
              About Me
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Independent Developer. Agency-Grade Execution.
            </h2>
            <p className="text-stone-400 leading-relaxed">
              I am an independent freelance web developer who partners directly with businesses,
              startups, and entrepreneurs to turn ideas into polished, high-performing websites
              and web applications.
            </p>
            <p className="text-stone-400 leading-relaxed">
              Instead of passing your project through layers of middlemen, I work directly with
              you—understanding your business model, designing an intuitive interface, and
              engineering a scalable solution tailored to your exact requirements and budget.
            </p>

            <div className="pt-2">
              <button
                onClick={handleDownloadProfile}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-[#1b1713] hover:bg-white/[0.06] border border-white/12 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4 text-copper-400" />
                {profileDownloaded ? 'Profile Downloaded!' : 'Download Developer Profile'}
              </button>
            </div>
          </div>

          {/* Right 5 Core Pillars */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className={`rounded-2xl bg-[#1b1713] border border-white/[0.08] p-6 hover:border-copper-500/30 transition-all ${
                    idx === 4 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-copper-500/10 border border-copper-400/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-copper-400" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-stone-400 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
