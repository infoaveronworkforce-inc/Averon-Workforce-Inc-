import React from 'react';
import { PageId } from '../types';
import { CORPORATE_INFO, LEADERSHIP_TEAM } from '../data/corporateContent';
import { Target, Compass, Users } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 lg:space-y-20 py-14">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 border-b border-slate-200 pb-10">
          <div className="text-xs font-semibold tracking-[0.14em] text-[#0284C7]">
            About Our Company
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071426] tracking-tight">
            About {CORPORATE_INFO.companyName}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
            Averon Workforce Inc. is a corporate workforce services and online freelance recruitment company connecting independent specialists with structured commercial opportunities across global digital sectors.
          </p>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 sm:p-10 rounded-3xl bg-[#071426] text-white border border-white/10 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-sky-400">
              <Target className="w-5 h-5" />
            </div>
            <div className="text-xs font-semibold tracking-[0.12em] text-sky-400">Our Mission</div>
            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              Structured Connection & Responsible Management
            </h2>
            <p className="text-base text-slate-300 leading-relaxed pt-3 border-t border-white/10">
              "{CORPORATE_INFO.mission}"
            </p>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-white text-[#071426] border border-slate-200 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#F6F8FC] border border-slate-200 flex items-center justify-center text-[#0284C7]">
              <Compass className="w-5 h-5" />
            </div>
            <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">Our Vision</div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#071426] leading-snug">
              International Standards & Sustainable Workflows
            </h2>
            <p className="text-base text-slate-600 leading-relaxed pt-3 border-t border-slate-100">
              "{CORPORATE_INFO.vision}"
            </p>
          </div>
        </div>
      </section>

      {/* 3. Business Model */}
      <section className="bg-white py-18 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-2.5">
            <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
              Operating Blueprint
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071426]">
              Our Business Model & Workforce Architecture
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Independent contracting often suffers from fragmented requirements and unpredictable payment outcomes. Averon Workforce Inc. introduces clear scoping, human supervision, and structured disbursement into every engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: '01. Intake',
                title: 'Commercial Scoping',
                desc: 'Partner with enterprise originators to format initiatives into crisp, milestone-based assignments.',
              },
              {
                num: '02. Screening',
                title: 'Professional Vetting',
                desc: 'Evaluate independent specialists on verified skills and domain experience before matching.',
              },
              {
                num: '03. Support',
                title: 'Coordinated Execution',
                desc: 'Designated supervisors guide delivery, review quality milestones, and certify AverPay payout releases.',
              },
            ].map((item) => (
              <div key={item.num} className="p-7 bg-[#F6F8FC] rounded-2xl border border-slate-200 space-y-2.5">
                <div className="text-xs font-bold text-[#0284C7] tabular-nums">{item.num}</div>
                <h3 className="text-lg font-bold text-[#071426]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Approach & Human Focus */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
              Workforce Standards
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071426]">
              Respectful Recruitment & Clear Project Coordination
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We treat independent contractors as skilled partners in a well-run professional network rather than anonymous gig workers.
            </p>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              <div className="py-4">
                <h3 className="text-base font-bold text-[#071426]">Merit-Based Assessment</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Network admission is based purely on verified skills, work history, and professional diligence.
                </p>
              </div>
              <div className="py-4">
                <h3 className="text-base font-bold text-[#071426]">Direct Assignment Model</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Active briefs are matched directly to eligible specialists—no speculative bidding required.
                </p>
              </div>
              <div className="py-4">
                <h3 className="text-base font-bold text-[#071426]">Protected Settlement Coordination</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  Approved project completions route directly to AverPay for verified contractor disbursement.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl photo-frame border border-slate-200 aspect-[4/3] animate-image-reveal">
              <img
                src={CORPORATE_INFO.images.collaboration}
                alt="Independent specialist working from a modern workspace"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Company Leadership & Staff Members */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
            <Users className="w-4 h-4" />
            <span>Leadership & Team</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#071426] tracking-tight">
            Meet the People Behind Averon Workforce Inc.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Our leadership directors and workforce coordinators oversee corporate governance, candidate vetting, and operational milestone supervision.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEADERSHIP_TEAM.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl border border-slate-200 interactive-card overflow-hidden flex flex-col"
            >
              <div className="aspect-square photo-frame bg-slate-100">
                <img
                  src={member.image}
                  alt={`${member.name} - ${member.role}`}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>

              <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  {member.badge && (
                    <div className="text-xs font-medium text-[#0284C7]">
                      {member.badge}
                    </div>
                  )}
                  <h3 className="text-base font-bold text-[#071426] mt-0.5">
                    {member.name}
                  </h3>
                  <div className="text-xs font-medium text-slate-500 mt-0.5">
                    {member.role}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed mt-3">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-3 mt-3 border-t border-slate-100 text-[11px] text-slate-500 flex items-center justify-between">
                  <span>{CORPORATE_INFO.companyName}</span>
                  <span>Leadership</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-600 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-semibold text-[#071426] block">Direct Inquiries with Our Coordinators</span>
            <span>Questions regarding corporate governance, recruitment, or workforce operations?</span>
          </div>
          <a
            href={`mailto:${CORPORATE_INFO.officialGeneralEmail}`}
            className="px-5 py-2.5 bg-[#071426] hover:bg-[#0B1B36] text-white text-xs font-semibold rounded-xl shrink-0 transition-colors"
          >
            Email Administration
          </a>
        </div>
      </section>

      {/* 6. Bottom Navigation Banner */}
      <section className="bg-[#071426] text-white py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-bold text-white">Explore Project Opportunities</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              See how Averon evaluates, coordinates, and settles commercial engagements across 7 structured stages.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('projects')}
              className="px-5 py-3 text-xs font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors whitespace-nowrap"
            >
              View Projects & Stages
            </button>
            <button
              onClick={() => onNavigate('join')}
              className="px-5 py-3 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
            >
              Join Our Workforce
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
