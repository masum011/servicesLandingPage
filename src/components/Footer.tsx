import {ArrowUpRight} from 'lucide-react';
import {developerProfile} from '../data/portfolioData';
import {SocialLinks} from './SocialLinks';

const links = [
  {label: 'Home', href: '#top'},
  {label: 'About', href: '#about'},
  {label: 'Work', href: '#projects'},
  {label: 'FAQ', href: '#faq'},
  {label: 'Contact', href: '#contact'},
];

export function Footer() {
  return (
    <footer>
      <div className="bg-raised">
        <div className="content-shell py-14 text-center sm:py-20">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] font-normal leading-tight tracking-[-0.05em]">
            Have a project in mind?
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
            Let&rsquo;s talk about what you want to build or improve.
          </p>
          <a
            href="#contact"
            className="mt-5 inline-flex min-h-11 items-center gap-1 rounded-md brand-button px-4 text-sm font-medium"
          >
            Get in touch <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="footer overflow-hidden bg-[#222222]">
        <div className="content-shell relative isolate grid gap-5 py-8 md:grid-cols-[auto_1fr] md:items-center md:gap-8 md:py-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 -z-10 hidden w-36 border-x border-foreground/10 md:block">
            <div className="absolute inset-x-0 top-1/3 border-t border-foreground/10" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 -z-10 hidden w-36 border-x border-foreground/10 md:block">
            <div className="absolute inset-x-0 bottom-1/3 border-t border-foreground/10" />
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-1 gap-y-2 text-xs text-foreground/85">
            {links.map(({label, href}) => (
              <a key={href} href={href} className="rounded-full px-2.5 py-2 transition-colors hover:bg-foreground/10 hover:text-foreground">
                {label}
              </a>
            ))}
          </nav>
          <a
            href={`mailto:${developerProfile.email}`}
            className="w-fit text-[clamp(1.5rem,4vw,3rem)] font-light leading-tight tracking-[-0.045em] text-foreground underline-offset-4 hover:underline md:justify-self-end"
          >
            {developerProfile.email}
          </a>
          <SocialLinks className="md:col-span-2" />
        </div>
      </div>
    </footer>
  );
}
