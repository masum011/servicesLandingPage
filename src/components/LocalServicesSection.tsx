import {localFaq} from '../data/localServices';

export function LocalFaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="content-shell pb-10 pt-16 sm:pt-20">
      <h2 id="faq-title" className="text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.045em] text-foreground">Frequently asked questions</h2>
      <div className="mt-8 border-b border-foreground/15">
        {localFaq.map(({question, answer}) => (
          <details key={question} className="border-t border-foreground/15">
            <summary className="cursor-pointer py-5 font-medium text-brand hover:text-brand-hover">{question}</summary>
            <p className="max-w-3xl pb-4 text-sm leading-relaxed text-foreground/90">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
