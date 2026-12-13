import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Globe, Layers, Smartphone, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

const ICON_MAP = {
  Code2,
  Cpu,
  Globe,
  Database,
  Smartphone,
  Layers,
  Wrench,
};

function getAccentClasses(accent: SkillCategory['accent']) {
  switch (accent) {
    case 'blush':
      return {
        iconBg: 'bg-blush-100/90 text-blush-500 dark:bg-blush-500/15 dark:text-blush-300',
        pill: 'border-blush-200/80 bg-blush-50/70 text-charcoal-800 hover:border-blush-300 hover:bg-blush-100/70 dark:border-blush-400/20 dark:bg-charcoal-800/80 dark:text-ivory-100 dark:hover:border-blush-400/50',
      };
    case 'lavender':
      return {
        iconBg:
          'bg-lavender-100/90 text-lavender-500 dark:bg-lavender-500/15 dark:text-lavender-300',
        pill: 'border-lavender-200/80 bg-lavender-50/70 text-charcoal-800 hover:border-lavender-300 hover:bg-lavender-100/70 dark:border-lavender-400/20 dark:bg-charcoal-800/80 dark:text-ivory-100 dark:hover:border-lavender-400/50',
      };
    case 'beige':
      return {
        iconBg: 'bg-ivory-200 text-charcoal-700 dark:bg-charcoal-800 dark:text-ivory-200',
        pill: 'border-ivory-300 bg-ivory-100/80 text-charcoal-800 hover:border-blush-200 hover:bg-ivory-200/70 dark:border-charcoal-700 dark:bg-charcoal-800/80 dark:text-ivory-100 dark:hover:border-charcoal-600',
      };
  }
}

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="Technical Skills"
          subtitle="A balanced toolkit spanning software engineering, web & mobile development, data systems, and ServiceNow platform development."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = ICON_MAP[category.iconName];
            const accent = getAccentClasses(category.accent);

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                whileHover={{ y: -4 }}
                className="flex flex-col rounded-3xl border border-ivory-300/90 bg-ivory-50/90 p-6 shadow-soft transition-all duration-300 hover:border-blush-200 hover:shadow-soft-lg dark:border-charcoal-800 dark:bg-charcoal-900/75 dark:hover:border-blush-400/30 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${accent.iconBg}`}
                  >
                    <Icon className="h-5 w-5 stroke-[1.7]" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-medium text-charcoal-900 dark:text-ivory-50">
                      {category.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-charcoal-600 dark:text-charcoal-400">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 ${accent.pill}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
