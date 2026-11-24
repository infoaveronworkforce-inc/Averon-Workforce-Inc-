import React, { useState, useEffect } from 'react';
import {
  PageId,
  FreelancerInsight,
  InsightSubmissionFormData,
  CoordinationFocus,
} from '../types';
import { COUNTRIES } from '../data/countries';
import {
  ShieldCheck,
  MessageSquarePlus,
  X,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';

interface ProfessionalInsightsSectionProps {
  onNavigate: (page: PageId) => void;
}

const COORDINATION_FOCUS_OPTIONS: CoordinationFocus[] = [
  'Briefing Clarity',
  'Coordinator Support',
  'Milestone Review',
  'AverPay Settlement',
];

const DISCIPLINE_OPTIONS = [
  'Technical Documentation & Content',
  'Data Operations & Research Curation',
  'Software Quality Assurance & Testing',
  'Workforce Coordination & Operations',
  'Digital Design & Media Production',
];

const COORDINATION_BENCHMARKS = [
  {
    index: '01',
    title: 'Briefing & Scope Clarity',
    desc: 'Upfront written project briefs specifying acceptance standards and milestone deliverables.',
  },
  {
    index: '02',
    title: 'Coordinator Responsiveness',
    desc: 'Direct communication with assigned project coordinators throughout active execution.',
  },
  {
    index: '03',
    title: 'Objective Milestone Sign-off',
    desc: 'Structured review against documented criteria without unscheduled scope changes.',
  },
  {
    index: '04',
    title: 'AverPay Settlement Handoff',
    desc: 'Transparent disbursement authorization routed to AverPay following completion approval.',
  },
];

function formatVerificationDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return 'Verified';
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export const ProfessionalInsightsSection: React.FC<ProfessionalInsightsSectionProps> = ({
  onNavigate,
}) => {
  const [insights, setInsights] = useState<FreelancerInsight[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [activeFocus, setActiveFocus] = useState<'All' | CoordinationFocus>('All');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  const [formData, setFormData] = useState<InsightSubmissionFormData>({
    freelancerName: '',
    email: '',
    discipline: DISCIPLINE_OPTIONS[0],
    country: '',
    coordinationFocus: 'Coordinator Support',
    projectReference: '',
    quote: '',
    acceptedPublication: false,
  });

  const loadVerifiedInsights = async () => {
    setIsLoading(true);
    setLoadError('');
    try {
      const response = await fetch('/api/insights');
      const payload = (await response.json()) as {
        insights?: FreelancerInsight[];
        error?: string;
      };
      if (!response.ok) {
        setLoadError(payload.error || 'Unable to load verified insights.');
        return;
      }
      setInsights(Array.isArray(payload.insights) ? payload.insights : []);
    } catch {
      setLoadError('Unable to reach the verification archive right now.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadVerifiedInsights();
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const openModal = () => {
    setSubmitError('');
    setSubmittedRef('');
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const trimmedQuote = formData.quote.trim();
    if (trimmedQuote.length < 24) {
      setSubmitError(
        'Please share at least 24 characters describing your project coordination experience.'
      );
      return;
    }

    if (!formData.country) {
      setSubmitError('Please select your country of residence.');
      return;
    }

    if (!formData.acceptedPublication) {
      setSubmitError('Please confirm the verification consent checkbox before submitting.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        reference?: string;
        error?: string;
      };
      if (!response.ok || !result.ok) {
        setSubmitError(result.error || 'Unable to submit your insight right now.');
        return;
      }
      setSubmittedRef(result.reference || '');
      setFormData({
        freelancerName: '',
        email: '',
        discipline: DISCIPLINE_OPTIONS[0],
        country: '',
        coordinationFocus: 'Coordinator Support',
        projectReference: '',
        quote: '',
        acceptedPublication: false,
      });
    } catch {
      setSubmitError('Network error while submitting your insight. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredInsights =
    activeFocus === 'All'
      ? insights
      : insights.filter((item) => item.coordinationFocus === activeFocus);

  return (
    <section
      id="professional-insights"
      aria-labelledby="professional-insights-heading"
      className="bg-white border-y border-slate-200 py-18"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-slate-200 pb-6">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
              Verified Freelancer Perspectives
            </div>
            <h2
              id="professional-insights-heading"
              className="text-2xl sm:text-3xl font-bold text-[#071426] tracking-tight"
            >
              Professional Insights
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Coordinator-verified testimonials from active Averon Workforce Inc. freelancers documenting their project briefing, supervision, and milestone coordination experience.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openModal}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4 text-sky-400" />
              <span>Share Your Insight</span>
            </button>
          </div>
        </div>

        {/* Verified Testimonials / Honest Verification State */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-busy="true">
            {[0, 1].map((idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-[#F6F8FC] border border-slate-200 space-y-4"
              >
                <div className="h-3 w-40 bg-slate-200/75 rounded" />
                <div className="space-y-2">
                  <div className="h-4 w-full bg-slate-200/75 rounded" />
                  <div className="h-4 w-5/6 bg-slate-200/75 rounded" />
                </div>
                <div className="h-3 w-48 bg-slate-200/75 rounded pt-2" />
              </div>
            ))}
          </div>
        ) : loadError ? (
          <div className="p-8 rounded-2xl bg-[#F6F8FC] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3 text-sm text-slate-700">
              <AlertCircle className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
              <span>{loadError}</span>
            </div>
            <button
              type="button"
              onClick={() => void loadVerifiedInsights()}
              className="px-4 py-2 text-xs font-semibold text-[#071426] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : insights.length > 0 ? (
          <div className="space-y-8">
            {/* Functional Focus Filter Tabs */}
            {insights.length > 1 && (
              <div
                role="tablist"
                aria-label="Filter verified insights by coordination area"
                className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F6F8FC] border border-slate-200 rounded-xl w-fit"
              >
                {(['All', ...COORDINATION_FOCUS_OPTIONS] as const).map((focus) => {
                  const isActive = activeFocus === focus;
                  return (
                    <button
                      key={focus}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFocus(focus)}
                      className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-white text-[#071426] shadow-xs'
                          : 'text-slate-600 hover:text-[#071426]'
                      }`}
                    >
                      {focus === 'All' ? 'All Verified' : focus}
                    </button>
                  );
                })}
              </div>
            )}

            {filteredInsights.length === 0 ? (
              <div className="p-8 rounded-2xl bg-[#F6F8FC] border border-slate-200 text-sm text-slate-600 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span>No verified freelancer insights are currently listed under {activeFocus}.</span>
                <button
                  type="button"
                  onClick={() => setActiveFocus('All')}
                  className="text-xs font-semibold text-[#0284C7] hover:text-[#071426] whitespace-nowrap shrink-0"
                >
                  Show All Verified Insights →
                </button>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 gap-6 ${
                  filteredInsights.length === 1 ? 'lg:grid-cols-1 max-w-3xl' : 'md:grid-cols-2'
                }`}
              >
                {filteredInsights.map((item, idx) => {
                  const isLeadSpan = filteredInsights.length >= 3 && idx === 0;
                  return (
                    <article
                      key={item.id}
                      className={`p-7 sm:p-8 rounded-2xl bg-[#F6F8FC] border border-slate-200 interactive-card flex flex-col justify-between gap-6 ${
                        isLeadSpan ? 'md:col-span-2' : ''
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0284C7]">
                            <ShieldCheck className="w-4 h-4 shrink-0" />
                            <span>Verified Freelancer</span>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#071426]">{item.coordinationFocus}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{formatVerificationDate(item.verifiedAt)}</span>
                        </div>

                        <blockquote className="text-sm sm:text-base text-[#071426] leading-relaxed">
                          “{item.quote}”
                        </blockquote>
                      </div>

                      <footer className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-sm font-bold text-[#071426]">{item.freelancerName}</div>
                          <div className="text-xs text-slate-600 mt-0.5">
                            <span>{item.discipline}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{item.country}</span>
                          </div>
                        </div>
                        {item.projectReference && (
                          <div className="text-xs font-mono text-slate-500 tabular-nums">
                            Ref: {item.projectReference}
                          </div>
                        )}
                      </footer>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* Authentic Editorial State When Zero Verified Testimonials Have Been Published Yet */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 p-8 sm:p-10 rounded-2xl bg-[#F6F8FC] border border-slate-200 space-y-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0284C7]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Verification Policy · Authentic Records Only</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#071426] tracking-tight">
                Real Coordination Feedback Verified Before Publication
              </h3>

              <p className="text-sm text-slate-600 leading-relaxed">
                Averon Workforce Inc. does not display invented testimonials, anonymous placeholder names, or unsubstantiated performance ratings. Every insight published in this section comes directly from an active independent contractor whose identity and assignment history have been confirmed by our coordination desk.
              </p>

              <p className="text-xs text-slate-500 leading-relaxed">
                Approved freelancers who have completed one or more project milestones can submit their coordination experience below for review and publication.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={openModal}
                  className="px-5 py-3 text-xs font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <MessageSquarePlus className="w-4 h-4 text-sky-400" />
                  <span>Submit Coordination Insight</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="text-xs font-semibold text-[#0284C7] hover:text-[#071426] inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>Review Coordination Stages</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 divide-y divide-slate-200 border-y border-slate-200">
              {COORDINATION_BENCHMARKS.map((benchmark) => (
                <div key={benchmark.index} className="py-4 space-y-1">
                  <div className="text-xs font-semibold text-[#0284C7] tabular-nums">
                    {benchmark.index}. {benchmark.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{benchmark.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Freelancer Insight Submission Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
          onClick={() => setIsModalOpen(false)}
          className="fixed inset-0 z-50 bg-[#040B16]/75 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-7 sm:p-9 space-y-6 relative my-auto"
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-[#071426] hover:bg-slate-100 rounded-xl transition-colors"
              aria-label="Close submission dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {submittedRef ? (
              <div className="space-y-5 pt-1">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-semibold tracking-[0.12em] text-emerald-700">
                    Insight Logged for Verification
                  </div>
                  <h3 id="insight-modal-title" className="text-2xl font-bold text-[#071426]">
                    Thank You for Your Feedback
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Your coordination insight has been recorded under reference{' '}
                    <span className="font-mono font-semibold text-[#071426] tabular-nums">
                      {submittedRef}
                    </span>
                    . Once a coordinator confirms your contractor record, it will appear in Professional Insights.
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-6 py-3 text-xs font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-xl transition-colors"
                  >
                    Return to Home Page
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5 border-b border-slate-100 pb-4 pr-8">
                  <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
                    Active Freelancer Verification Queue
                  </div>
                  <h3 id="insight-modal-title" className="text-xl sm:text-2xl font-bold text-[#071426]">
                    Share Your Coordination Experience
                  </h3>
                  <p className="text-xs text-slate-500">
                    Submissions are reviewed by our coordinators against active member records before public listing.
                  </p>
                </div>

                {submitError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="insight-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Legal Name *
                    </label>
                    <input
                      id="insight-name"
                      type="text"
                      required
                      value={formData.freelancerName}
                      onChange={(e) =>
                        setFormData({ ...formData, freelancerName: e.target.value })
                      }
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#F6F8FC] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="insight-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Registered Freelancer Email *
                    </label>
                    <input
                      id="insight-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Used for verification only"
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#F6F8FC] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="insight-discipline"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Primary Discipline *
                    </label>
                    <select
                      id="insight-discipline"
                      value={formData.discipline}
                      onChange={(e) =>
                        setFormData({ ...formData, discipline: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    >
                      {DISCIPLINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="insight-country"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Country of Residence *
                    </label>
                    <select
                      id="insight-country"
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    >
                      <option value="">Select country</option>
                      {COUNTRIES.map((countryName) => (
                        <option key={countryName} value={countryName}>
                          {countryName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="insight-focus"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Coordination Area *
                    </label>
                    <select
                      id="insight-focus"
                      value={formData.coordinationFocus}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          coordinationFocus: e.target.value as CoordinationFocus,
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    >
                      {COORDINATION_FOCUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="insight-ref"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Application or Project Ref (Optional)
                    </label>
                    <input
                      id="insight-ref"
                      type="text"
                      value={formData.projectReference}
                      onChange={(e) =>
                        setFormData({ ...formData, projectReference: e.target.value })
                      }
                      placeholder="e.g., APP-2026-..."
                      className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#F6F8FC] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="insight-quote"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Project Coordination Experience *
                  </label>
                  <textarea
                    id="insight-quote"
                    required
                    rows={4}
                    maxLength={1200}
                    value={formData.quote}
                    onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                    placeholder="Describe how your project briefs, coordinator communication, milestone reviews, or AverPay settlement handoffs worked in practice..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-[#F6F8FC] focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                  />
                  <div className="text-[11px] text-slate-400 text-right mt-1 tabular-nums">
                    {formData.quote.trim().length} / 1200 characters
                  </div>
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.acceptedPublication}
                    onChange={(e) =>
                      setFormData({ ...formData, acceptedPublication: e.target.checked })
                    }
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0284C7] focus:ring-[#0284C7]"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    I confirm this account reflects my genuine project coordination experience with Averon Workforce Inc., and I consent to verification and publication of my name, discipline, and country (my email remains private).
                  </span>
                </label>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 text-xs font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-xl transition-colors inline-flex items-center gap-2 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Clock className="w-3.5 h-3.5 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <span>Submit for Verification</span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
