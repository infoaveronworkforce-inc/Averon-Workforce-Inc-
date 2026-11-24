import React from 'react';
import { PageId } from '../types';
import { CORPORATE_INFO } from '../data/corporateContent';
import { Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleLink = (page: PageId) => {
    onNavigate(page);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-[#061124] border-t border-white/10 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Company Profile */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src={CORPORATE_INFO.images.logoRound}
                alt="Averon Workforce Inc. Official Logo"
                className="w-12 h-12 rounded-full object-cover ring-1 ring-sky-400/35 bg-[#040B16]"
              />
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white tracking-tight">
                  {CORPORATE_INFO.companyName}
                </span>
                <span className="text-xs text-sky-400 font-medium">
                  Freelance Recruitment & Workforce Management
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Connecting qualified independent specialists with commercial project opportunities through structured vetting, coordination, and dedicated AverPay settlement workflows.
            </p>
            <div className="pt-2 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <a
                  href={`mailto:${CORPORATE_INFO.officialGeneralEmail}`}
                  className="hover:text-white transition-colors underline decoration-slate-700 underline-offset-4"
                >
                  {CORPORATE_INFO.officialGeneralEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Workforce Operations */}
          <div className="space-y-3">
            <div className="text-xs font-semibold tracking-wider text-slate-400">
              Workforce
            </div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  onClick={() => handleLink('about')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  About Our Company
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('services')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('projects')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  Projects & Opportunities
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('join')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  Join Our Workforce
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Member Facilities & AverPay */}
          <div className="space-y-3">
            <div className="text-xs font-semibold tracking-wider text-slate-400">
              Member Services
            </div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  onClick={() => handleLink('averpay')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  AverPay Platform
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('member-access')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  Member Access Portal
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('faq')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  Frequently Asked Questions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('contact')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  Contact Administration
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Legal & Governance */}
          <div className="space-y-3">
            <div className="text-xs font-semibold tracking-wider text-slate-400">
              Governance
            </div>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  onClick={() => handleLink('privacy')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('terms')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('disclaimer')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  Recruitment Disclaimer
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLink('admin')}
                  className="hover:text-sky-300 transition-colors text-left"
                >
                  Submissions Desk
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {CORPORATE_INFO.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-slate-400">
            <span>Corporate Governance</span>
            <span aria-hidden="true">·</span>
            <span>Independent Contractor Coordination</span>
            <span aria-hidden="true">·</span>
            <span>AverPay Settlement System</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
