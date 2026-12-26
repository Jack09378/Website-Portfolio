import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Clock } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/siteData';
import ProjectInquiryForm from '../components/ProjectInquiryForm';

export default function Contact({ inquiry, whatsappUrl, handleCopyEmail, emailCopied }) {
  return (
    <section
      id="contact"
      className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="min-w-0 lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-copper-400">
                <span className="w-6 h-[1px] bg-copper-400" />
                Start a Project
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Let’s Build Something Remarkable Together
              </h2>
              <p className="text-stone-400 leading-relaxed">
                Tell me about your business, goals, and timeline. I’ll review your requirements
                and get back to you with a clear plan and next steps.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              {/* Email Card */}
              <div className="rounded-2xl bg-[#1b1713] border border-white/[0.08] p-3.5 sm:p-5 flex items-center justify-between gap-2 sm:gap-4">
                <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-copper-500/10 border border-copper-400/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-copper-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-stone-400">Email Directly</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-sm sm:text-base font-semibold text-white hover:text-copper-300 transition-colors break-all block"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-3 py-2 rounded-lg text-xs font-medium bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-stone-200 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* WhatsApp Card */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl bg-[#1b1713] border border-white/[0.08] hover:border-emerald-500/35 p-3.5 sm:p-5 flex items-center justify-between gap-2 sm:gap-4 transition-all group"
              >
                <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-stone-400">Quick Chat on WhatsApp</p>
                    <p className="text-sm sm:text-base font-semibold text-white group-hover:text-emerald-300 transition-colors">
                      Start a WhatsApp Conversation
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-stone-400 group-hover:text-emerald-400 transition-colors shrink-0" />
              </a>
            </div>

            {/* Response Time Note */}
            <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5 flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-sand-400 shrink-0 mt-0.5" />
              <div className="text-sm text-stone-400">
                <p className="font-medium text-stone-200 mb-0.5">Fast Response Guarantee</p>
                <p>
                  I typically respond to all new project inquiries within 24 hours on business
                  days.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Project Inquiry Form */}
          <ProjectInquiryForm {...inquiry} />
        </div>
      </div>
    </section>
  );
}
