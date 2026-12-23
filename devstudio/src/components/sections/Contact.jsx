import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, MessageSquare, Send, Clock, Loader2, AlertCircle } from 'lucide-react';
import { WEBSITE_TYPES, REQUIRED_FEATURES, BUDGET_OPTIONS, CONTACT_EMAIL, whatsappUrl } from '../../data/content';
import { useTemporaryState } from '../../hooks/useTemporaryState';

export default function Contact({ formData, setFormData, formErrors, isSubmitting, submitStatus, setSubmitStatus,
  submitErrorMsg, submittedSummary, setSubmittedSummary, toggleFeature, handleFormSubmit }) {
  const [emailCopied, flashEmailCopied] = useTemporaryState(2500);
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      flashEmailCopied();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      flashEmailCopied();
    }
  };
  return (
    <>
      <section
          id="contact"
          className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06]"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Direct Contact Info */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-indigo-400">
                    <span className="w-6 h-[1px] bg-indigo-400" />
                    Start a Project
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    Let’s Build Something Remarkable Together
                  </h2>
                  <p className="text-slate-400 leading-relaxed">
                    Tell me about your business, goals, and timeline. I’ll review your requirements
                    and get back to you with a clear plan and next steps.
                  </p>
                </div>

                {/* Direct Contact Cards */}
                <div className="space-y-4">
                  {/* Email Card */}
                  <div className="rounded-2xl bg-[#0D1117] border border-white/[0.08] p-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-400/20 flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">Email Directly</p>
                        <a
                          href={`mailto:${CONTACT_EMAIL}`}
                          className="text-sm sm:text-base font-semibold text-white hover:text-indigo-300 transition-colors truncate block"
                        >
                          {CONTACT_EMAIL}
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="px-3 py-2 rounded-lg text-xs font-medium bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-200 flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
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
                    className="rounded-2xl bg-[#0D1117] border border-white/[0.08] hover:border-emerald-500/35 p-5 flex items-center justify-between gap-4 transition-all group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-400/20 flex items-center justify-center shrink-0">
                        <MessageSquare className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400">Quick Chat on WhatsApp</p>
                        <p className="text-sm sm:text-base font-semibold text-white group-hover:text-emerald-300 transition-colors">
                          Start a WhatsApp Conversation
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-400 transition-colors shrink-0" />
                  </a>
                </div>

                {/* Response Time Note */}
                <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] p-5 flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-400">
                    <p className="font-medium text-slate-200 mb-0.5">Fast Response Guarantee</p>
                    <p>
                      I typically respond to all new project inquiries within 24 hours on business
                      days.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Project Inquiry Form */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-[#0D1117] border border-white/[0.08] p-6 sm:p-8 shadow-2xl">
                  {submitStatus === 'success' && submittedSummary ? (
                    <div className="py-8 text-center space-y-6">
                      <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-white">
                          Project Inquiry Received!
                        </h3>
                        <p className="text-sm text-slate-400 max-w-md mx-auto">
                          Thank you,{' '}
                          <span className="text-white font-medium">
                            {submittedSummary.fullName}
                          </span>
                          . Your inquiry has been securely saved and I will follow up at{' '}
                          <span className="text-indigo-300">{submittedSummary.email}</span> shortly.
                        </p>
                      </div>

                      <div className="text-left rounded-2xl bg-[#05070B] border border-white/10 p-5 max-w-md mx-auto space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Website Type:</span>
                          <span className="text-white font-medium">
                            {submittedSummary.websiteType}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Estimated Budget:</span>
                          <span className="text-white font-medium">
                            {submittedSummary.estimatedBudget}
                          </span>
                        </div>
                        {submittedSummary.requiredFeatures.length > 0 && (
                          <div className="pt-2 border-t border-white/10">
                            <span className="text-slate-400 block mb-1.5">
                              Selected Features:
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {submittedSummary.requiredFeatures.map((f) => (
                                <span
                                  key={f}
                                  className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300 text-xs"
                                >
                                  {f}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSubmitStatus(null);
                          setSubmittedSummary(null);
                        }}
                        className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
                      {submitStatus === 'error' && (
                        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-start gap-3 text-sm text-rose-200">
                          <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                          <span>{submitErrorMsg}</span>
                        </div>
                      )}

                      {/* Name & Email */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                            Full Name <span className="text-indigo-400">*</span>
                          </label>
                          <input
                            type="text"
                            id="fullName"
 value={formData.fullName}
                            onChange={(e) =>
                              setFormData((previous) => ({
                                ...previous,
                                fullName: e.target.value,
                              }))
                            }
                            placeholder="Alex Morgan"
                            className={`w-full px-4 py-3 rounded-xl bg-[#05070B] border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                              formErrors.fullName ? 'border-rose-500/60' : 'border-white/10'
                            }`}
                          />
                          {formErrors.fullName && (
                            <p className="mt-1.5 text-xs text-rose-400">{formErrors.fullName}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                            Email Address <span className="text-indigo-400">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
 value={formData.email}
                            onChange={(e) =>
                              setFormData((previous) => ({
                                ...previous,
                                email: e.target.value,
                              }))
                            }
                            placeholder="alex@company.com"
                            className={`w-full px-4 py-3 rounded-xl bg-[#05070B] border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                              formErrors.email ? 'border-rose-500/60' : 'border-white/10'
                            }`}
                          />
                          {formErrors.email && (
                            <p className="mt-1.5 text-xs text-rose-400">{formErrors.email}</p>
                          )}
                        </div>
                      </div>

                      {/* Business Name & Estimated Budget */}
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="businessName" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                            Business Name <span className="text-slate-500">(Optional)</span>
                          </label>
                          <input
                            type="text"
                            id="businessName"
 value={formData.businessName}
                            onChange={(e) =>
                              setFormData((previous) => ({
                                ...previous,
                                businessName: e.target.value,
                              }))
                            }
                            placeholder="Acme Studio LLC"
                            className="w-full px-4 py-3 rounded-xl bg-[#05070B] border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                          />
                        </div>

                        <div>
                          <label htmlFor="estimatedBudget" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                            Estimated Budget
                          </label>
                          <select
                            id="estimatedBudget"
 value={formData.estimatedBudget}
                            onChange={(e) =>
                              setFormData((previous) => ({
                                ...previous,
                                estimatedBudget: e.target.value,
                              }))
                            }
                            className="w-full px-4 py-3 rounded-xl bg-[#05070B] border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
                          >
                            {BUDGET_OPTIONS.map((opt) => (
                              <option key={opt} value={opt} className="bg-[#0D1117]">
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Website Type Pills */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5">
                          Website Type
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {WEBSITE_TYPES.map((type) => {
                            const selected = formData.websiteType === type;
                            return (
                              <button
                                key={type}
                                type="button"
                                onClick={() =>
                                  setFormData((previous) => ({
                                    ...previous,
                                    websiteType: type,
                                  }))
                                }
                                className={`px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                                  selected
                                    ? 'bg-indigo-500 text-white border-indigo-400 shadow-md shadow-indigo-500/20'
                                    : 'bg-[#05070B] text-slate-300 border-white/10 hover:border-white/25'
                                }`}
                              >
                                {type}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Required Features Multi-select */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2.5">
                          Required Features{' '}
                          <span className="text-slate-500">(Select all that apply)</span>
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {REQUIRED_FEATURES.map((feat) => {
                            const selected = formData.requiredFeatures.includes(feat);
                            return (
                              <button
                                key={feat}
                                type="button"
                                onClick={() => toggleFeature(feat)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                                  selected
                                    ? 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40'
                                    : 'bg-[#05070B] text-slate-400 border-white/10 hover:text-slate-200 hover:border-white/20'
                                }`}
                              >
                                {selected && <Check className="w-3.5 h-3.5" />}
                                {feat}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Project Description */}
                      <div>
                        <label htmlFor="projectDescription" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                          Project Description <span className="text-indigo-400">*</span>
                        </label>
                        <textarea
                          rows={4}
                          id="projectDescription"
 value={formData.projectDescription}
                          onChange={(e) =>
                            setFormData((previous) => ({
                              ...previous,
                              projectDescription: e.target.value,
                            }))
                          }
                          placeholder="Share your goals, key pages or features you have in mind, and your target timeline..."
                          className={`w-full px-4 py-3 rounded-xl bg-[#05070B] border text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none ${
                            formErrors.projectDescription
                              ? 'border-rose-500/60'
                              : 'border-white/10'
                          }`}
                        />
                        {formErrors.projectDescription && (
                          <p className="mt-1.5 text-xs text-rose-400">
                            {formErrors.projectDescription}
                          </p>
                        )}
                      </div>

                      {/* Submit Button */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 px-6 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-400 hover:to-violet-400 disabled:opacity-60 shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Sending Inquiry...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            Send Project Inquiry
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
