import {developerProfile} from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#080605]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-bold text-white">
            {developerProfile.name} · Full-Stack Web Development
          </p>
          <p className="mt-1 text-xs text-white/60">
            © {year} {developerProfile.name}. Frontend, Backend, Databases, SEO &amp; VPS Deployment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-white/75">
          <a href="#services" className="transition-colors hover:text-[#FF7A2F] whitespace-nowrap">
            Services
          </a>
          <a href="#projects" className="transition-colors hover:text-[#FF7A2F] whitespace-nowrap">
            Work
          </a>
          <a
            href={developerProfile.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#FF7A2F] whitespace-nowrap"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${developerProfile.email}`}
            className="transition-colors hover:text-[#FF7A2F] whitespace-nowrap"
          >
            Email
          </a>
          <a
            href={developerProfile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#FF7A2F] whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href={developerProfile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[#FF7A2F] whitespace-nowrap"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
