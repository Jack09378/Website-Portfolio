import { PROCESS_STEPS } from '../../data/content';

export default function Process() {
  
  return (
    <>
      <section
          id="process"
          className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-14 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
                <span className="w-6 h-[1px] bg-indigo-400" />
                My Process
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                From Initial Idea to Production Launch
              </h2>
              <p className="text-slate-400">
                A clear, structured 6-step workflow that keeps every project transparent, on
                schedule, and aligned with your business goals.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="relative rounded-2xl bg-[#0D1117] border border-white/[0.08] p-7 hover:border-indigo-500/30 transition-all"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-bold tracking-widest uppercase text-indigo-400 bg-indigo-500/10 border border-indigo-400/20 px-3 py-1 rounded-full">
                      Step {item.step}
                    </span>
                    <span className="text-2xl font-bold text-white/10 font-mono">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2.5">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
    </>
  );
}
