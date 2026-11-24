import { PageId } from '../types';
import { CORPORATE_INFO, FAQ_DATA } from './corporateContent';

export interface PageSeoConfig {
  title: string;
  description: string;
  robots: 'index, follow' | 'noindex, nofollow';
  ogType: 'website' | 'article';
  schemaType: 'WebPage' | 'AboutPage' | 'ContactPage' | 'FAQPage' | 'CollectionPage';
}

export const SEO_BY_PAGE: Record<PageId, PageSeoConfig> = {
  home: {
    title: 'Averon Workforce Inc. – Global Freelance Recruitment',
    description:
      'Connect with structured commercial projects through Averon Workforce Inc., a global freelance recruitment and project coordination company.',
    robots: 'index, follow',
    ogType: 'website',
    schemaType: 'WebPage',
  },
  about: {
    title: 'About Averon Workforce Inc. – Leadership & Mission',
    description:
      'Meet CEO Henry Bridge and the Averon Workforce Inc. leadership team driving transparent freelance recruitment and workforce coordination.',
    robots: 'index, follow',
    ogType: 'website',
    schemaType: 'AboutPage',
  },
  services: {
    title: 'Workforce Services & Coordination | Averon Workforce Inc.',
    description:
      'Explore online freelance recruitment, talent sourcing, onboarding, project supervision, and AverPay coordination at Averon Workforce Inc.',
    robots: 'index, follow',
    ogType: 'website',
    schemaType: 'CollectionPage',
  },
  projects: {
    title: 'Projects & 7 Operational Stages | Averon Workforce Inc.',
    description:
      'Discover how Averon Workforce Inc. scopes, matches, supervises, and settles commercial freelance assignments across seven structured stages.',
    robots: 'index, follow',
    ogType: 'website',
    schemaType: 'CollectionPage',
  },
  join: {
    title: 'Join Our Workforce – Freelance Application | Averon',
    description:
      'Apply online to join the Averon Workforce Inc. freelance talent pool. Submit your CV, discipline, and background for coordinator review.',
    robots: 'index, follow',
    ogType: 'website',
    schemaType: 'WebPage',
  },
  averpay: {
    title: 'AverPay Contractor Payments | Averon Workforce Inc.',
    description:
      'Learn how AverPay handles verified milestone settlement, disbursement records, and contractor payout support for Averon Workforce Inc.',
    robots: 'index, follow',
    ogType: 'website',
    schemaType: 'WebPage',
  },
  'member-access': {
    title: 'Member Access & AverPay Orientation | Averon Workforce',
    description:
      'Review private AverPay access guidelines, credential onboarding steps, and support resources for approved Averon Workforce contractors.',
    robots: 'index, follow',
    ogType: 'website',
    schemaType: 'WebPage',
  },
  contact: {
    title: 'Contact Averon Workforce Inc. – Corporate & Recruitment',
    description:
      'Reach Averon Workforce Inc. corporate administration or the freelance recruitment division directly and log official inquiries online.',
    robots: 'index, follow',
    ogType: 'website',
    schemaType: 'ContactPage',
  },
  faq: {
    title: 'Frequently Asked Questions | Averon Workforce Inc.',
    description:
      'Find clear answers about freelance applications, direct project assignment, quality review, and AverPay settlements at Averon Workforce.',
    robots: 'index, follow',
    ogType: 'website',
    schemaType: 'FAQPage',
  },
  privacy: {
    title: 'Privacy Policy & Data Governance | Averon Workforce Inc.',
    description:
      'Read how Averon Workforce Inc. collects, protects, and processes applicant and independent contractor data with transparency.',
    robots: 'index, follow',
    ogType: 'article',
    schemaType: 'WebPage',
  },
  terms: {
    title: 'Terms & Contractor Conditions | Averon Workforce Inc.',
    description:
      'Review the Terms and Conditions governing independent contractor status, project confidentiality, and AverPay settlement policies.',
    robots: 'index, follow',
    ogType: 'article',
    schemaType: 'WebPage',
  },
  disclaimer: {
    title: 'Recruitment & Cookie Disclaimer | Averon Workforce Inc.',
    description:
      'Important recruitment notices, equal-opportunity policies, and essential cookie information for Averon Workforce Inc. applicants.',
    robots: 'index, follow',
    ogType: 'article',
    schemaType: 'WebPage',
  },
  admin: {
    title: 'Administration Submissions Desk | Averon Workforce Inc.',
    description:
      'Protected administrative review portal for Averon Workforce Inc. coordinators managing incoming applications and inquiries.',
    robots: 'noindex, nofollow',
    ogType: 'website',
    schemaType: 'WebPage',
  },
};

export function buildPageStructuredData(page: PageId, canonicalUrl: string): Record<string, unknown> {
  const seo = SEO_BY_PAGE[page] || SEO_BY_PAGE.home;

  if (page === 'faq') {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      name: seo.title,
      description: seo.description,
      url: canonicalUrl,
      mainEntity: FAQ_DATA.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': seo.schemaType,
    name: seo.title,
    description: seo.description,
    url: canonicalUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: CORPORATE_INFO.companyName,
      url: typeof window !== 'undefined' ? window.location.origin : 'https://averonworkforce.com',
    },
  };
}
