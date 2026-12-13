import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-blush-500 dark:text-blush-300 ${
          isCenter ? 'justify-center' : ''
        }`}
      >
        <span className="h-[1px] w-6 bg-blush-300 dark:bg-blush-400/60" />
        <span>{eyebrow}</span>
        {isCenter && <span className="h-[1px] w-6 bg-blush-300 dark:bg-blush-400/60" />}
      </div>

      <h2 className="font-display text-3xl font-medium tracking-tight text-charcoal-900 dark:text-ivory-50 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-charcoal-600 dark:text-charcoal-200 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
