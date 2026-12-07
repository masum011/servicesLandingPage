import {readFile, writeFile} from 'node:fs/promises';
import {renderToString} from 'react-dom/server';
import App from '../src/App';
import {businessLocation, localServices} from '../src/data/localServices';
import {developerProfile} from '../src/data/portfolioData';

const url = developerProfile.portfolioUrl;
const personId = `${url}#person`;
const businessId = `${url}#business`;
const chanchal = {
  '@type': 'Place',
  name: businessLocation.locality,
  containedInPlace: {'@type': 'AdministrativeArea', name: `${businessLocation.district}, ${businessLocation.region}`},
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: developerProfile.name,
      url,
      jobTitle: 'Software Developer & Technical Support Service Provider',
      sameAs: [developerProfile.githubUrl, developerProfile.linkedinUrl],
    },
    {
      '@type': 'WebSite',
      '@id': `${url}#website`,
      url,
      name: developerProfile.name,
      alternateName: ['TechCare Portfolio', 'MDev'],
      inLanguage: 'en-IN',
      publisher: {'@id': businessId},
    },
    {
      '@type': 'LocalBusiness',
      '@id': businessId,
      name: developerProfile.name,
      url,
      founder: {'@id': personId},
      logo: new URL('/assets/brand/techcare-icon-512.png', url).href,
      telephone: developerProfile.phone.replaceAll(' ', ''),
      email: developerProfile.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: businessLocation.locality,
        addressRegion: businessLocation.region,
        postalCode: businessLocation.postalCode,
        addressCountry: businessLocation.country,
      },
      areaServed: chanchal,
    },
    ...localServices.map((service) => ({
      '@type': 'Service',
      '@id': `${url}#${service.id}`,
      url: `${url}#${service.id}`,
      name: service.title,
      serviceType: service.title,
      description: service.description,
      provider: {'@id': businessId},
      ...(service.id === 'doorstep-support'
        ? {areaServed: chanchal}
        : {availableChannel: {'@type': 'ServiceChannel', serviceUrl: `${url}#contact`}}),
    })),
  ],
};

const file = new URL('../dist/index.html', import.meta.url);
const template = await readFile(file, 'utf8');
const root = '<div id="root"></div>';
const schema = '<!-- structured-data -->';
if (!template.includes(root) || !template.includes(schema)) {
  throw new Error('Prerender placeholders are missing from dist/index.html');
}

const json = JSON.stringify(structuredData).replaceAll('<', '\\u003c');
const html = template
  .replace(root, () => `<div id="root">${renderToString(<App />)}</div>`)
  .replace(schema, () => `<script type="application/ld+json">${json}</script>`);
await writeFile(file, html);
