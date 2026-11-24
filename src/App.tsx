/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SeoHelmet } from './components/SeoHelmet';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { JoinPage } from './pages/JoinPage';
import { AverPayPage } from './pages/AverPayPage';
import { MemberAccessPage } from './pages/MemberAccessPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { LegalPage } from './pages/LegalPage';
import { AdminPage } from './pages/AdminPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = [
        'home',
        'about',
        'services',
        'projects',
        'join',
        'averpay',
        'member-access',
        'contact',
        'faq',
        'privacy',
        'terms',
        'disclaimer',
        'admin',
      ];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      } else {
        setCurrentPage('home');
      }
      window.scrollTo(0, 0);
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo(0, 0);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigateTo} />;
      case 'about':
        return <AboutPage onNavigate={navigateTo} />;
      case 'services':
        return <ServicesPage onNavigate={navigateTo} />;
      case 'projects':
        return <ProjectsPage onNavigate={navigateTo} />;
      case 'join':
        return <JoinPage onNavigate={navigateTo} />;
      case 'averpay':
        return <AverPayPage onNavigate={navigateTo} />;
      case 'member-access':
        return <MemberAccessPage onNavigate={navigateTo} />;
      case 'contact':
        return <ContactPage onNavigate={navigateTo} />;
      case 'faq':
        return <FAQPage onNavigate={navigateTo} />;
      case 'privacy':
        return <LegalPage initialTab="privacy" onNavigate={navigateTo} />;
      case 'terms':
        return <LegalPage initialTab="terms" onNavigate={navigateTo} />;
      case 'disclaimer':
        return <LegalPage initialTab="disclaimer" onNavigate={navigateTo} />;
      case 'admin':
        return <AdminPage onNavigate={navigateTo} />;
      default:
        return <HomePage onNavigate={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-[#0B172A]">
      <SeoHelmet page={currentPage} />
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main className="flex-1">
        <div key={currentPage} className="animate-page-fade">
          {renderCurrentPage()}
        </div>
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
