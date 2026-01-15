
import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  author?: string;
}

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  image = 'https://example.com/default-og.webp',
  url = window.location.href,
  type = 'website',
  publishedTime,
  modifiedTime,
  author
}) => {
  const siteName = 'القناص الرياضي';
  const fullTitle = `${title} | ${siteName}`;

  useEffect(() => {
    // Update Document Title
    document.title = fullTitle;

    // Helper to update meta tags
    const updateMeta = (name: string, value: string, isProperty = false) => {
      let el = document.querySelector(isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        if (isProperty) el.setAttribute('property', name);
        else el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    // Standard Meta Tags
    updateMeta('description', description);
    
    // Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    // Open Graph
    updateMeta('og:locale', 'ar', true);
    updateMeta('og:type', type, true);
    updateMeta('og:title', fullTitle, true);
    updateMeta('og:description', description, true);
    updateMeta('og:url', url, true);
    updateMeta('og:site_name', siteName, true);
    updateMeta('og:image', image, true);

    if (type === 'article' && publishedTime) {
      updateMeta('article:published_time', publishedTime, true);
      if (modifiedTime) updateMeta('article:modified_time', modifiedTime, true);
    }

    // Twitter
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', fullTitle);
    updateMeta('twitter:description', description);
    updateMeta('twitter:image', image);

    // Structured Data (JSON-LD)
    const existingScript = document.getElementById('json-ld-seo');
    if (existingScript) existingScript.remove();

    const schema: any = {
      "@context": "https://schema.org",
      "@type": type === 'article' ? "NewsArticle" : "WebSite",
      "headline": title,
      "description": description,
      "image": [image],
      "url": url,
    };

    if (type === 'article') {
      schema.datePublished = publishedTime;
      schema.dateModified = modifiedTime || publishedTime;
      schema.author = [{
        "@type": "Person",
        "name": author || "هيئة التحرير",
        "url": url
      }];
      schema.publisher = {
        "@type": "Organization",
        "name": siteName,
        "logo": {
          "@type": "ImageObject",
          "url": "https://example.com/logo.png"
        }
      };
    }

    const script = document.createElement('script');
    script.id = 'json-ld-seo';
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      // Cleanup script on unmount
      const scriptToRemove = document.getElementById('json-ld-seo');
      if (scriptToRemove) scriptToRemove.remove();
    };
  }, [title, description, image, url, type, publishedTime, modifiedTime, author]);

  return null; // This component manages head, renders nothing to body
};

export default SEO;
