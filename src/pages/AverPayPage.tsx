import React from 'react';
import { PageId } from '../types';
import { CORPORATE_INFO } from '../data/corporateContent';
import { AlertCircle, ShieldCheck } from 'lucide-react';

interface AverPayPageProps {
  onNavigate: (page: PageId) => void;
}

export const AverPayPage: React.FC<AverPayPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 lg:space-y-20 py-14">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4 border-b border-slate-200 pb-10">
          <div className="text-xs font-semibold tracking-[0.14em] text-[#0284C7]">
            Payment Operations & Settlement
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071426] tracking-tight">
            AverPay — Dedicated Member Payment Platform
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
            AverPay is the official payment platform created specifically for freelance professionals working with Averon Workforce Inc., handling milestone payout execution and settlement records for approved contractors.
          </p>
          <div className="pt-3 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('member-access')}
              className="px-6 py-3 text-xs font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-xl transition-colors whitespace-nowrap"
            >
              Member Access Guide
            </button>
            <button
              onClick={() => onNavigate('join')}
              className="px-6 py-3 text-xs font-semibold text-[#071426] bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-colors whitespace-nowrap"
            >
              Apply to Join Workforce
            </button>
          </div>
        </div>
      </section>

      {/* 2. Organizational Responsibility Division */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#071426] text-white border border-white/10 space-y-8">
          <div className="space-y-1 border-b border-white/10 pb-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 tracking-[0.12em]">
              <ShieldCheck className="w-4 h-4" />
              <span>Unified Corporate Ecosystem</span>
            </div>
            <h2 className="text-2xl font-bold text-white">
              Clear Division of Operational Roles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={CORPORATE_INFO.images.logoRound}
                  alt="Averon Workforce Inc. Official Logo"
                  className="w-11 h-11 rounded-full object-cover bg-[#040B16] ring-1 ring-white/20 shrink-0"
                />
                <div>
                  <div className="text-xs font-semibold text-sky-400">Operations & Talent</div>
                  <h3 className="text-xl font-bold text-white">Averon Workforce Inc.</h3>
                </div>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 pt-3 border-t border-white/10">
                <li>• Official recruitment, candidate vetting, and onboarding</li>
                <li>• Commercial project intake and brief assignment</li>
                <li>• Workforce supervision and deliverable review</li>
                <li>• Milestone quality certification for payment authorization</li>
              </ul>
            </div>

            <div className="p-8 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={CORPORATE_INFO.images.averpayLogo}
                  alt="AverPay Official Emblem"
                  className="w-11 h-11 rounded-xl object-contain bg-[#040B16] ring-1 ring-white/20 shrink-0 p-1"
                />
                <div>
                  <div className="text-xs font-semibold text-sky-400">Exclusive Freelancer Settlements</div>
                  <h3 className="text-xl font-bold text-white">AverPay Platform</h3>
                </div>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 pt-3 border-t border-white/10">
                <li>• Exclusive disbursement system for Averon freelancers</li>
                <li>• Processing approved milestone payouts and schedules</li>
                <li>• Automated payment status notifications for members</li>
                <li>• Detailed contractor disbursement statement history</li>
              </ul>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#040B16] border border-white/10 text-xs text-slate-300 flex items-start gap-3">
            <AlertCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong className="text-white">Platform Notice: </strong> AverPay operates exclusively as the internal payment coordination platform of Averon Workforce Inc. Access credentials are issued privately to approved contractors upon onboarding completion.
            </p>
          </div>
        </div>
      </section>

      {/* 3. How AverPay Supports Contractors */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
              Platform Capabilities
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071426]">
              Designed Around Timely Freelancer Settlements
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Once your assigned project milestone receives formal quality sign-off from Averon coordinators, AverPay automatically manages settlement queuing and contractor notifications.
            </p>

            <div className="space-y-4">
              {[
                {
                  title: 'Timestamped Status Notifications',
                  desc: 'Receive clear updates when milestones move from quality review to queued and completed disbursement.',
                },
                {
                  title: 'Centralized Earnings Statements',
                  desc: 'Approved members maintain an auditable log of pending authorizations and completed payouts.',
                },
                {
                  title: 'Dedicated Administration Support',
                  desc: 'Integrated assistance through Averon Workforce Inc. for payout account updates or verification questions.',
                },
              ].map((feat) => (
                <div key={feat.title} className="p-5 rounded-2xl bg-white border border-slate-200">
                  <h3 className="text-base font-bold text-[#071426]">{feat.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl photo-frame border border-slate-200 aspect-[16/10] animate-image-reveal">
              <img
                src={CORPORATE_INFO.images.averpayDesk}
                alt="AverPay Contractor Disbursement Overview"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Bottom Navigation Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-xl font-bold text-[#071426]">Ready to Work with Averon Workforce Inc.?</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              AverPay credentials are assigned automatically upon completing contractor recruitment and administrative onboarding.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('member-access')}
              className="px-5 py-3 text-xs font-semibold text-slate-700 bg-[#F6F8FC] hover:bg-slate-200 border border-slate-300 rounded-xl transition-colors whitespace-nowrap"
            >
              Member Portal Guide
            </button>
            <button
              onClick={() => onNavigate('join')}
              className="px-5 py-3 text-xs font-semibold text-white bg-[#071426] hover:bg-[#0B1B36] rounded-xl transition-colors whitespace-nowrap"
            >
              Apply to Join Workforce
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
