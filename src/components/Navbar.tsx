import React, { useState } from 'react';
import { PageId } from '../types';
import { Menu, X, ChevronRight } from 'lucide-react';
import { CORPORATE_INFO } from '../data/corporateContent';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'projects', label: 'Projects' },
    { id: 'averpay', label: 'AverPay' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#071426]/95 backdrop-blur-md border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-18">
          {/* Zone 1: Official Crest + Single-line Brand Wordmark */}
          <button
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 text-left focus:outline-none group whitespace-nowrap shrink-0"
            aria-label="Averon Workforce Inc. Home"
          >
            <img
              src={CORPORATE_INFO.images.logoRound}
              alt="Averon Workforce Inc. Official Logo"
              className="w-10 h-10 rounded-full object-cover ring-1 ring-sky-400/40 bg-[#040B16] shrink-0"
            />
            <span className="text-base font-bold tracking-tight text-white group-hover:text-sky-300 transition-colors whitespace-nowrap shrink-0">
              {CORPORATE_INFO.companyName}
            </span>
          </button>

          {/* Zone 2: Clean Single-line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <button
              onClick={() => handleLinkClick('home')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                currentPage === 'home'
                  ? 'text-white border-sky-400 font-semibold'
                  : 'text-slate-300 border-transparent hover:text-white hover:border-white/30'
              }`}
            >
              Home
            </button>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  currentPage === link.id
                    ? 'text-white border-sky-400 font-semibold'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-white/30'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Focused Primary CTA + Member Access */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleLinkClick('member-access')}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                currentPage === 'member-access'
                  ? 'bg-white/15 text-white border border-white/25'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              }`}
            >
              Member Portal
            </button>
            <button
              onClick={() => handleLinkClick('join')}
              className="px-4 py-2 text-xs font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Apply to Join
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-200 hover:text-white rounded-lg hover:bg-white/10 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A192F] border-b border-white/10 px-5 pt-3 pb-6 space-y-1.5">
          <button
            onClick={() => handleLinkClick('home')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
              currentPage === 'home'
                ? 'text-sky-300 bg-white/10 font-semibold'
                : 'text-slate-200 hover:bg-white/5'
            }`}
          >
            <span>Home</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium flex items-center justify-between ${
                currentPage === link.id
                  ? 'text-sky-300 bg-white/10 font-semibold'
                  : 'text-slate-200 hover:bg-white/5'
              }`}
            >
              <span>{link.label}</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          ))}
          <div className="pt-3 border-t border-white/10 space-y-2">
            <button
              onClick={() => handleLinkClick('join')}
              className="w-full text-center px-4 py-2.5 bg-sky-400 text-[#071426] rounded-lg text-sm font-semibold"
            >
              Apply to Join Workforce
            </button>
            <button
              onClick={() => handleLinkClick('member-access')}
              className="w-full text-center px-4 py-2.5 bg-white/10 text-white rounded-lg text-sm font-medium"
            >
              AverPay Member Portal
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
