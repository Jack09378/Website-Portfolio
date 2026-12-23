import { TECH_CATEGORIES } from '../../data/content';

export default function TechStack() {
  
  return (
    <>
      <section
          id="tech"
          className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-14 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
                <span className="w-6 h-[1px] bg-indigo-400" />
                Technologies & Tools
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Modern Stack for Speed, Security & Scale
              </h2>
              <p className="text-slate-400">
                I use battle-tested, production-grade technologies to ensure your website is fast,
                maintainable, and ready for future growth.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {TECH_CATEGORIES.map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.category}
                    className="rounded-2xl bg-[#0D1117] border border-white/[0.08] p-6 hover:border-white/20 transition-all"
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                        <Icon className={`w-5 h-5 ${group.color}`} />
                      </div>
                      <h3 className="text-base font-bold text-white">{group.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.04] text-slate-200 border border-white/[0.08]"
                        >
                          {tech}
                        </span>
                      ))}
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
