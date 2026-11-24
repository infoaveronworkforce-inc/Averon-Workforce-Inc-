import React, { useState } from 'react';
import { PageId } from '../types';
import { FAQ_DATA } from '../data/corporateContent';
import { Search, ChevronDown, HelpCircle } from 'lucide-react';

interface FAQPageProps {
  onNavigate: (page: PageId) => void;
}

export const FAQPage: React.FC<FAQPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'faq-1': true,
    'faq-3': true,
    'faq-8': true,
  });

  const categories = ['All', 'General', 'Recruitment', 'Projects', 'AverPay & Payments', 'Administration'];

  const toggleAccordion = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-16 lg:space-y-20 py-14">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 border-b border-slate-200 pb-10">
          <div className="text-xs font-semibold tracking-[0.14em] text-[#0284C7]">
            Knowledge Base & Answers
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071426] tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed pt-1">
            Detailed guidance covering Averon Workforce Inc. recruitment, commercial project coordination, and AverPay contractor settlements.
          </p>
        </div>
      </section>

      {/* 2. Search & Category Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="max-w-xl relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g., AverPay, recruitment, review, projects)..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors border ${
                selectedCategory === cat
                  ? 'bg-[#071426] text-white border-[#071426]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 3. FAQ Accordions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = !!openIds[faq.id];
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl bg-white border border-slate-200 overflow-hidden"
                >
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-6 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="space-y-1">
                      <span className="text-xs text-[#0284C7] font-semibold block">
                        {faq.category}
                      </span>
                      <h2 className="text-base sm:text-lg font-bold text-[#071426]">{faq.question}</h2>
                    </div>
                    <div
                      className={`w-8 h-8 rounded-full bg-[#F6F8FC] flex items-center justify-center text-slate-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0284C7]' : ''
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-7 pt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-[#F6F8FC]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="p-10 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
              <HelpCircle className="w-8 h-8 text-slate-400 mx-auto" />
              <div className="text-base font-bold text-[#071426]">No matching questions found</div>
              <p className="text-xs text-slate-500">
                Try different keywords or reset your active filter.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-[#0284C7] underline"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-[#071426] text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl font-bold text-white">Have Additional Questions?</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Our administrative staff can assist with specific inquiries about opportunities or company procedures.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 text-xs font-semibold text-[#071426] bg-sky-400 hover:bg-sky-300 rounded-xl transition-colors whitespace-nowrap"
            >
              Contact Administration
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
