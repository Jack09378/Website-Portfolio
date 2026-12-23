import { ArrowRight, CheckCircle2, Download, ShoppingBag, Sparkles, Zap } from 'lucide-react';

export default function Hero({ navigateToSection, handleDownloadProfile, profileDownloaded }) {
  
  return (
    <>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column: Copy & CTAs */}
            <div className="lg:col-span-6 space-y-7">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0D1117] border border-white/10 text-xs sm:text-sm font-medium text-slate-300 shadow-inner">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                Available for New Projects
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.1]">
                I Build Digital Experiences That Help{' '}
                <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  Businesses Grow.
                </span>
              </h1>

              {/* Supporting Text */}
              <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
                From business websites to complete web applications, I design and develop custom
                digital solutions tailored to your business needs.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  onClick={() => navigateToSection('#contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400 shadow-xl shadow-indigo-500/25 transition-all cursor-pointer"
                >
                  Start a Project
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigateToSection('#work')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold text-slate-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 transition-all cursor-pointer"
                >
                  Explore My Work
                </button>
              </div>

              {/* Subtle Download Profile Link */}
              <div className="pt-2 flex flex-wrap items-center gap-6 text-sm text-slate-400">
                <button
                  onClick={handleDownloadProfile}
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer group"
                >
                  {profileDownloaded ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">Profile Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4 text-indigo-400 group-hover:translate-y-0.5 transition-transform" />
                      <span className="underline underline-offset-4 decoration-white/20 group-hover:decoration-cyan-400/60">
                        Download Developer Profile (HTML)
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Arch-Inspired Interactive UI Showcase */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="relative rounded-t-[180px] rounded-b-3xl bg-gradient-to-b from-indigo-500/15 via-[#0D1117]/90 to-[#0D1117] border border-white/10 p-5 sm:p-7 shadow-2xl overflow-hidden">
                  <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />

                  {/* Top Deployment Pill */}
                  <div className="relative z-10 flex items-center justify-between mb-5 px-3.5 py-2 rounded-full bg-[#05070B]/80 border border-white/10 backdrop-blur-md">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span className="text-xs font-medium text-slate-200">
                        Deployed on Vercel
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                      <Zap className="w-3.5 h-3.5" />
                      100 Lighthouse
                    </div>
                  </div>

                  {/* Layered Card 1: SaaS Analytics Dashboard */}
                  <div className="relative z-10 rounded-2xl bg-[#090D14] border border-white/10 p-4 shadow-xl animate-float-slow">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">
                          Client Conversion Overview
                        </p>
                        <p className="text-lg font-bold text-white mt-0.5">
                          Custom Web Solutions
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-400/25">
                        Next.js + TS
                      </span>
                    </div>
                    {/* Mini Bar Chart */}
                    <div className="grid grid-cols-7 gap-2 items-end h-24 pt-2">
                      {[42, 58, 50, 74, 65, 88, 96].map((val, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col items-center gap-1.5 h-full justify-end"
                        >
                          <div
                            style={{ height: `${val}%` }}
                            className={`w-full rounded-t-md transition-all ${
                              idx === 6
                                ? 'bg-gradient-to-t from-indigo-500 to-cyan-400 shadow-lg shadow-cyan-500/20'
                                : 'bg-white/10 hover:bg-indigo-500/40'
                            }`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Layered Bottom Row: E-commerce Card + Clean Code Widget */}
                  <div className="relative z-10 grid sm:grid-cols-2 gap-4 mt-4">
                    {/* Mini E-Commerce Product Card */}
                    <div className="rounded-2xl bg-[#090D14] border border-white/10 p-3.5 shadow-lg animate-float-delayed">
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-300 bg-violet-500/15 px-2 py-0.5 rounded-full">
                          E-Commerce UI
                        </span>
                        <ShoppingBag className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                      <div className="h-14 rounded-xl bg-gradient-to-tr from-violet-500/25 via-indigo-500/15 to-cyan-500/10 border border-white/5 mb-2.5 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-violet-300" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-semibold text-white">Secure Checkout</p>
                          <p className="text-[11px] text-slate-400">Stripe & Razorpay</p>
                        </div>
                        <span className="px-2.5 py-1 rounded-lg bg-white text-[#05070B] text-[11px] font-bold">
                          Live
                        </span>
                      </div>
                    </div>

                    {/* Mini Code / API Status Card */}
                    <div className="rounded-2xl bg-[#090D14] border border-white/10 p-3.5 shadow-lg flex flex-col justify-between">
                      <div className="flex items-center gap-1.5 mb-2">
                        <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                        <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                        <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                        <span className="text-[10px] text-slate-500 ml-1 font-mono">
                          api/project.ts
                        </span>
                      </div>
                      <div className="font-mono text-[11px] leading-relaxed text-slate-300 space-y-1">
                        <p>
                          <span className="text-violet-400">const</span>{' '}
                          <span className="text-cyan-300">stack</span> = [
                        </p>
                        <p className="pl-3 text-emerald-300">&apos;Next.js&apos;, &apos;PostgreSQL&apos;,</p>
                        <p className="pl-3 text-emerald-300">&apos;Tailwind&apos;, &apos;Auth.js&apos;</p>
                        <p>];</p>
                      </div>
                      <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                        <span>Type-Safe</span>
                        <span className="text-cyan-400 font-medium">Production Ready</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
