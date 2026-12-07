import {useEffect, useState, type FormEvent} from 'react';
import {Check, Copy, Download, Mail, MessageCircle, Send} from 'lucide-react';
import {motion} from 'motion/react';
import {buildTypes, developerProfile} from '../data/portfolioData';
import {downloadCvPdf} from '../utils/downloadCv';
import {HighlightText} from './HighlightText';

interface ContactSectionProps {
  selectedProjectType?: string;
}

const budgetOptions = [
  'Not decided yet',
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $7,500',
  '$7,500+',
];

export function ContactSection({selectedProjectType}: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [cvDownloaded, setCvDownloaded] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: selectedProjectType || buildTypes[0].title,
    budget: budgetOptions[0],
    message: '',
  });

  useEffect(() => {
    if (selectedProjectType) {
      setFormState((prev) => ({...prev, projectType: selectedProjectType}));
      setSubmitted(false);
    }
  }, [selectedProjectType]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(developerProfile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleDownloadCv = async () => {
    const ok = await downloadCvPdf(developerProfile.cvPdfPath, developerProfile.cvFileName);
    if (ok) {
      setCvDownloaded(true);
      window.setTimeout(() => setCvDownloaded(false), 2400);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim());
    if (!formState.name.trim()) {
      setErrorMessage('Please enter your name.');
      return;
    }
    if (!emailValid) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!formState.message.trim()) {
      setErrorMessage('Please share brief details about your project.');
      return;
    }
    setErrorMessage('');
    setSubmitted(true);
  };

  const whatsappSummaryUrl = `https://wa.me/${developerProfile.whatsappNumber}?text=${encodeURIComponent(
    `Hi Masum, I'm ${formState.name || 'a client'} (${formState.email}).\nProject Type: ${formState.projectType}\nBudget: ${formState.budget}\nDetails: ${formState.message}`
  )}`;

  const mailtoSummaryUrl = `mailto:${developerProfile.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${formState.projectType} — ${formState.name}`
  )}&body=${encodeURIComponent(
    `Name: ${formState.name}\nEmail: ${formState.email}\nProject Type: ${formState.projectType}\nBudget: ${formState.budget}\n\nProject Details:\n${formState.message}`
  )}`;

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-acid/35 bg-clay-surface p-8 sm:p-10 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-sm font-medium text-acid">06. Start Your Project</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-bone sm:text-4xl [text-wrap:balance]">
              Discuss a project or{' '}
              <HighlightText variant="marker">request support</HighlightText>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-bone/80">
              Tell me about your project and timeline, or contact me directly for remote or doorstep technical support.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={developerProfile.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-acid px-5 text-sm font-semibold text-ink transition-colors hover:bg-acid-soft whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href={`mailto:${developerProfile.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-bone/20 bg-clay-raised px-5 text-sm font-semibold text-bone transition-colors hover:border-acid hover:text-acid whitespace-nowrap"
              >
                <Mail className="h-4 w-4 text-acid" aria-hidden="true" />
                Email Directly
              </a>
            </div>
          </div>

          <div className="mt-8 space-y-4 border-t border-bone/10 pt-6">
            <div>
              <p className="text-xs font-medium text-bone/60">Direct contact</p>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${developerProfile.email}`}
                  className="text-sm font-semibold text-bone transition-colors hover:text-acid"
                >
                  {developerProfile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-7 items-center gap-1.5 rounded-md border border-bone/15 bg-clay-raised px-2.5 text-xs font-medium text-bone transition-colors hover:border-acid hover:text-acid cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-acid" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <a href={`tel:${developerProfile.phone.replaceAll(' ', '')}`} className="mt-1 inline-block font-mono text-sm text-bone/90 tabular-nums hover:text-acid">
                {developerProfile.phone}
              </a>
            </div>

            <div>
              <p className="text-xs font-medium text-bone/60">Availability &amp; Resume</p>
              <p className="mt-1 text-sm text-bone/85">
                {developerProfile.location} · {developerProfile.availability}
              </p>
              <button
                type="button"
                onClick={handleDownloadCv}
                className="mt-3 inline-flex h-9 items-center gap-2 rounded-lg border border-acid/50 bg-clay-raised px-3.5 text-xs font-semibold text-bone transition-colors hover:border-acid hover:text-acid cursor-pointer"
              >
                {cvDownloaded ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-acid" aria-hidden="true" />
                    Downloaded CV (PDF)
                  </>
                ) : (
                  <>
                    <Download className="h-3.5 w-3.5 text-acid" aria-hidden="true" />
                    Download Developer CV (PDF)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          {submitted ? (
            <motion.div
              initial={{opacity: 0, y: 8}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.25}}
              className="flex h-full flex-col items-start justify-center rounded-xl border border-acid/40 bg-clay-raised p-8"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-acid text-ink">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-2xl font-bold text-bone">Project brief prepared</h3>
              <p className="mt-2 text-sm leading-relaxed text-bone/80">
                Thank you, {formState.name}. Your inquiry for{' '}
                <HighlightText variant="accent">{formState.projectType}</HighlightText>{' '}
                ({formState.budget}) is ready—send it directly via WhatsApp or Email for the fastest response.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappSummaryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-acid px-4 text-xs font-semibold text-ink transition-colors hover:bg-acid-soft"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send Brief via WhatsApp
                </a>
                <a
                  href={mailtoSummaryUrl}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-bone/20 px-4 text-xs font-semibold text-bone transition-colors hover:border-acid hover:text-acid"
                >
                  <Mail className="h-4 w-4 text-acid" aria-hidden="true" />
                  Open in Email App
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({
                      name: '',
                      email: '',
                      projectType: buildTypes[0].title,
                      budget: budgetOptions[0],
                      message: '',
                    });
                  }}
                  className="inline-flex h-10 items-center rounded-lg px-3 text-xs font-medium text-bone/70 transition-colors hover:text-bone cursor-pointer"
                >
                  Edit Brief
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-bone/80">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    placeholder="Alex Morgan"
                    className="mt-1.5 h-11 w-full rounded-lg border border-bone/15 bg-clay-deep px-3.5 text-sm text-bone placeholder:text-bone/35 focus:border-acid focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-bone/80">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                    placeholder="alex@company.com"
                    className="mt-1.5 h-11 w-full rounded-lg border border-bone/15 bg-clay-deep px-3.5 text-sm text-bone placeholder:text-bone/35 focus:border-acid focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-type" className="block text-xs font-medium text-bone/80">
                    Project Type
                  </label>
                  <select
                    id="contact-type"
                    value={formState.projectType}
                    onChange={(e) => setFormState({...formState, projectType: e.target.value})}
                    className="mt-1.5 h-11 w-full rounded-lg border border-bone/15 bg-clay-deep px-3.5 text-sm text-bone focus:border-acid focus:outline-none"
                  >
                    {buildTypes.map((bt) => (
                      <option key={bt.id} value={bt.title}>
                        {bt.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-budget" className="block text-xs font-medium text-bone/80">
                    Estimated Budget <span className="text-bone/45">(Optional)</span>
                  </label>
                  <select
                    id="contact-budget"
                    value={formState.budget}
                    onChange={(e) => setFormState({...formState, budget: e.target.value})}
                    className="mt-1.5 h-11 w-full rounded-lg border border-bone/15 bg-clay-deep px-3.5 text-sm text-bone focus:border-acid focus:outline-none"
                  >
                    {budgetOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-bone/80">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  placeholder="Describe your product idea, key features, timeline, or deployment needs..."
                  className="mt-1.5 w-full rounded-lg border border-bone/15 bg-clay-deep p-3.5 text-sm text-bone placeholder:text-bone/35 focus:border-acid focus:outline-none"
                />
              </div>

              {errorMessage && (
                <p role="alert" className="text-xs font-medium text-acid">
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-acid px-6 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-acid-soft whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone"
              >
                Submit Project Inquiry
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
