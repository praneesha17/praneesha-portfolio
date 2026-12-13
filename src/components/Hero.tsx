import { motion } from 'framer-motion';
import { ArrowDownRight, Download, Eye, Github, Linkedin, Mail, Sparkles, User } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-40 lg:pb-32 lg:pt-44"
    >
      {/* Subtle Ambient Soft-Luxury Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-96 w-96 rounded-full bg-blush-200/45 blur-3xl dark:bg-blush-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-28 h-[26rem] w-[26rem] rounded-full bg-lavender-200/50 blur-3xl dark:bg-lavender-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Introduction */}
          <div className="lg:col-span-7">
            {/* Availability Status Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blush-200/80 bg-ivory-100/90 px-4 py-1.5 text-xs font-medium text-charcoal-700 shadow-sm dark:border-charcoal-700 dark:bg-charcoal-900/80 dark:text-ivory-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blush-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blush-500 dark:bg-blush-300" />
              </span>
              <span>{SITE_CONFIG.availabilityStatus}</span>
            </motion.div>

            {/* Animated Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="font-serif text-2xl italic text-blush-500 dark:text-blush-300 sm:text-3xl"
            >
              {SITE_CONFIG.greeting}
            </motion.p>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 font-display text-4xl font-medium leading-[1.14] tracking-tight text-charcoal-900 dark:text-ivory-50 sm:text-5xl lg:text-[3.35rem]"
            >
              Building{' '}
              <span className="font-serif italic font-semibold text-gradient-editorial">
                meaningful
              </span>{' '}
              digital experiences, one line of code at a time.
            </motion.h1>

            {/* Supporting Role Line */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-base font-medium tracking-wide text-charcoal-600 dark:text-charcoal-200 sm:text-lg"
            >
              {SITE_CONFIG.supportingRole}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-6 py-3.5 text-sm font-medium text-ivory-50 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-charcoal-800 dark:bg-ivory-100 dark:text-charcoal-900 dark:hover:bg-blush-100"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={SITE_CONFIG.resumePath}
                download={SITE_CONFIG.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full border border-charcoal-200 bg-ivory-50/90 px-5 py-3.5 text-sm font-medium text-charcoal-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-blush-300 hover:bg-blush-50/80 dark:border-charcoal-700 dark:bg-charcoal-900/80 dark:text-ivory-100 dark:hover:border-blush-400/50 dark:hover:bg-charcoal-800"
              >
                <Download className="h-4 w-4 text-blush-500 dark:text-blush-300" />
                <span>Download Resume</span>
              </a>

              <a
                href={SITE_CONFIG.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-blush-200/80 bg-blush-50/75 px-5 py-3.5 text-sm font-medium text-charcoal-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-blush-300 hover:bg-blush-100/80 dark:border-blush-400/30 dark:bg-blush-500/10 dark:text-blush-100 dark:hover:bg-blush-500/20"
              >
                <Eye className="h-4 w-4 text-blush-500 dark:text-blush-300" />
                <span>View Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-transparent bg-lavender-100/80 px-5 py-3.5 text-sm font-medium text-charcoal-800 transition-all duration-300 hover:-translate-y-0.5 hover:bg-lavender-200/80 dark:bg-lavender-500/15 dark:text-lavender-100 dark:hover:bg-lavender-500/25"
              >
                <Mail className="h-4 w-4 text-lavender-500 dark:text-lavender-300" />
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.52 }}
              className="mt-8 flex items-center gap-5"
            >
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal-400 dark:text-charcoal-400">
                Connect
              </span>
              <span className="h-[1px] w-8 bg-ivory-300 dark:bg-charcoal-700" />
              <a
                href={SITE_CONFIG.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 text-sm font-medium text-charcoal-600 transition-colors hover:text-charcoal-900 dark:text-charcoal-200 dark:hover:text-blush-200"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 text-sm font-medium text-charcoal-600 transition-colors hover:text-charcoal-900 dark:text-charcoal-200 dark:hover:text-blush-200"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Editorial Profile Photo Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
          >
            {/* Delicate offset backdrop card */}
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 inset-0 rounded-[2.25rem] border border-blush-200/80 bg-gradient-to-br from-blush-100/70 via-ivory-100 to-lavender-100/70 dark:border-charcoal-700/80 dark:from-charcoal-800/80 dark:via-charcoal-900 dark:to-lavender-500/10"
            />

            <div className="relative overflow-hidden rounded-[2.25rem] border border-ivory-300/90 bg-ivory-100 p-5 shadow-soft-lg dark:border-charcoal-700 dark:bg-charcoal-900">
              {SITE_CONFIG.profilePhotoPath ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] border border-blush-200/70 bg-ivory-50 dark:border-charcoal-700 dark:bg-charcoal-800">
                  <img
                    src={SITE_CONFIG.profilePhotoPath}
                    alt={`${SITE_CONFIG.fullName} portrait`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-dashed border-blush-300/80 bg-gradient-to-b from-ivory-50 via-blush-50/60 to-lavender-50/70 px-6 text-center dark:border-charcoal-600 dark:from-charcoal-950 dark:via-charcoal-900 dark:to-charcoal-800">
                  {/* Subtle decorative botanical rings */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-12 h-44 w-44 rounded-full border border-blush-200/50 dark:border-blush-400/10"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-16 h-56 w-56 rounded-full border border-lavender-200/60 dark:border-lavender-400/10"
                  />

                  <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-blush-200 bg-ivory-50/90 shadow-soft dark:border-charcoal-700 dark:bg-charcoal-800">
                    <User className="h-10 w-10 stroke-[1.4] text-blush-400 dark:text-blush-300" />
                  </div>

                  <p className="mt-5 font-serif text-2xl italic text-charcoal-800 dark:text-ivory-100">
                    {SITE_CONFIG.fullName}
                  </p>
                  <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-charcoal-400 dark:text-charcoal-400">
                    Profile Photo Placeholder
                  </p>
                  <p className="mt-3 max-w-[14rem] text-xs leading-relaxed text-charcoal-600/80 dark:text-charcoal-200/75">
                    Add your portrait image path in{' '}
                    <code className="rounded bg-ivory-200/80 px-1.5 py-0.5 text-[11px] dark:bg-charcoal-800">
                      portfolioData.ts
                    </code>
                  </p>
                </div>
              )}

              {/* Subtle Editorial Caption Strip */}
              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-800 dark:text-ivory-100">
                    Voleti Praneesha
                  </p>
                  <p className="text-xs text-charcoal-600 dark:text-charcoal-400">
                    Packaged App Dev Associate · Accenture
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-blush-100/80 px-3 py-1 text-[11px] font-medium text-blush-500 dark:bg-blush-500/15 dark:text-blush-200">
                  <Sparkles className="h-3 w-3" />
                  <span>Craft &amp; Code</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
