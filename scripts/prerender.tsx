import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {renderToString} from 'react-dom/server';
import App from '../src/App';
import {businessLocation, localServices} from '../src/data/localServices';
import {developerProfile} from '../src/data/portfolioData';
import {sectionRoutes} from '../src/sectionRoutes';

const url = developerProfile.portfolioUrl;
const personId = `${url}#person`;
const businessId = `${url}#business`;
const serviceDistrict = {
  '@type': 'AdministrativeArea',
  name: businessLocation.district,
  containedInPlace: {'@type': 'AdministrativeArea', name: businessLocation.region},
};
const nearbyServiceArea = {
  '@type': 'Place',
  name: businessLocation.nearbyServiceArea,
  containedInPlace: serviceDistrict,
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
      sameAs: [developerProfile.githubUrl, developerProfile.linkedinUrl, developerProfile.upworkUrl],
    },
    {
      '@type': 'WebSite',
      '@id': `${url}#website`,
      url,
      name: developerProfile.name,
      alternateName: 'MDev',
      inLanguage: 'en-IN',
      publisher: {'@id': businessId},
    },
    {
      '@type': 'LocalBusiness',
      '@id': businessId,
      name: developerProfile.name,
      url,
      founder: {'@id': personId},
      telephone: developerProfile.phone.replaceAll(' ', ''),
      email: developerProfile.email,
      address: {
        '@type': 'PostalAddress',
        addressRegion: businessLocation.region,
        addressCountry: businessLocation.country,
      },
      areaServed: serviceDistrict,
    },
    ...localServices.map((service) => ({
      '@type': 'Service',
      '@id': `${url}#${service.id}`,
      url: `${url}#contact`,
      name: service.title,
      serviceType: service.title,
      description: service.description,
      provider: {'@id': businessId},
      ...(service.id === 'software-development' && {areaServed: [serviceDistrict, nearbyServiceArea]}),
      ...(service.id === 'doorstep-support'
        ? {areaServed: serviceDistrict}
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
await Promise.all(Object.keys(sectionRoutes).filter((path) => path !== '/').map(async (path) => {
  const routeDirectory = new URL(`.${path}/`, file);
  await mkdir(routeDirectory, {recursive: true});
  await writeFile(new URL('index.html', routeDirectory), html);
}));
