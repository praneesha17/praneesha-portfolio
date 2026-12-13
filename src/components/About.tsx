import { motion } from 'framer-motion';
import { BookOpen, Compass, Lightbulb, Users } from 'lucide-react';
import { ABOUT_DATA } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const TRAIT_ICONS = [BookOpen, Compass, Lightbulb, Users];

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Narrative */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Me"
              title="Thoughtful engineering shaped by curiosity and purpose."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-7 space-y-5 text-base leading-[1.8] text-charcoal-600 dark:text-charcoal-200 sm:text-[1.0625rem]"
            >
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Personal Touch Cards */}
          <div className="lg:col-span-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {ABOUT_DATA.traits.map((trait, index) => {
                const Icon = TRAIT_ICONS[index % TRAIT_ICONS.length];
                return (
                  <motion.div
                    key={trait.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: 0.08 * index }}
                    whileHover={{ y: -4 }}
                    className="group rounded-3xl border border-ivory-300/90 bg-ivory-100/75 p-6 shadow-soft transition-colors duration-300 hover:border-blush-200 hover:bg-ivory-50 dark:border-charcoal-800 dark:bg-charcoal-900/70 dark:hover:border-blush-400/30 dark:hover:bg-charcoal-900"
                  >
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blush-100/80 text-blush-500 transition-transform duration-300 group-hover:scale-105 dark:bg-blush-500/15 dark:text-blush-300">
                      <Icon className="h-5 w-5 stroke-[1.7]" />
                    </div>
                    <h3 className="font-display text-lg font-medium text-charcoal-900 dark:text-ivory-50">
                      {trait.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-600 dark:text-charcoal-200">
                      {trait.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
