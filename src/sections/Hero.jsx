import { ArrowRight, CheckCircle2, Download, ShoppingBag, Sparkles } from 'lucide-react';
import CinematicVisual from '../components/CinematicVisual';

export default function Hero({ navigateToSection, handleDownloadProfile, profileDownloaded, motionEnabled }) {
  return (
    <section className="hero-section pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-40 lg:pb-28 px-4 sm:px-6 lg:px-8">
      <div className="hero-grid max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-10 items-center">
        {/* Left Column: Copy & CTAs */}
        <div className="hero-copy min-w-0 lg:col-span-6 space-y-5 sm:space-y-7">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#1b1713] border border-white/10 text-xs sm:text-sm font-medium text-stone-300 shadow-inner">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            Available for New Projects
          </div>

          {/* Headline */}
          <h1 className="hero-title text-4xl sm:text-5xl lg:text-[62px] font-semibold tracking-tight text-white leading-[1.06]">
            I Build Digital Experiences That Help{' '}
            <span className="hero-accent text-sand-300">
              Businesses Grow.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg text-stone-400 leading-relaxed max-w-xl">
            From business websites to complete web applications, I design and develop custom
            digital solutions tailored to your business needs.
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions flex flex-wrap items-center gap-3.5 pt-1">
            <button
              onClick={() => navigateToSection('#contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-copper-500 to-clay-500 hover:from-copper-600 hover:to-clay-600 shadow-xl shadow-copper-500/25 transition-all cursor-pointer"
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateToSection('#work')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm sm:text-base font-semibold text-stone-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/12 transition-all cursor-pointer"
            >
              Explore My Work
            </button>
          </div>

          {/* Subtle Download Profile Link */}
          <div className="hero-download pt-2 flex flex-wrap items-center gap-6 text-sm text-stone-400">
            <button
              onClick={handleDownloadProfile}
              className="inline-flex items-center gap-2 text-stone-300 hover:text-sand-300 transition-colors cursor-pointer group"
            >
              {profileDownloaded ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Profile Downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 text-copper-400 group-hover:translate-y-0.5 transition-transform" />
                  <span className="underline underline-offset-4 decoration-white/20 group-hover:decoration-sand-400/60">
                    Download Developer Profile (HTML/PDF)
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Arch-Inspired Interactive UI Showcase */}
        <div className="hero-visual min-w-0 lg:col-span-6 relative">
          <CinematicVisual enabled={motionEnabled}>
            <div className="showcase-card relative rounded-3xl bg-gradient-to-b from-copper-500/15 via-[#1b1713]/90 to-[#1b1713] border border-white/10 p-3.5 sm:p-7 shadow-2xl overflow-hidden">
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-copper-500/20 blur-3xl pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between gap-2 mb-3 sm:mb-4 text-xs font-medium text-stone-400">
                <span>Interactive project preview</span>
                <span className="text-sand-300">DevStudio</span>
              </div>

              {/* Layered Card 1: SaaS Analytics Dashboard */}
              <div className="hero-chart relative z-10 rounded-2xl bg-[#14110e] border border-white/10 p-3 sm:p-4 shadow-xl animate-float-slow">
                <div className="hero-chart-header flex items-center justify-between gap-2 mb-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-stone-400">
                      Client Conversion Overview
                    </p>
                    <p className="text-sm sm:text-lg font-bold text-white mt-0.5">
                      Custom Web Solutions
                    </p>
                  </div>
                  <span className="shrink-0 px-2 py-1 rounded-full text-[10px] sm:text-[11px] font-medium bg-copper-500/15 text-copper-300 border border-copper-400/25">
                    Next.js + TS
                  </span>
                </div>
                {/* Mini Bar Chart */}
                <div className="grid grid-cols-7 gap-1.5 sm:gap-2 items-end h-14 sm:h-24 pt-2">
                  {[42, 58, 50, 74, 65, 88, 96].map((val, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center gap-1.5 h-full justify-end"
                    >
                      <div
                        style={{ height: `${val}%` }}
                        className={`w-full rounded-t-md transition-all ${
                          idx === 6
                            ? 'bg-gradient-to-t from-copper-500 to-sand-400 shadow-lg shadow-sand-500/20'
                            : 'bg-white/10 hover:bg-copper-500/40'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Layered Bottom Row: E-commerce Card + Clean Code Widget */}
              <div className="hero-secondary relative z-10 hidden sm:grid sm:grid-cols-2 gap-4 mt-4">
                {/* Mini E-Commerce Product Card */}
                <div className="rounded-2xl bg-[#14110e] border border-white/10 p-3.5 shadow-lg animate-float-delayed">
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-clay-300 bg-clay-500/15 px-2 py-0.5 rounded-full">
                      E-Commerce UI
                    </span>
                    <ShoppingBag className="w-3.5 h-3.5 text-stone-400" />
                  </div>
                  <div className="h-14 rounded-xl bg-gradient-to-tr from-clay-500/25 via-copper-500/15 to-sand-500/10 border border-white/5 mb-2.5 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-clay-300" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">Secure Checkout</p>
                      <p className="text-[11px] text-stone-400">Stripe & Razorpay</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-white text-[#100d0b] text-[11px] font-bold">
                      Demo
                    </span>
                  </div>
                </div>

                {/* Mini Code / API Status Card */}
                <div className="rounded-2xl bg-[#14110e] border border-white/10 p-3.5 shadow-lg flex flex-col justify-between">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                    <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                    <span className="text-[10px] text-stone-500 ml-1 font-mono">
                      api/project.ts
                    </span>
                  </div>
                  <div className="font-mono text-[11px] leading-relaxed text-stone-300 space-y-1">
                    <p>
                      <span className="text-clay-400">const</span>{' '}
                      <span className="text-sand-300">stack</span> = [
                    </p>
                    <p className="pl-3 text-emerald-300">&apos;Next.js&apos;, &apos;PostgreSQL&apos;,</p>
                    <p className="pl-3 text-emerald-300">&apos;Tailwind&apos;, &apos;Auth.js&apos;</p>
                    <p>];</p>
                  </div>
                  <div className="mt-2 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-stone-400">
                    <span>TypeScript</span>
                    <span className="text-sand-400 font-medium">Example stack</span>
                  </div>
                </div>
              </div>
            </div>
          </CinematicVisual>
        </div>
      </div>
    </section>
  );
}
