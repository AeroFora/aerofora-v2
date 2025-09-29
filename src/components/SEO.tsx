import { Helmet } from 'react-helmet-async';

export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  noIndex?: boolean;
  structuredData?: object;
}

const defaultSEO = {
  title: 'AeroFora - The Post-Tool Business OS',
  description: 'Transform your business operations with AeroFora\'s AI-powered platform. Eliminate tool complexity, reduce costs, and streamline workflows with natural language control.',
  keywords: 'business automation, AI platform, workflow management, business tools, productivity software, enterprise AI',
  image: '/aerofora-logo.png',
  url: 'https://aerofora.com',
  type: 'website' as const,
};

// Update your existing SEO component with this enhanced structured data
const enhancedBusinessStructuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "AeroFora",
  "description": "The first post-tool business operating system that replaces entire software stacks with conversational AI agents",
  "url": "https://aerofora.com",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "offers": [
    {
      "@type": "Offer",
      "name": "Solopreneur Plan",
      "price": "199",
      "priceCurrency": "USD",
      "billingIncrement": "Monthly",
      "category": "AI Business Operating System for Individual Consultants"
    },
    {
      "@type": "Offer", 
      "name": "Growing Business Plan",
      "price": "399",
      "priceCurrency": "USD",
      "billingIncrement": "Monthly",
      "category": "AI Business Operating System for Small Agencies"
    },
    {
      "@type": "Offer",
      "name": "Agency Plan", 
      "price": "799",
      "priceCurrency": "USD",
      "billingIncrement": "Monthly",
      "category": "AI Business Operating System for Professional Service Companies"
    }
  ],
  "provider": {
    "@type": "Organization",
    "name": "AeroFora",
    "url": "https://aerofora.com",
    "description": "Pioneer of post-tool business operations"
  },
  "featureList": [
    "CEO Agent with business intelligence and natural language control",
    "Client Management Agent that replaces CRM software entirely", 
    "Project Delivery Agent for task and timeline management",
    "Communication Agent for email marketing and client outreach",
    "Finance Agent for invoicing and financial reporting",
    "Cross-agent intelligence that eliminates data silos",
    "Tool stack replacement for service-based businesses",
    "Conversational business management through AI agents",
    "Post-tool era business automation platform"
  ],
  "audience": {
    "@type": "Audience",
    "audienceType": "Service-based businesses, consultants, freelancers, digital agencies, professional service providers"
  },
  "usageInfo": "Replace traditional business software stack with AI agents. Manage clients, projects, marketing, and finances through natural conversation.",
  "benefits": [
    "50-75% cost reduction compared to traditional tool stacks",
    "Eliminate data silos and integration maintenance",
    "Natural language control for all business functions", 
    "Cross-agent intelligence and context sharing",
    "Zero tool switching and learning curves"
  ]
};

export default function SEO({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  noIndex = false,
  structuredData
}: SEOProps) {
  const seoTitle = title ? `${title} | AeroFora` : defaultSEO.title;
  const seoDescription = description || defaultSEO.description;
  const seoKeywords = keywords || defaultSEO.keywords;
  const seoImage = image || defaultSEO.image;
  const seoUrl = url || defaultSEO.url;
  const finalStructuredData = structuredData || enhancedBusinessStructuredData;

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{seoTitle}</title>
      <meta name="description" content={seoDescription} />
      <meta name="keywords" content={seoKeywords} />
      <link rel="canonical" href={seoUrl} />
      
      {/* Robots */}
      {noIndex && <meta name="robots" content="noindex,nofollow" />}
      
      {/* Open Graph */}
      <meta property="og:title" content={seoTitle} />
      <meta property="og:description" content={seoDescription} />
      <meta property="og:image" content={seoImage} />
      <meta property="og:url" content={seoUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="AeroFora" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seoTitle} />
      <meta name="twitter:description" content={seoDescription} />
      <meta name="twitter:image" content={seoImage} />
      
      {/* Additional Meta Tags */}
      <meta name="author" content="AeroFora" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(finalStructuredData)}
      </script>
    </Helmet>
  );
}