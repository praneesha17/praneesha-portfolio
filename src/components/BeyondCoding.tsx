import { motion } from 'framer-motion';
import { Feather } from 'lucide-react';
import { BEYOND_CODING_NOTES, type ScrapbookNote } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

function getToneClasses(tone: ScrapbookNote['tone']) {
  switch (tone) {
    case 'blush':
      return 'bg-blush-50/95 border-blush-200/80 dark:bg-charcoal-900 dark:border-blush-400/25';
    case 'lavender':
      return 'bg-lavender-50/95 border-lavender-200/80 dark:bg-charcoal-900 dark:border-lavender-400/25';
    case 'beige':
      return 'bg-ivory-200/80 border-ivory-300 dark:bg-charcoal-900 dark:border-charcoal-700';
    case 'ivory':
    default:
      return 'bg-ivory-50 border-ivory-300/90 dark:bg-charcoal-900 dark:border-charcoal-800';
  }
}

export function BeyondCoding() {
  return (
    <section id="beyond-coding" className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Beyond Coding"
            title="A Little More About Me"
            subtitle="The everyday mindsets, creative curiosity, and quiet habits that shape how I build and learn."
          />
          <div className="inline-flex items-center gap-2 self-start rounded-full border border-blush-200/70 bg-ivory-100/80 px-4 py-1.5 text-xs italic text-charcoal-600 dark:border-charcoal-700 dark:bg-charcoal-900 dark:text-charcoal-200 md:self-auto">
            <Feather className="h-3.5 w-3.5 text-blush-400" />
            <span className="font-serif text-sm">Personal notebook</span>
          </div>
        </div>

        {/* Scrapbook-Inspired Editorial Cards */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {BEYOND_CODING_NOTES.map((note, index) => (
            <motion.div
              key={note.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ rotate: 0, y: -6 }}
              className={`relative rounded-2xl border p-6 pt-8 shadow-soft transition-all duration-300 hover:shadow-soft-lg ${note.rotationClass} ${getToneClasses(note.tone)}`}
            >
              {/* Delicate Washi Tape Accent */}
              <div
                aria-hidden="true"
                className="absolute -top-2.5 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-1.5deg] rounded-sm border border-ivory-300/60 bg-blush-100/75 backdrop-blur-sm dark:border-charcoal-600/60 dark:bg-blush-400/20"
              />

              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal-400 dark:text-charcoal-400">
                {note.tag}
              </span>

              <h3 className="mt-3 font-serif text-2xl font-medium italic text-charcoal-900 dark:text-ivory-50">
                {note.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-charcoal-700 dark:text-charcoal-200">
                “{note.text}”
              </p>

              <div className="mt-6 flex justify-end">
                <span className="font-serif text-lg text-blush-400 dark:text-blush-300">✦</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
