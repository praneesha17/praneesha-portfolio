import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section
      id="education"
      className="relative border-y border-ivory-300/60 bg-ivory-100/50 py-20 dark:border-charcoal-800/80 dark:bg-charcoal-900/35 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Foundation"
          title="Education"
          subtitle="A strong academic grounding in computer science, analytical thinking, and continuous excellence."
          align="center"
        />

        {/* Vertical Timeline */}
        <div className="relative mx-auto mt-14 max-w-3xl">
          {/* Vertical Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-5 top-4 w-[1.5px] bg-gradient-to-b from-blush-300 via-lavender-300 to-ivory-300 dark:from-blush-400/50 dark:via-lavender-400/40 dark:to-charcoal-700 sm:left-8"
          />

          <div className="space-y-8">
            {EDUCATION_DATA.map((item, index) => (
              <motion.article
                key={item.degree}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline Marker */}
                <span className="absolute left-1.5 top-6 flex h-8 w-8 items-center justify-center rounded-full border-2 border-blush-300 bg-ivory-50 text-blush-500 shadow-sm dark:border-blush-400/60 dark:bg-charcoal-900 dark:text-blush-300 sm:left-4">
                  <GraduationCap className="h-4 w-4" />
                </span>

                <div className="group rounded-3xl border border-ivory-300/90 bg-ivory-50/90 p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-blush-200 hover:shadow-soft-lg dark:border-charcoal-800 dark:bg-charcoal-900/85 dark:hover:border-blush-400/30 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-lavender-100/90 px-3 py-1 text-xs font-medium text-lavender-500 dark:bg-lavender-500/15 dark:text-lavender-200">
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-blush-200 bg-blush-50 px-3.5 py-1 text-xs font-semibold text-charcoal-800 dark:border-blush-400/30 dark:bg-blush-500/15 dark:text-blush-200">
                      <Award className="h-3.5 w-3.5 text-blush-500 dark:text-blush-300" />
                      <span>
                        {item.scoreLabel}: {item.scoreValue}
                      </span>
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-medium text-charcoal-900 dark:text-ivory-50 sm:text-2xl">
                    {item.degree}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium text-charcoal-600 dark:text-charcoal-200">
                    {item.institution}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
