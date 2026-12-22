// Arama motorları için sayfa etiketleri ve işletme verisi. Derlemede <head> içine yazılır.
import { EMAIL, LOGO, MAPS, SERVICES, SITE } from './content';

const NAME = 'Uzerman Mühendislik A.Ş.';
const TITLE = 'İzmit Kombi, Klima ve Mekanik Tesisat | Uzerman Mühendislik';
const DESCRIPTION =
  'İzmit ve Kocaeli’de kombi, klima, VRF, yerden ısıtma, yangın ve mekanik tesisat: keşif, proje, montaj ve servis. 2011’den beri Uzerman Mühendislik.';
const IMAGE = `${SITE}wp-content/uploads/2026/07/Iklimlendirme.webp`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'HVACBusiness',
      '@id': `${SITE}#organization`,
      name: NAME,
      url: SITE,
      logo: LOGO,
      image: IMAGE,
      telephone: '+90 262 332 09 08',
      email: EMAIL,
      foundingDate: '2011',
      hasMap: MAPS,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Çarşı Yapı AVM E/21 Blok, Sanayi Mah. Kozalı Sok. No:10',
        addressLocality: 'İzmit',
        addressRegion: 'Kocaeli',
        addressCountry: 'TR'
      },
      areaServed: { '@type': 'AdministrativeArea', name: 'Kocaeli' },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Hizmetler',
        itemListElement: SERVICES.map(s => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.name, description: s.text, url: s.href }
        }))
      },
      sameAs: [
        'https://www.facebook.com/uzermanmuhendislik',
        'https://www.instagram.com/uzermanmuhendislik_kombi_klima/',
        'https://www.linkedin.com/company/uzerman-mühendislik-a-ş/'
      ]
    },
    { '@type': 'WebSite', '@id': `${SITE}#website`, url: SITE, name: NAME, inLanguage: 'tr', publisher: { '@id': `${SITE}#organization` } },
    {
      '@type': 'WebPage', '@id': SITE, url: SITE, name: TITLE, description: DESCRIPTION, inLanguage: 'tr',
      isPartOf: { '@id': `${SITE}#website` }, about: { '@id': `${SITE}#organization` }, primaryImageOfPage: IMAGE
    }
  ]
};

const meta = (key: 'name' | 'property', id: string, content: string) => `<meta ${key}="${id}" content="${content}" />`;

export const headTags = [
  `<link rel="canonical" href="${SITE}" />`,
  meta('property', 'og:locale', 'tr_TR'),
  meta('property', 'og:type', 'website'),
  meta('property', 'og:site_name', NAME),
  meta('property', 'og:title', TITLE),
  meta('property', 'og:description', DESCRIPTION),
  meta('property', 'og:url', SITE),
  meta('property', 'og:image', IMAGE),
  meta('property', 'og:image:width', '1300'),
  meta('property', 'og:image:height', '732'),
  meta('name', 'twitter:card', 'summary_large_image'),
  `<script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll('<', '\\u003c')}</script>`
].join('\n    ');
