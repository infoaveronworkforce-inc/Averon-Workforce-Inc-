import React, { useState, useEffect } from 'react';
import { PageId, ContactFormData } from '../types';
import { CORPORATE_INFO } from '../data/corporateContent';
import { Send, Clock, CheckCircle2, AlertCircle, X } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    department: 'general',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [ticketRef, setTicketRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (!showToast) return;
    const timer = setTimeout(() => setShowToast(false), 6000);
    return () => clearTimeout(timer);
  }, [showToast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/inquiries', {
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
        setErrorMessage(result.error || 'Unable to dispatch inquiry right now. Please try again.');
        setIsSubmitting(false);
        return;
      }

      setSubmittedName(formData.name.trim());
      setTicketRef(result.reference || '');
      setSubmitted(true);
      setShowToast(true);
      window.scrollTo(0, 0);
    } catch {
      setErrorMessage('Network error while dispatching inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 lg:space-y-20 py-14 relative">
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-22 right-4 sm:right-6 z-50 max-w-sm w-[calc(100%-2rem)] bg-[#071426] text-white border border-sky-400/35 rounded-2xl shadow-xl p-4 flex items-start gap-3"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0 space-y-0.5">
            <div className="text-xs font-bold text-white">Correspondence Sent</div>
            <p className="text-xs text-slate-300 leading-snug">
              Inquiry <span className="font-mono font-semibold text-sky-300 tabular-nums">{ticketRef}</span> has been logged.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowToast(false)}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors shrink-0"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 border-b border-slate-200 pb-10">
          <div className="text-xs font-semibold tracking-[0.14em] text-[#0284C7]">
            Corporate Communications
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071426] tracking-tight">
            Contact Averon Workforce Inc.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
            Connect with our administrative, recruitment, or corporate divisions. All inquiries are logged with a reference ID for prompt review.
          </p>
        </div>
      </section>

      {/* 2. Divisions Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-2xl bg-white border border-slate-200 interactive-card space-y-3">
            <span className="text-xs font-bold text-[#0284C7]">Division 01</span>
            <h3 className="text-lg font-bold text-[#071426]">General & Corporate</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              For administrative questions, commercial partnerships, and corporate governance matters.
            </p>
            <div className="pt-3 border-t border-slate-100">
              <a
                href={`mailto:${CORPORATE_INFO.officialGeneralEmail}`}
                className="text-xs text-[#0284C7] hover:underline break-all font-semibold"
              >
                {CORPORATE_INFO.officialGeneralEmail}
              </a>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-slate-200 interactive-card space-y-3">
            <span className="text-xs font-bold text-[#0284C7]">Division 02</span>
            <h3 className="text-lg font-bold text-[#071426]">Recruitment Division</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              For candidate profiles, application vetting updates, and independent contractor onboarding.
            </p>
            <div className="pt-3 border-t border-slate-100 space-y-1">
              <div className="text-[11px] font-medium text-slate-500">For freelancers contact</div>
              <a
                href={`mailto:${CORPORATE_INFO.officialRecruitmentEmail}?subject=Recruitment%20Inquiry`}
                className="text-xs text-[#0284C7] hover:underline break-all font-semibold inline-block"
              >
                {CORPORATE_INFO.officialRecruitmentEmail}
              </a>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-slate-200 interactive-card space-y-3">
            <span className="text-xs font-bold text-[#0284C7]">Division 03</span>
            <h3 className="text-lg font-bold text-[#071426]">Member Support & AverPay</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Support for approved contractor credentials, milestone settlements, and statement verification.
            </p>
            <div className="pt-3 border-t border-slate-100">
              <button
                onClick={() => onNavigate('member-access')}
                className="text-xs font-semibold text-[#0284C7] hover:text-[#071426]"
              >
                Member Access Guide →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Contact Form & Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 p-8 sm:p-10 rounded-3xl bg-white border border-slate-200">
            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#F6F8FC] border border-slate-200 space-y-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-[#071426]">Inquiry Received Successfully</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Thank you, <strong className="font-semibold text-[#071426]">{submittedName}</strong>. Your message has been logged under reference{' '}
                  <span className="font-mono font-bold text-[#071426] tabular-nums">{ticketRef}</span> and queued for our administration team.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setErrorMessage('');
                      setFormData({
                        name: '',
                        email: '',
                        department: 'general',
                        subject: '',
                        message: '',
                      });
                    }}
                    className="px-6 py-3 bg-[#071426] hover:bg-[#0B1B36] text-white rounded-xl text-xs font-semibold transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-2xl font-bold text-[#071426]">Official Communication Form</h2>
                  <p className="text-xs text-slate-500 mt-1">
                    All fields marked with an asterisk are required.
                  </p>
                </div>

                {errorMessage && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., Jonathan Vance"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-[#F6F8FC]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jonathan@example.com"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-[#F6F8FC]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Department / Purpose *
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          department: e.target.value as ContactFormData['department'],
                        })
                      }
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-white"
                    >
                      <option value="general">General Administrative Inquiries</option>
                      <option value="recruitment">Recruitment & Freelance Application</option>
                      <option value="corporate">Corporate & Project Partnerships</option>
                      <option value="support">Member Support & AverPay Inquiries</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2">
                      Subject Line *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Brief summary of inquiry"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-[#F6F8FC]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Message Details *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please provide details regarding your inquiry..."
                    className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-[#F6F8FC]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-xl transition-colors inline-flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Clock className="w-4 h-4 animate-spin" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Official Correspondence</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl photo-frame border border-slate-200 aspect-[4/3] bg-white animate-image-reveal">
                <img
                  src={CORPORATE_INFO.images.contactLounge}
                  alt="Averon Workforce Inc. corporate consultation and reception interior"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              <div className="p-8 rounded-3xl bg-[#071426] text-white space-y-4 border border-white/10">
                <div className="flex items-center gap-3.5 pb-3 border-b border-white/10">
                  <img
                    src={CORPORATE_INFO.images.logoRound}
                    alt="Averon Workforce Inc. Official Logo"
                    className="w-11 h-11 rounded-full object-cover bg-[#040B16] ring-1 ring-white/20 shrink-0"
                  />
                  <div>
                    <span className="text-xs font-semibold text-sky-400 block">Corporate Entity</span>
                    <h3 className="text-lg font-bold text-white tracking-tight">{CORPORATE_INFO.companyName}</h3>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Workforce Services, Online Freelance Recruitment, Project Coordination and Workforce Management.
                </p>
                <div className="pt-3 border-t border-white/10 space-y-2 text-xs">
                  <div>
                    <div className="font-semibold text-white">Corporate Desk:</div>
                    <div className="text-sky-300 break-all font-medium">
                      {CORPORATE_INFO.officialGeneralEmail}
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Recruitment Desk:</div>
                    <div className="text-sky-300 break-all font-medium">
                      {CORPORATE_INFO.officialRecruitmentEmail}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-slate-200 space-y-3">
                <h3 className="text-base font-bold text-[#071426]">Communication Guidelines</h3>
                <ul className="space-y-3 text-xs text-slate-600">
                  <li>• Inquiries are reviewed Monday through Friday during corporate business hours.</li>
                  <li>• Include your application reference code when checking pending reviews.</li>
                  <li>• Approved members should include their AverPay member ID for payout support.</li>
                </ul>
              </div>
            </div>
          </div>
      </section>

      {/* 4. Bottom Action Banner */}
      <section className="bg-[#071426] text-white py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-bold text-white">Looking for Other Resources?</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Explore project assignment workflows, submit an application, or review frequently asked questions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('join')}
              className="px-5 py-3 text-xs font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors whitespace-nowrap"
            >
              Apply to Join Workforce
            </button>
            <button
              onClick={() => onNavigate('projects')}
              className="px-5 py-3 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
            >
              Projects & Opportunities
            </button>
            <button
              onClick={() => onNavigate('faq')}
              className="px-5 py-3 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
            >
              Frequently Asked Questions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
