import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { LEGAL_CONTENT, CORPORATE_INFO } from '../data/corporateContent';
import { Cookie, AlertTriangle } from 'lucide-react';

interface LegalPageProps {
  initialTab?: 'privacy' | 'terms' | 'disclaimer';
  onNavigate: (page: PageId) => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({ initialTab = 'privacy', onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'disclaimer'>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  return (
    <div className="space-y-16 lg:space-y-20 py-14">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 border-b border-slate-200 pb-10">
          <div className="text-xs font-semibold tracking-[0.14em] text-[#0284C7]">
            Corporate Governance & Legal Documentation
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071426] tracking-tight">
            Legal Notices & Policies
          </h1>
          <p className="text-base text-slate-600 leading-relaxed pt-1">
            Official terms, privacy practices, and recruitment disclaimers governing use of the {CORPORATE_INFO.companyName} corporate website.
          </p>
        </div>
      </section>

      {/* 2. Legal Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 border-b border-slate-200 pb-3 overflow-x-auto">
          <button
            onClick={() => {
              setActiveTab('privacy');
              onNavigate('privacy');
            }}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
              activeTab === 'privacy'
                ? 'bg-[#071426] text-white border-[#071426]'
                : 'text-slate-600 hover:text-[#071426] border-transparent hover:bg-white'
            }`}
          >
            Privacy Policy
          </button>
          <button
            onClick={() => {
              setActiveTab('terms');
              onNavigate('terms');
            }}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
              activeTab === 'terms'
                ? 'bg-[#071426] text-white border-[#071426]'
                : 'text-slate-600 hover:text-[#071426] border-transparent hover:bg-white'
            }`}
          >
            Terms & Conditions
          </button>
          <button
            onClick={() => {
              setActiveTab('disclaimer');
              onNavigate('disclaimer');
            }}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 border ${
              activeTab === 'disclaimer'
                ? 'bg-[#071426] text-white border-[#071426]'
                : 'text-slate-600 hover:text-[#071426] border-transparent hover:bg-white'
            }`}
          >
            Recruitment Disclaimer
          </button>
        </div>
      </section>

      {/* 3. Tab Content (Zero External AverPay URL) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 space-y-8">
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-semibold text-[#0284C7] font-mono">
                  Reference: POL-PRIV-2026
                </span>
                <h2 className="text-2xl font-bold text-[#071426] mt-1">Privacy Policy</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Last Updated: {LEGAL_CONTENT.privacyPolicy.lastUpdated}
                </p>
              </div>

              <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
                {LEGAL_CONTENT.privacyPolicy.sections.map((sec, i) => (
                  <div key={i} className="space-y-2">
                    <h3 className="text-base font-bold text-[#071426]">{sec.title}</h3>
                    <p>{sec.content}</p>
                  </div>
                ))}

                <div className="p-5 rounded-2xl bg-[#F6F8FC] border border-slate-200 text-xs space-y-2">
                  <div className="font-semibold text-[#071426] flex items-center gap-2">
                    <Cookie className="w-4 h-4 text-[#0284C7]" />
                    <span>{LEGAL_CONTENT.cookiePolicy.title}</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{LEGAL_CONTENT.cookiePolicy.text}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-semibold text-[#0284C7] font-mono">
                  Reference: TERMS-GEN-2026
                </span>
                <h2 className="text-2xl font-bold text-[#071426] mt-1">Website Terms & Conditions</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Last Updated: {LEGAL_CONTENT.termsConditions.lastUpdated}
                </p>
              </div>

              <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
                {LEGAL_CONTENT.termsConditions.sections.map((sec, i) => (
                  <div key={i} className="space-y-2">
                    <h3 className="text-base font-bold text-[#071426]">{sec.title}</h3>
                    <p>{sec.content}</p>
                  </div>
                ))}

                <div className="p-5 rounded-2xl bg-[#F6F8FC] border border-slate-200 text-xs text-slate-600">
                  <strong className="text-[#071426]">Jurisdiction Note: </strong>
                  These terms are governed by applicable principles of contract law for international independent services. Local statutory provisions may require local counsel review in specific operating jurisdictions.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'disclaimer' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4">
                <span className="text-xs font-semibold text-[#0284C7] font-mono">
                  Reference: DISC-RECRUIT-2026
                </span>
                <h2 className="text-2xl font-bold text-[#071426] mt-1">
                  Recruitment & Application Disclaimer
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Official Corporate Advisory</p>
              </div>

              <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
                <p>{LEGAL_CONTENT.recruitmentDisclaimer.text}</p>

                <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-xs space-y-2">
                  <div className="font-bold text-sm text-amber-900 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-700" />
                    <span>Notice Regarding AverPay & Official Communications</span>
                  </div>
                  <p className="leading-relaxed text-amber-900">
                    Averon Workforce Inc. uses AverPay as its exclusive internal platform for contractor milestone settlements. The company does not conduct transactions via third-party consumer transfer apps, gift cards, or cryptocurrency. Verify that correspondence originates from our official administration address.
                  </p>
                </div>

                <div className="pt-2 text-xs text-slate-500">
                  Direct concerns or reports to:{' '}
                  <a
                    href={`mailto:${CORPORATE_INFO.officialGeneralEmail}`}
                    className="text-[#0284C7] underline font-medium"
                  >
                    {CORPORATE_INFO.officialGeneralEmail}
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl bg-white border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div>
            Questions regarding our policies? Contact{' '}
            <span className="font-semibold text-[#071426]">
              {CORPORATE_INFO.officialGeneralEmail}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 bg-[#071426] hover:bg-[#0B1B36] text-white font-semibold text-xs rounded-xl whitespace-nowrap"
            >
              Submit Legal Inquiry
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="px-5 py-2.5 bg-[#F6F8FC] hover:bg-slate-200 text-slate-700 border border-slate-300 font-semibold text-xs rounded-xl whitespace-nowrap"
            >
              Corporate Home
            </button>
            <button
              onClick={() => onNavigate('join')}
              className="px-5 py-2.5 bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold text-xs rounded-xl whitespace-nowrap"
            >
              Join Workforce
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
