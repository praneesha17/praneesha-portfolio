import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-ivory-300/80 bg-ivory-50 py-10 dark:border-charcoal-800 dark:bg-charcoal-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="font-serif text-lg italic text-charcoal-700 dark:text-ivory-200">
          Designed &amp; built with curiosity by Praneesha ♡
        </p>

        <div className="flex items-center gap-3">
          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300 bg-ivory-100/80 text-charcoal-700 transition-colors hover:border-blush-300 hover:bg-blush-50 hover:text-charcoal-900 dark:border-charcoal-800 dark:bg-charcoal-900 dark:text-ivory-200 dark:hover:border-blush-400/40"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={SITE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300 bg-ivory-100/80 text-charcoal-700 transition-colors hover:border-blush-300 hover:bg-blush-50 hover:text-charcoal-900 dark:border-charcoal-800 dark:bg-charcoal-900 dark:text-ivory-200 dark:hover:border-blush-400/40"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${SITE_CONFIG.email}`}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory-300 bg-ivory-100/80 text-charcoal-700 transition-colors hover:border-blush-300 hover:bg-blush-50 hover:text-charcoal-900 dark:border-charcoal-800 dark:bg-charcoal-900 dark:text-ivory-200 dark:hover:border-blush-400/40"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href={SITE_CONFIG.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-ivory-300 bg-ivory-100/80 px-3.5 py-2 text-xs font-medium text-charcoal-700 transition-colors hover:border-blush-300 hover:bg-blush-50 hover:text-charcoal-900 dark:border-charcoal-800 dark:bg-charcoal-900 dark:text-ivory-200 dark:hover:border-blush-400/40"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-blush-200 bg-blush-50/90 px-4 py-2 text-xs font-medium text-charcoal-800 transition-all hover:-translate-y-0.5 hover:bg-blush-100 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-ivory-100 dark:hover:border-blush-400/40"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
