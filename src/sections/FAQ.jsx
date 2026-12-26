import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';
import { useState } from 'react';

export default function FAQ() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <section
      id="faq"
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-copper-400">
            <span className="w-6 h-[1px] bg-copper-400" />
            FAQ
            <span className="w-6 h-[1px] bg-copper-400" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-stone-400">
            Clear answers to common questions about pricing, timelines, and how we work
            together.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl bg-[#1b1713] border transition-all ${
                  isOpen ? 'border-copper-500/35' : 'border-white/[0.08]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-semibold text-white">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-stone-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-copper-400' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-stone-400 leading-relaxed border-t border-white/[0.05] pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
