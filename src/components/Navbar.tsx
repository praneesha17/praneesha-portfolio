import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Hairline reading progress */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-blush-300 via-lavender-400 to-blush-400"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={`mt-3 flex items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
            scrolled
              ? 'border-charcoal-200/60 bg-ivory-50/85 shadow-soft backdrop-blur-md dark:border-charcoal-700/70 dark:bg-charcoal-900/85'
              : 'border-transparent bg-ivory-50/60 backdrop-blur-sm dark:bg-charcoal-950/60'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 focus:outline-none"
            aria-label="Voleti Praneesha Home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-blush-200 bg-blush-50 font-serif text-base font-semibold italic text-charcoal-800 transition-transform duration-300 group-hover:scale-105 dark:border-blush-400/30 dark:bg-charcoal-800 dark:text-ivory-100">
              {SITE_CONFIG.monogram}
            </span>
            <span className="hidden font-display text-base font-medium tracking-tight text-charcoal-800 dark:text-ivory-100 sm:inline">
              {SITE_CONFIG.fullName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative py-1 text-sm font-medium text-charcoal-600 transition-colors hover:text-charcoal-900 dark:text-charcoal-200 dark:hover:text-ivory-50 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-blush-400 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-300 bg-ivory-100/80 text-charcoal-700 transition-all hover:border-blush-300 hover:bg-blush-50 dark:border-charcoal-700 dark:bg-charcoal-800 dark:text-ivory-100 dark:hover:border-blush-400/40"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <a
              href="#contact"
              className="hidden rounded-full bg-charcoal-800 px-4 py-2 text-xs font-medium tracking-wide text-ivory-50 transition-all hover:bg-charcoal-700 dark:bg-ivory-100 dark:text-charcoal-900 dark:hover:bg-blush-100 sm:inline-flex"
            >
              Say Hello
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory-300 bg-ivory-100/80 text-charcoal-700 md:hidden dark:border-charcoal-700 dark:bg-charcoal-800 dark:text-ivory-100"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="mt-2 overflow-hidden rounded-3xl border border-ivory-300/80 bg-ivory-50/95 p-5 shadow-soft-lg backdrop-blur-lg md:hidden dark:border-charcoal-700 dark:bg-charcoal-900/95"
            >
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-charcoal-700 transition-colors hover:bg-blush-50 hover:text-charcoal-900 dark:text-ivory-100 dark:hover:bg-charcoal-800"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
