import { LandingPageClient } from '@/components/LandingPageClient';
import { CONTACT_INFO, SERVICES } from '@/lib/agency-data';
import { getSiteUrl } from '@/lib/site-url';

export default function HomePage() {
  const siteOrigin = getSiteUrl().origin;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Creative Monk',
    url: CONTACT_INFO.websiteUrl,
    logo: `${siteOrigin}/assets/logo-cm-light.png`,
    image: `${siteOrigin}/assets/logo-cm-light.png`,
    description:
      'Creative strategies, branding, web development, SEO, and performance marketing agency based in Chandigarh / Zirakpur, India.',
    telephone: '+91-94634-45566',
    email: CONTACT_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Office 11-12, 9th Floor, Sushma Infinium',
      addressLocality: 'Zirakpur',
      addressRegion: 'Punjab',
      postalCode: '140603',
      addressCountry: 'IN',
    },
    areaServed: ['Chandigarh', 'Mohali', 'Panchkula', 'Zirakpur', 'India'],
    sameAs: [
      'https://www.instagram.com/thecreativemonk/',
      'https://www.facebook.com/thecreativemonk/',
      'https://www.youtube.com/@thecreativemonk',
      CONTACT_INFO.googleProfileUrl,
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.4',
      bestRating: '5',
      worstRating: '1',
      ratingCount: '33',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Marketing & Branding Services',
      itemListElement: SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <LandingPageClient />
    </>
  );
}
