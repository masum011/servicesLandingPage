import {BriefcaseBusiness, Github, Linkedin} from 'lucide-react';
import {developerProfile} from '../data/portfolioData';

const socialLinks = [
  {label: 'GitHub', href: developerProfile.githubUrl, Icon: Github},
  {label: 'LinkedIn', href: developerProfile.linkedinUrl, Icon: Linkedin},
  {label: 'Upwork', href: developerProfile.upworkUrl, Icon: BriefcaseBusiness},
];

export function SocialLinks({className = ''}: {className?: string}) {
  return (
    <nav aria-label="Social profiles" className={`flex flex-wrap gap-2 ${className}`}>
      {socialLinks.map(({label, href, Icon}) => (
        <a key={label} href={href} className="inline-flex min-h-11 items-center gap-2 rounded-md brand-button px-3 text-xs font-medium">
          <Icon size={16} aria-hidden="true" />
          {label}
        </a>
      ))}
    </nav>
  );
}
