import {developerProfile} from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-bone/10 bg-clay-deep">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-bold text-bone">
            {developerProfile.name} · Software Development and IT Support
          </p>
          <p className="mt-1 text-xs text-bone/75">
            © <span suppressHydrationWarning>{year}</span> {developerProfile.name} · {developerProfile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-bone/75">
          <a href="#services" className="transition-colors hover:text-acid whitespace-nowrap">
            Services
          </a>
          <a href="#local-services" className="transition-colors hover:text-acid whitespace-nowrap">
            Local IT Support
          </a>
          <a href="#faq" className="transition-colors hover:text-acid whitespace-nowrap">
            FAQ
          </a>
          <a href="#projects" className="transition-colors hover:text-acid whitespace-nowrap">
            Work
          </a>
          <a
            href={developerProfile.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-acid whitespace-nowrap"
          >
            WhatsApp
          </a>
          <a
            href={`mailto:${developerProfile.email}`}
            className="transition-colors hover:text-acid whitespace-nowrap"
          >
            Email
          </a>
          <a
            href={developerProfile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-acid whitespace-nowrap"
          >
            GitHub
          </a>
          <a
            href={developerProfile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-acid whitespace-nowrap"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
