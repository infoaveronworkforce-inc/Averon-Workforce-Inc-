import React from 'react';
import { PageId } from '../types';
import { CORE_SERVICES, CORPORATE_INFO } from '../data/corporateContent';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 lg:space-y-20 py-14">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 border-b border-slate-200 pb-10">
          <div className="text-xs font-semibold tracking-[0.14em] text-[#0284C7]">
            Workforce Capabilities
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071426] tracking-tight">
            Workforce Services & Coordination
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
            Structured workforce management connecting independent specialists with discrete, milestone-driven commercial projects across global sectors.
          </p>
        </div>
      </section>

      {/* 2. Featured Operational Coordination Showcase & Notice */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="relative rounded-3xl photo-frame border border-slate-200 aspect-[16/9] max-h-[440px] w-full animate-image-reveal bg-[#071426]">
          <img
            src={CORPORATE_INFO.images.servicesCoordination}
            alt="Averon Workforce project coordinators collaborating on milestone schedules"
            className="w-full h-full object-cover animate-ken-burns"
            referrerPolicy="no-referrer"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061124]/85 via-[#061124]/25 to-transparent flex items-end p-6 sm:p-10">
            <div className="max-w-2xl text-white space-y-1.5">
              <div className="text-xs font-semibold tracking-[0.12em] text-sky-400">
                End-to-End Supervision
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Coordinated Workforce Delivery Across Every Time Zone
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                From candidate credential verification and commercial project scoping to quality sign-off and AverPay settlement authorization.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 flex items-start gap-3.5">
          <AlertCircle className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong className="font-semibold text-[#071426]">Operational Notice: </strong>
            Averon Workforce Inc. operates as a workforce services coordinator. The company does not guarantee employment, fixed project allocations, or predetermined earnings. Assignments depend on commercial demand, member qualifications, and operational fit.
          </div>
        </div>
      </section>

      {/* 3. Services List (Zero AverPay External URL) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {CORE_SERVICES.map((service) => (
          <div
            key={service.id}
            className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 interactive-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-semibold text-[#0284C7] tabular-nums">
                {service.number}. Averon Workforce Capability
              </div>

              <h2 className="text-2xl font-bold text-[#071426]">{service.title}</h2>

              <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                {service.shortSummary}
              </p>

              <p className="text-sm text-slate-600 leading-relaxed">
                {service.description}
              </p>

              {service.id === 'payment-coordination' && (
                <div className="p-5 rounded-2xl bg-[#071426] text-white text-xs space-y-1.5 mt-4 border border-white/10">
                  <div className="font-bold text-sky-400 text-sm">Dedicated AverPay Settlement System</div>
                  <p className="text-slate-300 leading-relaxed">
                    Disbursements are processed exclusively through AverPay, the dedicated payment platform developed for Averon Workforce Inc. freelancers. Access details are supplied during member onboarding.
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-5 bg-[#F6F8FC] p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-3.5">
              <div className="text-xs font-semibold text-slate-500">
                Key Deliverables & Protocols
              </div>
              <ul className="space-y-2.5">
                {service.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* 4. Action Banner */}
      <section className="bg-[#071426] text-white py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-bold text-white">Ready to Put Your Skills to Work?</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Submit your background details to be evaluated by our recruitment coordinators for upcoming commercial engagements.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('join')}
              className="px-5 py-3 text-xs font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors whitespace-nowrap"
            >
              Apply for Membership
            </button>
            <button
              onClick={() => onNavigate('projects')}
              className="px-5 py-3 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
            >
              Explore Project Stages
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
