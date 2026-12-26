import { ShieldCheck } from 'lucide-react';
import { WHY_WORK_WITH_ME } from '../data/siteData';

export default function WhyWorkWithMe() {
  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-copper-400">
            <span className="w-6 h-[1px] bg-copper-400" />
            Why Work With Me
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Built Around Your Business, Not Agency Overhead
          </h2>
          <p className="text-stone-400">
            Working directly with an independent developer gives you faster communication,
            tailored engineering, and genuine accountability.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_WORK_WITH_ME.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl bg-[#1b1713] border border-white/[0.08] p-6 hover:border-copper-500/30 transition-all"
            >
              <div className="w-8 h-8 rounded-lg bg-copper-500/10 border border-copper-400/20 flex items-center justify-center mb-4">
                <ShieldCheck className="w-4 h-4 text-copper-400" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-stone-400 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
