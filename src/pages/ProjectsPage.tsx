import React, { useState } from 'react';
import { PageId } from '../types';
import { CORPORATE_INFO, OPERATIONAL_STAGES } from '../data/corporateContent';
import { CheckCircle2 } from 'lucide-react';

interface ProjectsPageProps {
  onNavigate: (page: PageId) => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  const [activeStage, setActiveStage] = useState<number>(1);

  const categories = [
    {
      title: 'Digital Content & Technical Documentation',
      scope: 'Technical documentation, structured content moderation, localization review, and domain-specific writing.',
      requirements: 'Proven writing portfolio, adherence to editorial standards, and linguistic proficiency.',
    },
    {
      title: 'Data Operations & Research Curation',
      scope: 'Structured data extraction, qualitative research synthesis, market indexing, and dataset verification.',
      requirements: 'Analytical precision, spreadsheet/database fluency, and verifiable research methodology.',
    },
    {
      title: 'Software Quality Assurance & Usability Testing',
      scope: 'Functional test execution, bug reporting, UX journey validation, and device compatibility audits.',
      requirements: 'Systematic testing methodology, clear bug reproduction documentation, and technical literacy.',
    },
    {
      title: 'Operational Support & Workforce Coordination',
      scope: 'Milestone tracking, communication facilitation, document verification, and administrative coordination.',
      requirements: 'Strong organizational abilities, schedule management, and proactive communication skills.',
    },
  ];

  return (
    <div className="space-y-16 lg:space-y-20 py-14">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 border-b border-slate-200 pb-10">
          <div className="text-xs font-semibold tracking-[0.14em] text-[#0284C7]">
            Workforce Operations & Pipeline
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071426] tracking-tight">
            Projects & Opportunities
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
            How Averon Workforce Inc. sources, scopes, matches, and supervises commercial deliverables across our 7-stage operational lifecycle.
          </p>
        </div>
      </section>

      {/* 2. Direct Assignment Policy & Brief Review Visual */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 flex flex-col justify-center space-y-4">
            <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
              Opportunity Distribution Policy
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071426]">
              Direct Matching to Vetted Talent Pools
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Averon Workforce Inc. does not post speculative public job ads. Client briefs are scoped internally and matched directly with administratively approved members whose expertise fits deliverable parameters.
            </p>
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100">
              <div>
                <div className="text-xs font-bold text-[#071426]">Verified Scope Documents</div>
                <p className="text-xs text-slate-600 mt-1">
                  Each engagement begins with written deliverables, review rubrics, and target due dates.
                </p>
              </div>
              <div>
                <div className="text-xs font-bold text-[#071426]">Zero Public Competition</div>
                <p className="text-xs text-slate-600 mt-1">
                  Approved members receive curated assignment briefs tailored to their discipline.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[260px] rounded-3xl photo-frame border border-slate-200 aspect-[4/3] animate-image-reveal">
              <img
                src={CORPORATE_INFO.images.projectsReview}
                alt="Project coordinator reviewing milestone schedules with specialist"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. The 7 Operational Stages */}
      <section className="bg-white py-18 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
              The Averon Lifecycle
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071426]">
              The 7 Operational Stages
            </h2>
            <p className="text-sm text-slate-600">
              Every engagement moves through an audited sequence from commercial intake to AverPay settlement.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {OPERATIONAL_STAGES.map((stg) => (
              <button
                key={stg.number}
                onClick={() => setActiveStage(stg.number)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors border ${
                  activeStage === stg.number
                    ? 'bg-[#071426] text-white border-[#071426]'
                    : 'bg-[#F6F8FC] text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                <span className="tabular-nums">Stage {stg.number}</span>
                <span className="hidden sm:inline">: {stg.title}</span>
              </button>
            ))}
          </div>

          {(() => {
            const current = OPERATIONAL_STAGES.find((s) => s.number === activeStage) || OPERATIONAL_STAGES[0];
            return (
              <div
                key={current.number}
                className="animate-page-fade p-8 sm:p-10 rounded-3xl bg-[#F6F8FC] border border-slate-200 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4">
                  <div>
                    <div className="text-xs font-semibold text-[#0284C7] tabular-nums">
                      Operational Stage {current.number} of 7 · Audited Procedure
                    </div>
                    <h3 className="text-2xl font-bold text-[#071426] mt-1">{current.title}</h3>
                  </div>
                </div>

                <p className="text-base text-slate-700 leading-relaxed max-w-3xl">
                  {current.description}
                </p>

                <div className="pt-2 space-y-3">
                  <div className="text-xs font-semibold text-slate-500">
                    Stage Protocols & Deliverables
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {current.operationalDetails.map((detail, idx) => (
                      <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 space-y-1">
                        <span className="text-xs font-bold text-[#0284C7] tabular-nums">Protocol 0{idx + 1}</span>
                        <p className="text-xs text-slate-700 leading-relaxed">{detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {current.number === 7 && (
                  <div className="p-5 rounded-2xl bg-[#071426] text-white text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-white/10">
                    <div>
                      <strong className="text-sky-400">Exclusive AverPay Settlement: </strong>
                      Disbursements for certified milestones are processed through Averon Workforce Inc.'s dedicated AverPay platform.
                    </div>
                    <button
                      onClick={() => onNavigate('averpay')}
                      className="px-5 py-2.5 bg-sky-400 hover:bg-sky-300 text-[#071426] font-semibold text-xs rounded-xl whitespace-nowrap shrink-0"
                    >
                      How AverPay Works
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </section>

      {/* 4. Active Disciplines */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
            Workforce Domains
          </div>
          <h2 className="text-2xl font-bold text-[#071426]">
            Project Categories & Talent Streams
          </h2>
          <p className="text-sm text-slate-600">
            Approved contractors operate across specialized commercial disciplines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-white border border-slate-200 interactive-card space-y-3">
              <span className="text-xs font-bold text-[#0284C7] tabular-nums">Stream 0{idx + 1}</span>
              <h3 className="text-lg font-bold text-[#071426]">{cat.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{cat.scope}</p>
              <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                <strong className="text-[#071426] font-semibold">Core Requirements: </strong>
                {cat.requirements}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Eligibility & Procedures */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-white border border-slate-200 space-y-4">
            <h3 className="text-xl font-bold text-[#071426]">Member Eligibility Requirements</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span>Verified professional identity and legal capacity for independent contractor agreements.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span>Demonstrated domain expertise and portfolio documentation.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span>Reliable internet connectivity and secure workstation environment.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span>Adherence to milestone timelines and client confidentiality standards.</span>
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-slate-200 space-y-4">
            <h3 className="text-xl font-bold text-[#071426]">Assignment & Review Procedures</h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span>Briefs specify clear deliverable rubrics, compensation, and milestone due dates upfront.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span>Members choose freely whether to accept or decline incoming assignment offers.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span>Quality review teams evaluate submissions objectively against brief standards.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                <span>Certified deliverables route straight into AverPay for scheduled settlement.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Banner */}
      <section className="bg-[#071426] text-white py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-bold text-white">Apply to Enter the Workforce Pool</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Complete the membership application to have your qualifications reviewed by our coordinators.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('join')}
              className="px-5 py-3 text-xs font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors whitespace-nowrap"
            >
              Start Application
            </button>
            <button
              onClick={() => onNavigate('faq')}
              className="px-5 py-3 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
            >
              Project FAQs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
