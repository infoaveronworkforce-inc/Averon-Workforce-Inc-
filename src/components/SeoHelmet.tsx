import React, { useEffect } from 'react';
import { PageId } from '../types';
import { SEO_BY_PAGE, buildPageStructuredData } from '../data/seoMetadata';

interface SeoHelmetProps {
  page: PageId;
}

function upsertMetaTag(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLdScript(id: string, data: Record<string, unknown>) {
  let script = document.head.querySelector(`script#${id}`) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export const SeoHelmet: React.FC<SeoHelmetProps> = ({ page }) => {
  useEffect(() => {
    const seo = SEO_BY_PAGE[page] || SEO_BY_PAGE.home;
    const baseUrl = window.location.origin + window.location.pathname;
    const canonicalUrl = page === 'home' ? baseUrl : `${baseUrl}#${page}`;
    const absoluteLogoUrl = `${window.location.origin}/logo.png`;

    // Document title
    document.title = seo.title;

    // Standard SEO meta tags
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'robots', seo.robots);
    upsertCanonicalLink(canonicalUrl);

    // OpenGraph meta tags
    upsertMetaTag('property', 'og:type', seo.ogType);
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', absoluteLogoUrl);

    // Twitter / X card meta tags
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', absoluteLogoUrl);

    // Dynamic per-page Schema.org JSON-LD
    upsertJsonLdScript('dynamic-page-jsonld', buildPageStructuredData(page, canonicalUrl));
  }, [page]);

  return null;
};
