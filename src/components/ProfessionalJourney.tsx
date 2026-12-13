import { motion } from 'framer-motion';
import { Briefcase, Building2, Calendar, Compass, Layers } from 'lucide-react';
import { PROFESSIONAL_JOURNEY } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const HIGHLIGHT_ICONS = [Briefcase, Calendar, Layers, Compass];

export function ProfessionalJourney() {
  return (
    <section id="journey" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Professional Experience"
          title="My Professional Journey"
          subtitle="Current industry experience in enterprise application development and ServiceNow platform engineering."
          align="center"
        />

        {/* Timeline Wrapper */}
        <div className="relative mx-auto mt-14 max-w-4xl pl-8 sm:pl-12">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-3 top-6 w-[1.5px] bg-gradient-to-b from-blush-400 via-lavender-300 to-ivory-300 dark:from-blush-400/70 dark:via-lavender-400/40 dark:to-charcoal-700 sm:left-4"
          />

          {/* Active Milestone Marker */}
          <span
            aria-hidden="true"
            className="absolute left-0 top-10 flex h-7 w-7 items-center justify-center rounded-full border-2 border-blush-400 bg-ivory-50 text-blush-500 shadow-sm dark:border-blush-300 dark:bg-charcoal-900 dark:text-blush-300 sm:left-0.5 sm:h-8 sm:w-8"
          >
            <Building2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </span>

          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[2.25rem] border border-blush-200/80 bg-gradient-to-br from-ivory-50 via-blush-50/40 to-lavender-50/50 p-7 shadow-soft-lg dark:border-charcoal-800 dark:from-charcoal-900 dark:via-charcoal-900 dark:to-charcoal-800/80 sm:p-10"
          >
            {/* Decorative corner accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blush-200/35 blur-2xl dark:bg-blush-500/10"
            />

            <div className="relative flex flex-col justify-between gap-6 border-b border-ivory-300/80 pb-7 dark:border-charcoal-700/80 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-3.5 py-1 text-xs font-medium tracking-wide text-ivory-50 dark:bg-ivory-100 dark:text-charcoal-900">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blush-300 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-blush-400" />
                    </span>
                    <span>{PROFESSIONAL_JOURNEY.duration}</span>
                  </span>
                  <span className="rounded-full border border-blush-200 bg-blush-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-blush-500 dark:border-blush-400/30 dark:bg-blush-500/15 dark:text-blush-200">
                    Current Role
                  </span>
                </div>

                <h3 className="mt-4 font-display text-3xl font-medium text-charcoal-900 dark:text-ivory-50">
                  {PROFESSIONAL_JOURNEY.company}
                </h3>
                <p className="mt-1.5 text-base font-medium text-blush-500 dark:text-blush-300">
                  {PROFESSIONAL_JOURNEY.designation}
                </p>
              </div>

              <div className="shrink-0 rounded-2xl border border-lavender-200 bg-ivory-50/85 px-5 py-3.5 text-left dark:border-lavender-400/25 dark:bg-charcoal-800/75 sm:text-right">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-400 dark:text-charcoal-400">
                  Domain
                </p>
                <p className="mt-1 font-display text-base font-medium text-charcoal-900 dark:text-ivory-50 sm:text-lg">
                  {PROFESSIONAL_JOURNEY.domain}
                </p>
              </div>
            </div>

            {/* Role Description */}
            <p className="relative mt-6 text-sm leading-[1.85] text-charcoal-700 dark:text-charcoal-200 sm:text-[0.985rem]">
              {PROFESSIONAL_JOURNEY.description}
            </p>

            {/* Structured Summary Cards */}
            <div className="relative mt-7 grid gap-4 sm:grid-cols-2">
              {PROFESSIONAL_JOURNEY.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3.5 rounded-2xl border border-ivory-300/80 bg-ivory-50/75 p-4 dark:border-charcoal-700/70 dark:bg-charcoal-900/65"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lavender-100 text-lavender-500 dark:bg-lavender-500/15 dark:text-lavender-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal-400 dark:text-charcoal-400">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal-800 dark:text-ivory-100">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
