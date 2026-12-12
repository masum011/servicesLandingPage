import {useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {developerProfile} from '../data/portfolioData';
import {getSectionId} from '../sectionRoutes';

const links = [
  {label: 'About', href: '/about'},
  {label: 'Latest Works', href: '/projects'},
  {label: 'Experience', href: '/experience'},
  {label: 'Process', href: '/process'},
  {label: 'Stack', href: '/tech-stack'},
];

const navUnderline = 'underline-offset-4 hover:underline aria-[current=location]:underline';

export function Navbar({activeSection}: {activeSection?: string}) {
  const [open, setOpen] = useState(false);
  const current = (href: string) => getSectionId(href) === activeSection ? 'location' : undefined;

  return (
    <header className="sticky top-0 z-40 border-b border-foreground/10 bg-surface">
      <div className="content-shell relative flex min-h-14 items-center gap-6">
        <a href="/" onClick={() => setOpen(false)} className="inline-flex min-h-9 shrink-0 items-center rounded-md brand-button px-2.5 font-mono text-sm font-semibold" aria-label={developerProfile.name + ', back to top'}>
          {'<dev/>'}
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-xs md:flex">
          {links.map(({label, href}) => (
            <a key={href} href={href} aria-current={current(href)} className={navUnderline}>{label}</a>
          ))}
        </nav>
        <a href="/contact" onClick={() => setOpen(false)} aria-current={current('/contact')} className={`${navUnderline} ml-auto inline-flex min-h-10 items-center gap-1 whitespace-nowrap text-xs font-medium text-brand hover:text-brand-hover`}>
          Get in touch <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
          className="grid size-10 shrink-0 place-items-center rounded-md bg-transparent text-brand hover:text-brand-hover md:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className={open ? 'absolute inset-x-0 top-full grid border-b border-foreground/15 bg-surface px-6 py-2 md:hidden' : 'hidden'}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setOpen(false);
          }}
        >
          {links.map(({label, href}) => (
            <a key={href} href={href} onClick={() => setOpen(false)} aria-current={current(href)} className={`${navUnderline} py-3 text-sm`}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
