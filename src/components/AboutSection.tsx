import {ArrowUpRight, Code2, MapPin, Sparkle} from 'lucide-react';
import portrait from '../assets/images/hero-portrait.png';
import {developerProfile, heroMetrics} from '../data/portfolioData';
import {SocialLinks} from './SocialLinks';

const highlights = [
  'I build websites and apps, from the first interface to deployment.',
  'I provide on-site IT support in Malda and remote help with software and website issues.',
];

export function AboutSection() {
  const experience = heroMetrics[0];

  return (
    <section id="about" aria-labelledby="about-title" className="bg-raised">
      <div className="content-shell grid gap-6 py-12 sm:grid-cols-2 md:grid-cols-[1.15fr_minmax(0,0.8fr)_1.15fr] lg:gap-10 lg:py-16">
        <div className="flex flex-col items-start justify-between gap-6">
          <div>
            <h2 id="about-title" className="text-4xl font-normal tracking-[-0.045em]">About me</h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              I&rsquo;m {developerProfile.name}, an independent software developer helping businesses build and maintain their digital tools.
            </p>
          </div>
          <div className="grid gap-3">
            <p className="inline-flex items-center gap-2 text-xs leading-relaxed text-muted">
              <MapPin size={14} aria-hidden="true" />
              {developerProfile.location}
            </p>
            <SocialLinks />
          </div>
        </div>

        <div className="flex flex-col rounded-lg bg-canvas p-4">
          <span className="grid size-11 place-items-center rounded-full bg-raised text-foreground">
            <Code2 size={20} aria-hidden="true" />
          </span>
          <p className="mt-3 text-4xl font-light leading-none tracking-[-0.055em] sm:text-5xl">{experience.value}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">{experience.label}</p>
          <div className="relative mt-6 aspect-[5/6] overflow-hidden rounded-md bg-raised">
            <img
              src={portrait}
              alt={developerProfile.name}
              width={1254}
              height={1254}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-7 sm:col-span-2 sm:grid sm:grid-cols-[auto_1fr] sm:items-center md:col-span-1 md:flex md:items-start">
          <a href="#contact" aria-label={'Contact ' + developerProfile.name} className="group relative block w-32 overflow-hidden rounded-md bg-foreground/15 sm:w-36 md:self-center">
            <img src={portrait} alt="" width={1254} height={1254} loading="lazy" className="aspect-[5/4] w-full object-cover object-top" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-9 place-items-center rounded-full bg-brand text-white transition-transform motion-safe:group-hover:-translate-y-1">
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </span>
          </a>

          <ul className="grid gap-4 md:gap-5">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                  <Sparkle size={13} aria-hidden="true" />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
