import { Check } from 'lucide-react';
import { SERVICES } from '../../data/content';

export default function Services() {
  
  return (
    <>
      <section
          id="services"
          className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-14 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
                <span className="w-6 h-[1px] bg-indigo-400" />
                Services
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Complete Web Solutions Built for Growth
              </h2>
              <p className="text-slate-400">
                Whether you need a crisp corporate website, a custom online store, or a full-stack
                web application, every solution is engineered for reliability and results.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="group relative rounded-2xl bg-[#0D1117] border border-white/[0.08] hover:border-white/20 p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
                    />
                    <div className="relative z-10">
                      <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-6">
                        <Icon className={`w-6 h-6 ${service.iconColor}`} />
                      </div>
                      <h3 className="text-lg font-bold text-white mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed mb-6">
                        {service.description}
                      </p>
                      <ul className="space-y-2.5">
                        {service.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-sm text-slate-300"
                          >
                            <Check className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
    </>
  );
}
