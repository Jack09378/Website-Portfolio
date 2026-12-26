import { Check, CheckCircle2, Send, Loader2, AlertCircle } from 'lucide-react';
import { WEBSITE_TYPES, REQUIRED_FEATURES, BUDGET_OPTIONS } from '../data/siteData';

export default function ProjectInquiryForm({ formData, setFormData, formErrors, isSubmitting, submitStatus, setSubmitStatus, submitErrorMsg, submittedSummary, setSubmittedSummary, handleFormSubmit, toggleFeature }) {
  return (
    <div className="inquiry-panel min-w-0 lg:col-span-7">
      <div className="rounded-3xl bg-[#1b1713] border border-white/[0.08] p-4 sm:p-8 shadow-2xl">
        {submitStatus === 'success' && submittedSummary ? (
          <div className="py-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-emerald-400" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-white">
                Project Inquiry Received!
              </h3>
              <p className="text-sm text-stone-400 max-w-md mx-auto">
                Thank you,{' '}
                <span className="text-white font-medium">
                  {submittedSummary.fullName}
                </span>
                . Your inquiry has been securely saved and I will follow up at{' '}
                <span className="text-copper-300">{submittedSummary.email}</span> shortly.
              </p>
            </div>

            <div className="text-left rounded-2xl bg-[#100d0b] border border-white/10 p-5 max-w-md mx-auto space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-stone-400">Website Type:</span>
                <span className="text-white font-medium">
                  {submittedSummary.websiteType}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Estimated Budget:</span>
                <span className="text-white font-medium">
                  {submittedSummary.estimatedBudget}
                </span>
              </div>
              {submittedSummary.requiredFeatures.length > 0 && (
                <div className="pt-2 border-t border-white/10">
                  <span className="text-stone-400 block mb-1.5">
                    Selected Features:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {submittedSummary.requiredFeatures.map((f) => (
                      <span
                        key={f}
                        className="px-2 py-0.5 rounded bg-copper-500/15 text-copper-300 text-xs"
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                  Full Name <span className="text-copper-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((previous) => ({
                      ...previous,
                      fullName: e.target.value,
                    }))
                  }
                  placeholder="Alex Morgan"
                  className={`w-full min-w-0 max-w-full px-3 sm:px-4 py-3 rounded-xl bg-[#100d0b] border text-sm text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-copper-500/50 transition-all ${
                    formErrors.fullName ? 'border-rose-500/60' : 'border-white/10'
                  }`}
                />
                {formErrors.fullName && (
                  <p className="mt-1.5 text-xs text-rose-400">{formErrors.fullName}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                  Email Address <span className="text-copper-400">*</span>
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((previous) => ({
                      ...previous,
                      email: e.target.value,
                    }))
                  }
                  placeholder="alex@company.com"
                  className={`w-full min-w-0 max-w-full px-3 sm:px-4 py-3 rounded-xl bg-[#100d0b] border text-sm text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-copper-500/50 transition-all ${
                    formErrors.email ? 'border-rose-500/60' : 'border-white/10'
                  }`}
                />
                {formErrors.email && (
                  <p className="mt-1.5 text-xs text-rose-400">{formErrors.email}</p>
                )}
              </div>
            </div>

            {/* Business Name & Estimated Budget */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                  Business Name <span className="text-stone-500">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={formData.businessName}
                  onChange={(e) =>
                    setFormData((previous) => ({
                      ...previous,
                      businessName: e.target.value,
                    }))
                  }
                  placeholder="Acme Studio LLC"
                  className="w-full min-w-0 max-w-full px-3 sm:px-4 py-3 rounded-xl bg-[#100d0b] border border-white/10 text-sm text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-copper-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                  Estimated Budget
                </label>
                <select
                  value={formData.estimatedBudget}
                  onChange={(e) =>
                    setFormData((previous) => ({
                      ...previous,
                      estimatedBudget: e.target.value,
                    }))
                  }
                  className="w-full min-w-0 max-w-full px-3 sm:px-4 py-3 rounded-xl bg-[#100d0b] border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-copper-500/50 transition-all"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#1b1713]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Website Type Pills */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2.5">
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
                          ? 'bg-copper-500 text-white border-copper-400 shadow-md shadow-copper-500/20'
                          : 'bg-[#100d0b] text-stone-300 border-white/10 hover:border-white/25'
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
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2.5">
                Required Features{' '}
                <span className="text-stone-500">(Select all that apply)</span>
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
                          ? 'bg-sand-500/15 text-sand-300 border-sand-400/40'
                          : 'bg-[#100d0b] text-stone-400 border-white/10 hover:text-stone-200 hover:border-white/20'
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
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2">
                Project Description <span className="text-copper-400">*</span>
              </label>
              <textarea
                rows={4}
                value={formData.projectDescription}
                onChange={(e) =>
                  setFormData((previous) => ({
                    ...previous,
                    projectDescription: e.target.value,
                  }))
                }
                placeholder="Share your goals, key pages or features you have in mind, and your target timeline..."
                className={`w-full min-w-0 max-w-full px-3 sm:px-4 py-3 rounded-xl bg-[#100d0b] border text-sm text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-copper-500/50 transition-all resize-none ${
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
              className="w-full py-3.5 px-6 rounded-xl text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-copper-500 to-clay-500 hover:from-copper-600 hover:to-clay-600 disabled:opacity-60 shadow-xl shadow-copper-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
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
  );
}
