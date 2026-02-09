import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { websiteData } from '../config/websiteData';

const SEOHead = ({ 
  title, 
  description, 
  image, 
  article, 
  service,
  canonical 
}) => {
  const location = useLocation();
  const currentUrl = `${websiteData.seo.siteUrl}${location.pathname}`;
  const canonicalUrl = canonical || currentUrl;
  
  const seo = {
    title: title || websiteData.seo.defaultTitle,
    description: description || websiteData.seo.defaultDescription,
    image: image || `${websiteData.seo.siteUrl}${websiteData.seo.ogImage}`,
    url: currentUrl,
    siteName: websiteData.company.name,
    keywords: websiteData.seo.keywords,
    locale: websiteData.seo.locale,
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Open Graph */}
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:site_name" content={seo.siteName} />
      <meta property="og:type" content={article ? "article" : "website"} />
      <meta property="og:locale" content={seo.locale} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={websiteData.seo.twitterHandle} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
      
      {/* Additional Meta */}
      <meta name="author" content={websiteData.company.name} />
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "DentalClinic",
          "name": websiteData.company.name,
          "description": seo.description,
          "url": websiteData.seo.siteUrl,
          "logo": `${websiteData.seo.siteUrl}/logo.png`,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": websiteData.company.address,
            "addressLocality": "Lagos",
            "addressRegion": "Lagos",
            "addressCountry": "NG"
          },
          "telephone": websiteData.company.phone,
          "email": websiteData.company.email,
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              "opens": "08:00",
              "closes": "18:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": "Saturday",
              "opens": "09:00",
              "closes": "16:00"
            }
          ],
          "priceRange": "₦₦₦",
          "image": seo.image,
          "sameAs": Object.values(websiteData.social)
        })}
      </script>
      
      {/* Service-specific structured data */}
      {service && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": service.title,
            "description": service.description,
            "provider": {
              "@type": "DentalClinic",
              "name": websiteData.company.name
            },
            "areaServed": {
              "@type": "State",
              "name": "Lagos"
            },
            "offers": {
              "@type": "Offer",
              "price": service.price,
              "priceCurrency": "NGN"
            }
          })}
        </script>
      )}
      
      {/* Breadcrumb Structured Data */}
      {location.pathname !== '/' && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": websiteData.seo.siteUrl
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": location.pathname.split('/')[1].charAt(0).toUpperCase() + location.pathname.split('/')[1].slice(1),
                "item": currentUrl
              }
            ]
          })}
        </script>
      )}
    </Helmet>
  );
};

export default SEOHead;