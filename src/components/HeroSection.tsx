import {ArrowDown} from 'lucide-react';
import {developerProfile, heroMetrics} from '../data/portfolioData';
import portraitImage from '../assets/images/hero-portrait.png';
import {HeroSectionSkeleton} from './skeletons/SectionSkeletons';

interface HeroSectionProps {
  isLoading?: boolean;
}

const featuredMetrics = [
  {value: heroMetrics[0].value, label: 'In production engineering'},
  {value: heroMetrics[3].value, label: 'Direct ownership'},
];

export function HeroSection({isLoading = false}: HeroSectionProps) {
  if (isLoading) return <HeroSectionSkeleton />;

  return (
    <section id="top" aria-labelledby="hero-title" className="overflow-hidden bg-surface">
      <div className="content-shell">
        <div className="relative isolate grid gap-9 pt-10 md:aspect-[1.68] md:min-h-[27rem] md:gap-0 md:pt-0">
          <div aria-hidden="true" className="absolute inset-y-[10%] left-0 hidden flex-col items-center gap-4 text-[10px] text-muted md:flex">
            <span className="rotate-180 [writing-mode:vertical-rl]">Software developer</span>
            <span className="w-px flex-1 bg-foreground/15" />
            <span className="rotate-180 [writing-mode:vertical-rl]">Malda</span>
          </div>

          <ul className="flex flex-wrap gap-x-7 gap-y-4 md:absolute md:left-[9%] md:top-[14%] lg:gap-x-9">
            {featuredMetrics.map(({value, label}) => (
              <li key={label}>
                <p className="text-2xl font-light leading-none tracking-[-0.05em] lg:text-4xl">{value}</p>
                <p className="mt-1 text-xs leading-snug text-muted">{label}</p>
              </li>
            ))}
          </ul>

          <div className="md:absolute md:left-[9%] md:top-[38%] md:w-[37%]">
            <p aria-hidden="true" className="text-[clamp(5.75rem,16vw,11.5rem)] font-light leading-[0.82] tracking-[-0.095em]">Hello</p>
            <h1 id="hero-title" className="mt-3 max-w-[27rem] text-sm font-medium leading-snug md:mt-4 lg:text-base">
              {developerProfile.name} &middot; Software Developer and IT Support in Malda
            </h1>
          </div>

          <a href="/projects" className="inline-flex min-h-10 w-fit items-center gap-1.5 text-sm font-medium text-brand underline underline-offset-4 hover:text-brand-hover md:absolute md:bottom-[4%] md:left-[9%]">
            Scroll to work <ArrowDown size={14} aria-hidden="true" />
          </a>

          <div className="relative -z-10 mx-auto w-full max-w-md md:absolute md:inset-y-0 md:right-0 md:w-[59%] md:max-w-none">
            <img
              src={portraitImage}
              alt={developerProfile.name}
              width={1254}
              height={1254}
              fetchPriority="high"
              className="h-auto w-full md:absolute md:bottom-0 md:h-[96%] md:object-contain md:object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
