import {Code2, Headphones, MapPin, Phone} from 'lucide-react';
import {businessLocation, localFaq, localServices} from '../data/localServices';
import {developerProfile} from '../data/portfolioData';
import {HighlightText} from './HighlightText';

const serviceIcons = [Code2, MapPin, Headphones];

export function LocalServicesSection() {
  return (
    <section id="local-services" aria-labelledby="local-services-title" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <h2 id="local-services-title" className="text-3xl font-bold tracking-tight text-bone sm:text-4xl">
        Software development and <HighlightText variant="marker">IT support in Chanchal</HighlightText>
      </h2>
      <div className="mt-7 grid gap-4 md:grid-cols-3">
        {localServices.map((service, index) => {
          const Icon = serviceIcons[index];
          return (
            <article key={service.id} id={service.id} className="flex flex-col items-start rounded-xl border border-bone/15 bg-clay-surface p-5 sm:p-6">
              <Icon className="h-6 w-6 text-acid" aria-hidden="true" />
              <h3 className="mt-3 text-xl font-bold text-bone">{service.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-bone/90">{service.description}</p>
              <a href={service.href} className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-acid px-4 py-2 text-sm font-semibold text-ink hover:bg-acid-soft">
                {service.action}
              </a>
            </article>
          );
        })}
      </div>
      <section aria-labelledby="coverage-title" className="mt-5 rounded-xl border border-bone/15 bg-clay-surface p-5 sm:p-6">
        <h3 id="coverage-title" className="text-xl font-bold text-bone">Service coverage</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-bone/90">
          Based in {businessLocation.locality}, {businessLocation.district}, {businessLocation.region}, India {businessLocation.postalCode}.
          {' '}Doorstep visits in Chanchal are by appointment. If you are in a nearby area of Malda district, call or message with your PIN code to check whether a visit is available. Development and technical assistance are also available remotely.
        </p>
        <a href={`tel:${developerProfile.phone.replaceAll(' ', '')}`} className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-acid hover:underline">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {developerProfile.phone}
        </a>
      </section>
    </section>
  );
}

export function LocalFaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-6xl px-6 pb-10 pt-16 sm:pt-20">
      <h2 id="faq-title" className="text-3xl font-bold tracking-tight text-bone sm:text-4xl">Frequently asked questions</h2>
      <div className="mt-6 grid gap-3">
        {localFaq.map(({question, answer}) => (
          <details key={question} className="rounded-lg border border-bone/15 bg-clay-surface px-5">
            <summary className="cursor-pointer py-3 font-semibold text-bone hover:text-acid">{question}</summary>
            <p className="max-w-3xl pb-4 text-sm leading-relaxed text-bone/90">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
