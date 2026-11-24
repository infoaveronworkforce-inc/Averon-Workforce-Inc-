import React, { useState, useEffect, useRef } from 'react';
import { PageId, ApplicationFormData } from '../types';
import { CORPORATE_INFO } from '../data/corporateContent';
import { COUNTRIES } from '../data/countries';
import {
  CheckCircle2,
  Clock,
  Send,
  AlertCircle,
  X,
  Copy,
  Check,
  ArrowRight,
  FileText,
  Upload,
  Trash2,
  Camera,
  ShieldCheck,
} from 'lucide-react';

interface JoinPageProps {
  onNavigate: (page: PageId) => void;
}

function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',').pop() || '' : result;
      if (!base64) {
        reject(new Error('Empty file content'));
        return;
      }
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Unable to read file'));
    reader.readAsDataURL(file);
  });
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const JoinPage: React.FC<JoinPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState<ApplicationFormData>({
    fullName: '',
    email: '',
    country: '',
    primaryDiscipline: 'Technical Documentation & Content',
    yearsExperience: '3-5 years',
    areasOfInterest: ['Digital Content & Technical Writing'],
    introduction: '',
    portfolioOrCvLink: '',
    cvFile: null,
    passportPhoto: null,
    acceptedTerms: false,
  });

  const [passportPreviewUrl, setPassportPreviewUrl] = useState<string>('');
  const [cvError, setCvError] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [isDraggingCv, setIsDraggingCv] = useState(false);

  const cvInputRef = useRef<HTMLInputElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const [submitted, setSubmitted] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [applicationRef, setApplicationRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  const disciplineOptions = [
    'Technical Documentation & Content',
    'Data Operations & Research Curation',
    'Software Quality Assurance & Testing',
    'Workforce Coordination & Operations',
    'Digital Design & Media Production',
  ];

  useEffect(() => {
    if (!showToast) return;
    const timer = setTimeout(() => setShowToast(false), 6000);
    return () => clearTimeout(timer);
  }, [showToast]);

  useEffect(() => {
    if (!showSuccessOverlay) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowSuccessOverlay(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showSuccessOverlay]);

  useEffect(() => {
    return () => {
      if (passportPreviewUrl) {
        URL.revokeObjectURL(passportPreviewUrl);
      }
    };
  }, [passportPreviewUrl]);

  const handleInterestToggle = (interest: string) => {
    setFormData((prev) => {
      const exists = prev.areasOfInterest.includes(interest);
      return {
        ...prev,
        areasOfInterest: exists
          ? prev.areasOfInterest.filter((item) => item !== interest)
          : [...prev.areasOfInterest, interest],
      };
    });
  };

  const handleCvFileSelected = async (file: File | null | undefined) => {
    setCvError('');
    setErrorMessage('');
    if (!file) return;

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setCvError('Please select a valid PDF document (.pdf).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setCvError('CV PDF must be smaller than 5 MB.');
      return;
    }

    try {
      const dataBase64 = await readFileAsBase64(file);
      setFormData((prev) => ({
        ...prev,
        cvFile: {
          fileName: file.name,
          mimeType: 'application/pdf',
          sizeBytes: file.size,
          dataBase64,
        },
      }));
    } catch {
      setCvError('Could not read the selected PDF file. Please try another file.');
    }
  };

  const clearCvFile = () => {
    setFormData((prev) => ({ ...prev, cvFile: null }));
    setCvError('');
    if (cvInputRef.current) {
      cvInputRef.current.value = '';
    }
  };

  const handlePassportPhotoSelected = async (file: File | null | undefined) => {
    setPhotoError('');
    setErrorMessage('');
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const rawType = file.type.toLowerCase();
    let resolvedMimeType = rawType === 'image/jpg' ? 'image/jpeg' : rawType;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(resolvedMimeType)) {
      if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) {
        resolvedMimeType = 'image/jpeg';
      } else if (lowerName.endsWith('.png')) {
        resolvedMimeType = 'image/png';
      } else if (lowerName.endsWith('.webp')) {
        resolvedMimeType = 'image/webp';
      } else {
        setPhotoError('Passport photo must be a JPG, PNG, or WebP image.');
        return;
      }
    }

    if (file.size > 3 * 1024 * 1024) {
      setPhotoError('Passport photo must be smaller than 3 MB.');
      return;
    }

    try {
      const dataBase64 = await readFileAsBase64(file);
      if (passportPreviewUrl) {
        URL.revokeObjectURL(passportPreviewUrl);
      }
      const nextPreviewUrl = URL.createObjectURL(file);
      setPassportPreviewUrl(nextPreviewUrl);
      setFormData((prev) => ({
        ...prev,
        passportPhoto: {
          fileName: file.name,
          mimeType: resolvedMimeType,
          sizeBytes: file.size,
          dataBase64,
        },
      }));
    } catch {
      setPhotoError('Could not read the selected image. Please try another photo.');
    }
  };

  const clearPassportPhoto = () => {
    if (passportPreviewUrl) {
      URL.revokeObjectURL(passportPreviewUrl);
    }
    setPassportPreviewUrl('');
    setFormData((prev) => ({ ...prev, passportPhoto: null }));
    setPhotoError('');
    if (photoInputRef.current) {
      photoInputRef.current.value = '';
    }
  };

  const handleCopyReference = async () => {
    if (!applicationRef) return;
    try {
      await navigator.clipboard.writeText(applicationRef);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setCvError('');

    if (!formData.country) {
      setErrorMessage('Please select your country of residence from the dropdown list.');
      return;
    }

    if (!formData.cvFile) {
      setCvError('Your CV (PDF) is compulsory to submit your application.');
      setErrorMessage('Please upload your CV as a PDF document before submitting.');
      return;
    }

    if (!formData.acceptedTerms) {
      setErrorMessage('Please confirm the application consent checkbox before submitting.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/applications', {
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
        setErrorMessage(result.error || 'Unable to submit your application right now. Please try again.');
        setIsSubmitting(false);
        return;
      }

      setSubmittedName(formData.fullName.trim());
      setApplicationRef(result.reference || '');
      setSubmitted(true);
      setShowToast(true);
      setShowSuccessOverlay(true);
      window.scrollTo(0, 0);
    } catch {
      setErrorMessage('Network error while submitting your application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetApplicationForm = () => {
    if (passportPreviewUrl) {
      URL.revokeObjectURL(passportPreviewUrl);
    }
    setPassportPreviewUrl('');
    setCvError('');
    setPhotoError('');
    setSubmitted(false);
    setShowSuccessOverlay(false);
    setShowToast(false);
    setErrorMessage('');
    if (cvInputRef.current) {
      cvInputRef.current.value = '';
    }
    if (photoInputRef.current) {
      photoInputRef.current.value = '';
    }
    setFormData({
      fullName: '',
      email: '',
      country: '',
      primaryDiscipline: 'Technical Documentation & Content',
      yearsExperience: '3-5 years',
      areasOfInterest: ['Digital Content & Technical Writing'],
      introduction: '',
      portfolioOrCvLink: '',
      cvFile: null,
      passportPhoto: null,
      acceptedTerms: false,
    });
  };

  return (
    <div className="space-y-16 lg:space-y-20 py-14 relative">
      {/* Immediate Toast Notification */}
      {showToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-22 right-4 sm:right-6 z-50 max-w-sm w-[calc(100%-2rem)] bg-[#071426] text-white border border-sky-400/35 rounded-2xl shadow-xl p-4 flex items-start gap-3 transition-all duration-200"
        >
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0 space-y-0.5">
            <div className="text-xs font-bold text-white">Application Submitted</div>
            <p className="text-xs text-slate-300 leading-snug">
              Reference <span className="font-mono font-semibold text-sky-300 tabular-nums">{applicationRef}</span> has been logged for review.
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

      {/* Immediate Success Overlay Modal */}
      {showSuccessOverlay && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="application-success-title"
          onClick={() => setShowSuccessOverlay(false)}
          className="fixed inset-0 z-50 bg-[#040B16]/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-8 sm:p-10 space-y-6 relative"
          >
            <button
              type="button"
              onClick={() => setShowSuccessOverlay(false)}
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-[#071426] hover:bg-slate-100 rounded-xl transition-colors"
              aria-label="Close confirmation overlay"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold tracking-[0.12em] text-emerald-700">
                Application Submitted Successfully
              </div>
              <h2 id="application-success-title" className="text-2xl sm:text-3xl font-bold text-[#071426]">
                Thank you, {submittedName.split(' ')[0] || 'Applicant'}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your freelance workforce application has been received and recorded for coordinator review.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#F6F8FC] border border-slate-200 flex items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-medium text-slate-500">Corporate Reference ID</div>
                <div className="font-mono font-bold text-[#071426] text-base tracking-wide tabular-nums">
                  {applicationRef}
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyReference}
                className="px-3.5 py-2 text-xs font-semibold text-[#071426] bg-white hover:bg-slate-100 border border-slate-300 rounded-xl inline-flex items-center gap-1.5 transition-colors shrink-0"
              >
                {copiedRef ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>
            </div>

            <div className="text-xs text-slate-600 leading-relaxed">
              Our recruitment coordinators review submitted profiles within 3 to 5 business days and reach out directly with onboarding updates.
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowSuccessOverlay(false)}
                className="flex-1 sm:flex-none px-6 py-3 bg-[#071426] hover:bg-[#0B1B36] text-white text-xs font-semibold rounded-xl transition-colors whitespace-nowrap"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowSuccessOverlay(false);
                  onNavigate('projects');
                }}
                className="flex-1 sm:flex-none px-6 py-3 bg-[#F6F8FC] hover:bg-slate-200 text-[#071426] border border-slate-300 text-xs font-semibold rounded-xl inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <span>Explore Stages</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 border-b border-slate-200 pb-10">
          <div className="text-xs font-semibold tracking-[0.14em] text-[#0284C7]">
            Workforce Recruitment · Professional Onboarding
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071426] tracking-tight">
            Apply to Join the Averon Workforce
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
            Join an international network of independent professionals receiving direct commercial project opportunities without bidding wars or speculative pitches.
          </p>
        </div>
      </section>

      {/* 2. Standards Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {[
            {
              num: '01. Intake',
              title: 'Streamlined Evaluation',
              desc: 'Structured review of your professional experience and core disciplines.',
            },
            {
              num: '02. Review',
              title: 'Coordinator Screening',
              desc: 'Every profile is evaluated individually by real coordinators within 3–5 business days.',
            },
            {
              num: '03. Autonomy',
              title: 'Schedule Control',
              desc: 'Independent contractors accept or decline invitations based on calendar availability.',
            },
            {
              num: '04. Settlement',
              title: 'AverPay Payouts',
              desc: 'Certified deliverables route cleanly through our dedicated AverPay platform.',
            },
          ].map((item) => (
            <div key={item.num} className="p-6 rounded-2xl bg-white border border-slate-200 interactive-card space-y-2">
              <div className="text-xs font-bold text-[#0284C7] tabular-nums">{item.num}</div>
              <h3 className="text-sm font-bold text-[#071426]">{item.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Process Steps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-2xl bg-white border border-slate-200 space-y-6">
          <div className="space-y-1 border-b border-slate-100 pb-4">
            <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
              Onboarding Lifecycle
            </div>
            <h2 className="text-2xl font-bold text-[#071426]">
              What Happens After You Apply
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 pt-1">
            {[
              { step: '01', title: 'Submission', desc: 'Complete the application form with your background.' },
              { step: '02', title: 'Profile Vetting', desc: 'Coordinators assess your skills and suitability.' },
              { step: '03', title: 'Approval & Terms', desc: 'Approved candidates receive agreement details.' },
              { step: '04', title: 'AverPay Setup', desc: 'Configure your private AverPay payment profile.' },
              { step: '05', title: 'Direct Briefs', desc: 'Receive assignment invitations aligned to your expertise.' },
            ].map((s) => (
              <div key={s.step} className="p-5 rounded-xl bg-[#F6F8FC] border border-slate-200 space-y-1.5">
                <div className="text-xs font-bold text-[#0284C7] tabular-nums">Step {s.step}</div>
                <div className="text-sm font-bold text-[#071426]">{s.title}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Application Form / Confirmation Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {submitted ? (
          <div className="max-w-2xl mx-auto p-8 sm:p-12 bg-white rounded-3xl border border-slate-200 space-y-6">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold tracking-[0.12em] text-emerald-700">
                Application Received Successfully
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#071426]">
                Thank you, {submittedName.split(' ')[0] || 'Applicant'}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your freelance membership application has been submitted and recorded under reference number:
              </p>
              <div className="p-4 bg-[#F6F8FC] border border-slate-200 rounded-xl font-mono font-bold text-[#071426] text-center tracking-wider text-base tabular-nums">
                {applicationRef}
              </div>
            </div>

            <div className="p-5 bg-[#F6F8FC] rounded-2xl border border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Our recruitment coordinators review applicant profiles within 3 to 5 business days and follow up directly regarding the next evaluation stage. Please save your reference number for future correspondence.
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate('projects')}
                className="px-6 py-3 bg-[#071426] hover:bg-[#0B1B36] text-white text-xs font-semibold rounded-xl transition-colors"
              >
                Explore Operational Stages
              </button>
              <button
                onClick={resetApplicationForm}
                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors"
              >
                Submit Another Application
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 p-8 sm:p-10 bg-white rounded-3xl border border-slate-200">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h2 className="text-2xl font-bold text-[#071426]">
                    Freelance Membership Application
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    All submitted information is confidential and used strictly for workforce evaluation.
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
                    <label htmlFor="full-name-input" className="block text-xs font-semibold text-slate-700 mb-2">
                      Full Legal Name *
                    </label>
                    <input
                      id="full-name-input"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g., Alexandra Chen"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-[#F6F8FC]"
                    />
                  </div>

                  <div>
                    <label htmlFor="email-input" className="block text-xs font-semibold text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      id="email-input"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alexandra@example.com"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-[#F6F8FC]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="country-select" className="block text-xs font-semibold text-slate-700 mb-2">
                      Country of Residence *
                    </label>
                    <select
                      id="country-select"
                      required
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-white text-[#071426]"
                    >
                      <option value="">Select your country of residence</option>
                      {COUNTRIES.map((countryName) => (
                        <option key={countryName} value={countryName}>
                          {countryName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="years-experience-select" className="block text-xs font-semibold text-slate-700 mb-2">
                      Years of Relevant Experience *
                    </label>
                    <select
                      id="years-experience-select"
                      value={formData.yearsExperience}
                      onChange={(e) => setFormData({ ...formData, yearsExperience: e.target.value })}
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-white"
                    >
                      <option value="1-2 years">1 - 2 years (Associate / Junior)</option>
                      <option value="3-5 years">3 - 5 years (Mid-Level Practitioner)</option>
                      <option value="6-9 years">6 - 9 years (Senior Specialist)</option>
                      <option value="10+ years">10+ years (Principal / Lead Consultant)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="primary-discipline-select" className="block text-xs font-semibold text-slate-700 mb-2">
                    Primary Professional Discipline *
                  </label>
                  <select
                    id="primary-discipline-select"
                    value={formData.primaryDiscipline}
                    onChange={(e) => setFormData({ ...formData, primaryDiscipline: e.target.value })}
                    className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-white"
                  >
                    {disciplineOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Areas of Interest & Project Types
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {[
                      'Digital Content & Technical Writing',
                      'Data Research & Synthesis',
                      'Quality Assurance & UX Testing',
                      'Localization & Proofreading',
                      'Milestone & Task Coordination',
                      'Technical System Support',
                    ].map((interest) => {
                      const isSelected = formData.areasOfInterest.includes(interest);
                      return (
                        <button
                          type="button"
                          key={interest}
                          onClick={() => handleInterestToggle(interest)}
                          className={`p-3 rounded-xl border text-left flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'bg-sky-50 border-[#0284C7] text-[#071426] font-semibold'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <span>{interest}</span>
                          <span className="text-xs font-bold text-[#0284C7]">{isSelected ? '✓' : '+'}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Restructured Side-by-Side Document & Identity Upload Section */}
                <div className="pt-2 border-t border-slate-100 space-y-3">
                  <div>
                    <div className="text-xs font-semibold text-slate-700">
                      Applicant Documents & Identification
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Upload your compulsory CV in PDF format alongside an optional passport-style headshot.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                    {/* Left Column: Compulsory CV PDF Upload */}
                    <div className="md:col-span-7 flex flex-col">
                      <label htmlFor="cv-pdf-upload" className="block text-xs font-semibold text-slate-700 mb-2">
                        Curriculum Vitae / Resume (PDF Required) *
                      </label>

                      <input
                        ref={cvInputRef}
                        type="file"
                        accept="application/pdf,.pdf"
                        onChange={(e) => void handleCvFileSelected(e.target.files?.[0])}
                        className="sr-only"
                        id="cv-pdf-upload"
                      />

                      {formData.cvFile ? (
                        <div className="flex-1 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 flex flex-col justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                              <FileText className="w-5 h-5" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-bold text-[#071426] truncate">
                                {formData.cvFile.fileName}
                              </div>
                              <div className="text-[11px] text-emerald-700 font-medium mt-0.5 tabular-nums">
                                PDF Uploaded · {formatBytes(formData.cvFile.sizeBytes)}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-emerald-200/70">
                            <button
                              type="button"
                              onClick={() => cvInputRef.current?.click()}
                              className="px-3.5 py-1.5 text-xs font-semibold text-[#071426] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors"
                            >
                              Replace PDF
                            </button>
                            <button
                              type="button"
                              onClick={clearCvFile}
                              className="px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 rounded-lg inline-flex items-center gap-1 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setIsDraggingCv(true);
                          }}
                          onDragLeave={() => setIsDraggingCv(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setIsDraggingCv(false);
                            void handleCvFileSelected(e.dataTransfer.files?.[0]);
                          }}
                          className={`flex-1 rounded-2xl border-2 border-dashed p-5 flex flex-col items-center justify-center text-center transition-colors ${
                            cvError
                              ? 'border-red-300 bg-red-50/40'
                              : isDraggingCv
                                ? 'border-[#0284C7] bg-sky-50/60'
                                : 'border-slate-300 bg-[#F6F8FC] hover:border-[#0284C7]'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-[#0284C7] flex items-center justify-center mb-2.5">
                            <Upload className="w-5 h-5" />
                          </div>
                          <div className="text-xs font-semibold text-[#071426]">
                            Drop your CV PDF here or browse
                          </div>
                          <p className="text-[11px] text-slate-500 mt-1 mb-3">
                            PDF format only (.pdf) · Maximum 5 MB
                          </p>
                          <button
                            type="button"
                            onClick={() => cvInputRef.current?.click()}
                            className="px-4 py-2 text-xs font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-xl transition-colors"
                          >
                            Select PDF File
                          </button>
                        </div>
                      )}

                      {cvError && (
                        <p className="text-xs text-red-700 font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{cvError}</span>
                        </p>
                      )}
                    </div>

                    {/* Right Column: Side Passport Photo Upload */}
                    <div className="md:col-span-5 flex flex-col">
                      <label htmlFor="passport-photo-upload" className="block text-xs font-semibold text-slate-700 mb-2">
                        Passport Photo (Side Attachment)
                      </label>

                      <input
                        ref={photoInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                        onChange={(e) => void handlePassportPhotoSelected(e.target.files?.[0])}
                        className="sr-only"
                        id="passport-photo-upload"
                      />

                      <div className="flex-1 rounded-2xl border border-slate-200 bg-[#F6F8FC] p-4 sm:p-5 flex flex-col justify-between gap-4">
                        <div className="flex items-start gap-3.5">
                          <div className="w-20 h-24 rounded-xl border border-slate-300 bg-white overflow-hidden shrink-0 flex items-center justify-center">
                            {passportPreviewUrl ? (
                              <img
                                src={passportPreviewUrl}
                                alt="Applicant passport photo preview"
                                className="w-full h-full object-cover object-top"
                              />
                            ) : (
                              <div className="flex flex-col items-center justify-center text-slate-400 px-1 text-center">
                                <Camera className="w-5 h-5 mb-1" />
                                <span className="text-[10px] leading-tight">Passport Preview</span>
                              </div>
                            )}
                          </div>

                          <div className="min-w-0 flex-1 space-y-2">
                            {formData.passportPhoto ? (
                              <div>
                                <div className="text-xs font-bold text-[#071426] truncate">
                                  {formData.passportPhoto.fileName}
                                </div>
                                <div className="text-[11px] text-emerald-700 font-medium tabular-nums">
                                  {formatBytes(formData.passportPhoto.sizeBytes)}
                                </div>
                              </div>
                            ) : (
                              <div className="text-[11px] text-slate-600 leading-snug">
                                Clear front-facing portrait (JPG or PNG, max 3 MB).
                              </div>
                            )}

                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => photoInputRef.current?.click()}
                                className="px-3 py-1.5 text-xs font-semibold text-[#071426] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors"
                              >
                                {formData.passportPhoto ? 'Change Photo' : 'Upload Photo'}
                              </button>
                              {formData.passportPhoto && (
                                <button
                                  type="button"
                                  onClick={clearPassportPhoto}
                                  className="px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                  Remove
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="p-2.5 rounded-xl bg-white border border-slate-200 text-[11px] text-slate-600 leading-relaxed flex items-start gap-2">
                          <ShieldCheck className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                          <span>
                            <strong className="font-semibold text-[#071426]">Privacy Note: </strong>
                            Your passport photo will only be used if your application is accepted, strictly for contractor credentialing and onboarding verification.
                          </span>
                        </div>
                      </div>

                      {photoError && (
                        <p className="text-xs text-red-700 font-medium mt-1.5 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{photoError}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="portfolio-link-input" className="block text-xs font-semibold text-slate-700 mb-2">
                    Portfolio, LinkedIn, or Additional Work Link (Optional)
                  </label>
                  <input
                    id="portfolio-link-input"
                    type="url"
                    value={formData.portfolioOrCvLink}
                    onChange={(e) => setFormData({ ...formData, portfolioOrCvLink: e.target.value })}
                    placeholder="https://linkedin.com/in/... or portfolio link"
                    className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-[#F6F8FC]"
                  />
                </div>

                <div>
                  <label htmlFor="introduction-textarea" className="block text-xs font-semibold text-slate-700 mb-2">
                    Brief Introduction & Background Summary *
                  </label>
                  <textarea
                    id="introduction-textarea"
                    required
                    rows={4}
                    value={formData.introduction}
                    onChange={(e) => setFormData({ ...formData, introduction: e.target.value })}
                    placeholder="Tell us about your relevant experience, preferred project formats, and availability..."
                    className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] bg-[#F6F8FC]"
                  />
                </div>

                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={formData.acceptedTerms}
                      onChange={(e) => setFormData({ ...formData, acceptedTerms: e.target.checked })}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0284C7] focus:ring-[#0284C7]"
                    />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      I confirm the information provided is accurate. I understand application submission is voluntary and does not guarantee assignments, and I consent to review under the Averon Workforce Inc. Privacy Policy.
                    </span>
                  </label>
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
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Application</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-3xl photo-frame border border-slate-200 aspect-[4/3] bg-white animate-image-reveal">
                <img
                  src={CORPORATE_INFO.images.joinOnboarding}
                  alt="Independent freelance specialist ready for onboarding with Averon Workforce Inc."
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              <div className="p-8 rounded-3xl bg-[#071426] text-white space-y-4 border border-white/10">
                <div className="text-xs font-semibold tracking-[0.12em] text-sky-400">
                  Direct Recruitment Inquiries
                </div>
                <h3 className="text-lg font-bold text-white">Have a Question Before Applying?</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Our recruitment desk can clarify project categories, contractor onboarding, or evaluation timelines:
                </p>
                <div className="pt-1">
                  <a
                    href={`mailto:${CORPORATE_INFO.officialRecruitmentEmail}?subject=Freelance%20Recruitment%20Inquiry`}
                    className="block p-3.5 rounded-xl bg-white/5 border border-white/10 text-sky-300 text-xs break-all font-medium hover:bg-white/10 transition-colors"
                  >
                    {CORPORATE_INFO.officialRecruitmentEmail}
                  </a>
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-slate-200 space-y-3">
                <h3 className="text-base font-bold text-[#071426]">Independent Contractor Freedom</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Approved members manage their own working hours and accept only project briefs that match their schedule and technical expertise.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 5. Bottom Action Strip */}
      <section className="bg-[#071426] text-white py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-bold text-white">Need Guidance Before Applying?</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Explore our project lifecycle stages, read frequently asked questions, or contact our team directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('projects')}
              className="px-5 py-3 text-xs font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors whitespace-nowrap"
            >
              Projects & Stages
            </button>
            <button
              onClick={() => onNavigate('faq')}
              className="px-5 py-3 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
            >
              Application FAQs
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
            >
              Contact Desk
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
