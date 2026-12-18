import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

export interface SEOOptions {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  breadcrumbs?: BreadcrumbSchemaItem[];
  softwareApp?: {
    name: string;
    description: string;
    category: string;
  };
  article?: {
    headline: string;
    description: string;
    datePublished: string;
    inLanguage: string;
    image?: string;
  };
  webPage?: {
    name: string;
    description: string;
  };
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function useSEO({
  title,
  description,
  path,
  ogType = 'website',
  breadcrumbs,
  softwareApp,
  article,
  webPage,
}: SEOOptions) {
  useEffect(() => {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_CONFIG.domain}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = title;
    upsertCanonical(canonicalUrl);

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.name);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const existingDynamicScripts = document.querySelectorAll('script[data-rajfitbox-ld="true"]');
    existingDynamicScripts.forEach((node) => node.remove());

    const schemas: Record<string, unknown>[] = [];

    if (webPage) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: webPage.name,
        description: webPage.description,
        url: canonicalUrl,
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.domain,
        },
      });
    }

    if (breadcrumbs && breadcrumbs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${SITE_CONFIG.domain}${crumb.path === '/' ? '/' : crumb.path}`,
        })),
      });
    }

    if (softwareApp) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: softwareApp.name,
        applicationCategory: 'HealthApplication',
        applicationSubCategory: softwareApp.category,
        operatingSystem: 'All',
        url: canonicalUrl,
        description: softwareApp.description,
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.network,
        },
      });
    }

    if (article) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.headline,
        description: article.description,
        datePublished: article.datePublished,
        dateModified: article.datePublished,
        inLanguage: article.inLanguage,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.network,
        },
        ...(article.image ? { image: `${SITE_CONFIG.domain}${article.image}` } : {}),
      });
    }

    schemas.forEach((schemaObj) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.dataset.rajfitboxLd = 'true';
      script.textContent = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });

    return () => {
      document.querySelectorAll('script[data-rajfitbox-ld="true"]').forEach((node) => node.remove());
    };
  }, [title, description, path, ogType, breadcrumbs, softwareApp, article, webPage]);
}
