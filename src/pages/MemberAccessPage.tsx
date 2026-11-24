import React from 'react';
import { PageId } from '../types';
import { CORPORATE_INFO } from '../data/corporateContent';
import { Lock, Mail } from 'lucide-react';

interface MemberAccessPageProps {
  onNavigate: (page: PageId) => void;
}

export const MemberAccessPage: React.FC<MemberAccessPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 lg:space-y-20 py-14">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 border-b border-slate-200 pb-10">
          <div className="text-xs font-semibold tracking-[0.14em] text-[#0284C7]">
            Approved Contractor Access
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071426] tracking-tight">
            Member Access & AverPay Orientation
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
            Averon Workforce Inc. issues private AverPay credentials directly to approved freelance members so contractor payment profiles remain secure and verified.
          </p>
        </div>
      </section>

      {/* 2. Gateway Card (Zero External URL) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto p-8 sm:p-12 rounded-3xl bg-[#071426] text-white border border-white/10 space-y-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-6 gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src={CORPORATE_INFO.images.averpayLogo}
                alt="AverPay Official Emblem"
                className="w-12 h-12 rounded-xl object-contain ring-1 ring-white/15 bg-[#040B16] shrink-0 p-1"
              />
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-sky-400">
                  Dedicated Internal Payment Platform
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white">AverPay Member Access</h2>
              </div>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-sky-300 shrink-0">
              <Lock className="w-5 h-5" />
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm text-slate-300 leading-relaxed">
              AverPay was created exclusively for freelance specialists working with Averon Workforce Inc. To protect member security and prevent unauthorized registration, portal access is not publicly open.
            </p>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-xs sm:text-sm text-slate-200 leading-relaxed">
              Direct sign-in instructions and personal AverPay credentials are sent exclusively within your official onboarding documentation once your application has been approved.
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              onClick={() => onNavigate('averpay')}
              className="px-6 py-3 text-xs font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors whitespace-nowrap"
            >
              How AverPay Works
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
            >
              Request Member Support
            </button>
          </div>
        </div>
      </section>

      {/* 3. Guidance Columns */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-white border border-slate-200 space-y-4">
            <h3 className="text-xl font-bold text-[#071426]">Instructions for Approved Members</h3>
            <ol className="space-y-3 text-xs sm:text-sm text-slate-600 list-decimal pl-5 leading-relaxed">
              <li>Locate the private onboarding email issued by Averon Workforce Inc. upon profile approval.</li>
              <li>Use your assigned member identifier and verified email address to authenticate inside AverPay.</li>
              <li>Verify your payout receiving details before accepting milestone project assignments.</li>
              <li>Monitor milestone sign-offs, pending settlement batches, and historical payout confirmations.</li>
            </ol>
          </div>

          <div className="p-8 sm:p-10 rounded-2xl bg-white border border-slate-200 space-y-4">
            <h3 className="text-xl font-bold text-[#071426]">Awaiting Administrative Approval?</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              If you recently submitted an application, your background details are currently being reviewed by our recruitment coordinators.
            </p>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              AverPay credentials are provisioned only after formal onboarding approval to maintain compliance and protect contractor accounts.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('join')}
                className="text-xs font-semibold text-[#0284C7] hover:text-[#071426] underline underline-offset-4"
              >
                Review Application Form →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Support & Bottom Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 space-y-4">
          <h3 className="text-lg font-bold text-[#071426]">Need Account or Onboarding Assistance?</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            If you are an approved member requiring credential recovery, verification help, or AverPay profile updates, contact our corporate administration desk.
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${CORPORATE_INFO.officialGeneralEmail}?subject=Member%20Access%20Support%20Inquiry`}
              className="px-5 py-3 bg-[#071426] hover:bg-[#0B1B36] text-white text-xs font-semibold rounded-xl inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-sky-400" />
              <span>Email {CORPORATE_INFO.officialGeneralEmail}</span>
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 bg-[#F6F8FC] hover:bg-slate-200 text-[#071426] border border-slate-300 text-xs font-semibold rounded-xl"
            >
              Contact Form
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="px-5 py-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 text-xs font-semibold rounded-xl"
            >
              Corporate Home
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
