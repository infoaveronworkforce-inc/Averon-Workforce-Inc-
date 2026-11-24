import React from 'react';
import { PageId } from '../types';
import { CORPORATE_INFO, FAQ_DATA } from '../data/corporateContent';
import { ProfessionalInsightsSection } from '../components/ProfessionalInsightsSection';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const previewFaqs = FAQ_DATA.slice(0, 4);

  return (
    <div className="space-y-20 lg:space-y-24 pb-20">
      {/* 1. Executive Midnight Hero Harmonized with Official Crest */}
      <section className="relative bg-[#071426] text-white border-b border-white/10 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(14, 165, 233, 0.35), transparent 50%), radial-gradient(circle at 15% 85%, rgba(2, 132, 199, 0.25), transparent 45%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-22 lg:py-26">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            {/* Left Column: Focal Typography & Single Primary Action */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="text-xs font-semibold tracking-[0.14em] text-sky-400">
                Workforce Services · Project Coordination
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-[1.12]">
                Connecting Talent. Coordinating Opportunities. Building a Global Workforce.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {CORPORATE_INFO.subTagline}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onNavigate('join')}
                  className="px-6 py-3.5 text-sm font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  <span>Apply to Join Workforce</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('projects')}
                  className="px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
                >
                  Explore Opportunities
                </button>
                <button
                  onClick={() => onNavigate('about')}
                  className="px-4 py-3.5 text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap"
                >
                  About Averon
                </button>
              </div>
            </div>

            {/* Right Column: Human Workforce Photography */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[280px] rounded-2xl photo-frame border border-white/15 bg-[#0A1B36] animate-image-reveal">
                <img
                  src={CORPORATE_INFO.images.hero}
                  alt="Averon Workforce Inc. diverse professionals collaborating in a bright studio"
                  className="w-full h-full object-cover animate-ken-burns"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061124]/90 via-[#061124]/25 to-transparent flex items-end p-6">
                  <div className="text-xs text-white space-y-1">
                    <div className="font-semibold text-sm">Real human support, clear scope</div>
                    <p className="text-slate-200">
                      Structured project briefs and dedicated coordinators from intake to milestone sign-off.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Operational Strip Beneath Hero */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">Structured Online Intake</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Every application is reviewed individually by recruitment coordinators against active domain standards.
              </p>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">Verified Milestone Settlement</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Approved project deliverables are transmitted directly to AverPay for scheduled contractor payouts.
              </p>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-semibold text-white">Full Schedule Autonomy</div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Members operate independently and choose only the project briefs that match their availability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Value Architecture */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
              Why Choose Averon
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071426] tracking-tight">
              A Structured Alternative to Unpredictable Freelancing
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We replace guesswork, ambiguous deliverables, and chasing invoices with an organized operational framework built for independent specialists.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 p-7 sm:p-8 rounded-2xl bg-white border border-slate-200 interactive-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="text-xs font-semibold text-[#0284C7] tabular-nums">01. Direct Assignment Model</div>
                <h3 className="text-xl font-bold text-[#071426]">Zero Unpaid Bidding Wars</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Stop spending unpaid hours writing speculative pitches. Once approved, relevant commercial briefs are matched directly to your verified profile.
                </p>
              </div>
              <button
                onClick={() => onNavigate('projects')}
                className="px-5 py-2.5 text-xs font-semibold text-[#071426] bg-[#F6F8FC] hover:bg-slate-200/70 border border-slate-300 rounded-lg transition-colors shrink-0 whitespace-nowrap"
              >
                See Matching Flow
              </button>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-slate-200 interactive-card space-y-2.5">
              <div className="text-xs font-semibold text-[#0284C7] tabular-nums">02. Human Supervision</div>
              <h3 className="text-lg font-bold text-[#071426]">Dedicated Project Coordinators</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Work with named project coordinators who provide objective milestone rubrics and prompt guidance throughout delivery.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-white border border-slate-200 interactive-card space-y-2.5">
              <div className="text-xs font-semibold text-[#0284C7] tabular-nums">03. Exclusive Disbursal</div>
              <h3 className="text-lg font-bold text-[#071426]">Seamless AverPay Settlement</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Milestone certifications route automatically into AverPay, our custom payment platform built specifically for Averon freelancers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Transparent 4-Step Member Journey */}
      <section className="bg-white border-y border-slate-200 py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
                Transparent Workflow
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#071426]">
                How Your Journey with Averon Works
              </h2>
              <p className="text-sm text-slate-600">
                Respectful of your time from application intake through milestone settlement.
              </p>
            </div>
            <button
              onClick={() => onNavigate('projects')}
              className="text-sm font-semibold text-[#0284C7] hover:text-[#071426] inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>View All 7 Operational Stages</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Online Application',
                desc: 'Submit your background details, core discipline, and portfolio summary online.',
              },
              {
                step: '02',
                title: 'Coordinator Evaluation',
                desc: 'Recruitment staff carefully review your experience against commercial requirements.',
              },
              {
                step: '03',
                title: 'Direct Project Briefs',
                desc: 'Receive scoped assignment invitations with transparent milestone schedules.',
              },
              {
                step: '04',
                title: 'AverPay Settlement',
                desc: 'Verified milestone completion authorizes contractor payment inside AverPay.',
              },
            ].map((item) => (
              <div key={item.step} className="p-6 rounded-2xl bg-[#F6F8FC] border border-slate-200 interactive-card space-y-2.5">
                <div className="text-xs font-bold text-[#0284C7] tabular-nums">Step {item.step}</div>
                <h3 className="text-base font-bold text-[#071426]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Candid Coordination Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
              Workforce Coordination
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#071426]">
              Human Support Behind Every Deliverable
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Independent contracting works best when expectations are clear. Our coordinators align commercial goals upfront so you can focus on quality execution.
            </p>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              <div className="py-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-[#071426]">Direct Coordinator Communication</div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Dedicated channels for technical questions, feedback, and smooth deliverable handoffs.
                  </p>
                </div>
              </div>
              <div className="py-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-[#071426]">Documented Acceptance Criteria</div>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Objective review standards ensure predictable sign-offs without shifting expectations.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl photo-frame border border-slate-200 aspect-[4/3] animate-image-reveal">
              <img
                src={CORPORATE_INFO.images.boardroom}
                alt="Professionals reviewing commercial project schedules together"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Professional Insights — Verified Freelancer Testimonials */}
      <ProfessionalInsightsSection onNavigate={onNavigate} />

      {/* 6. AverPay Platform Integration (Zero External URL) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#071426] text-white rounded-3xl p-8 sm:p-14 border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="rounded-2xl photo-frame border border-white/10 aspect-[16/10] animate-image-reveal">
                <img
                  src={CORPORATE_INFO.images.averpayDesk}
                  alt="Modern desk displaying AverPay payment settlement confirmation"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={CORPORATE_INFO.images.averpayLogo}
                  alt="AverPay Official Emblem"
                  className="w-10 h-10 rounded-xl object-contain bg-[#040B16] ring-1 ring-white/15 p-1 shrink-0"
                />
                <div className="text-xs font-semibold tracking-[0.12em] text-sky-400">
                  Dedicated Contractor Payment System
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Built Exclusively for Averon Freelancers: AverPay
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                AverPay is the official payment platform developed specifically for contractors working with Averon Workforce Inc. Access is provisioned privately for approved workforce members upon onboarding.
              </p>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 space-y-2">
                <div className="font-semibold text-white">Unified Operational Responsibility</div>
                <p>
                  <strong className="text-white">Averon Workforce Inc.</strong> directs talent onboarding, commercial scoping, and deliverable quality sign-off.
                </p>
                <p>
                  <strong className="text-white">AverPay</strong> executes verified milestone payouts, disbursal statements, and contractor payment support.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate('averpay')}
                  className="px-5 py-3 text-xs font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors whitespace-nowrap"
                >
                  How AverPay Works
                </button>
                <button
                  onClick={() => onNavigate('member-access')}
                  className="px-5 py-3 text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
                >
                  Member Access Guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
          <div className="max-w-xl space-y-2">
            <div className="text-xs font-semibold tracking-[0.12em] text-[#0284C7]">
              Common Questions
            </div>
            <h2 className="text-2xl font-bold text-[#071426]">
              Essential Guidance Before Applying
            </h2>
          </div>
          <button
            onClick={() => onNavigate('faq')}
            className="text-sm font-semibold text-[#0284C7] hover:text-[#071426] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Browse Full FAQ</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {previewFaqs.map((faq) => (
            <div
              key={faq.id}
              className="p-6 bg-white rounded-2xl border border-slate-200 space-y-2"
            >
              <h3 className="text-base font-bold text-[#071426]">{faq.question}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Final Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-10 sm:p-14 bg-[#0B1B36] text-white rounded-3xl border border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-semibold tracking-[0.12em] text-sky-400">
              Join the Network
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Take the Next Step in Your Independent Career
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Submit your background details online for review by our recruitment coordinators.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              onClick={() => onNavigate('join')}
              className="px-6 py-3.5 text-sm font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors whitespace-nowrap"
            >
              Submit Your Application
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors whitespace-nowrap"
            >
              Contact Administration
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
