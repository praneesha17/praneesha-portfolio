import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Code,
  ExternalLink,
  Github,
  Linkedin,
  Target,
  Trophy,
} from 'lucide-react';
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  CODING_PROFILES,
  SITE_CONFIG,
} from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function CertificationsAndProfiles() {
  return (
    <section
      id="certifications"
      className="relative border-y border-ivory-300/60 bg-ivory-100/45 py-20 dark:border-charcoal-800/80 dark:bg-charcoal-900/35 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials & Practice"
          title="Certifications, Achievements & Coding Profiles"
          subtitle="Verified credentials, technical symposium highlights, and active problem-solving profiles."
        />

        {/* Certification Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS_DATA.map((cert, index) => (
            <motion.div
              key={cert.shortCode}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="flex flex-col justify-between rounded-3xl border border-ivory-300/90 bg-ivory-50 p-6 shadow-soft transition-all duration-300 hover:border-blush-200 dark:border-charcoal-800 dark:bg-charcoal-900/90 dark:hover:border-blush-400/30 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      cert.status === 'earned'
                        ? 'bg-blush-100/90 text-blush-500 dark:bg-blush-500/20 dark:text-blush-200'
                        : 'bg-lavender-100/90 text-lavender-500 dark:bg-lavender-500/15 dark:text-lavender-200'
                    }`}
                  >
                    {cert.status === 'earned' ? (
                      <BadgeCheck className="h-3.5 w-3.5" />
                    ) : (
                      <Target className="h-3.5 w-3.5" />
                    )}
                    <span>{cert.statusText}</span>
                  </span>

                  <span className="font-serif text-base italic text-charcoal-400 dark:text-charcoal-400">
                    {cert.issuer}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-medium text-charcoal-900 dark:text-ivory-50">
                  {cert.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-600 dark:text-charcoal-200">
                  {cert.note}
                </p>
              </div>

              <div className="mt-6 border-t border-ivory-200 pt-4 dark:border-charcoal-800">
                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal-800 hover:text-blush-500 dark:text-ivory-100"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : cert.status === 'earned' ? (
                  <span className="inline-flex items-center gap-2 text-xs text-charcoal-600 dark:text-charcoal-300">
                    <Award className="h-3.5 w-3.5 text-blush-400" />
                    <span>Listed on official resume · Verification link slot</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 text-xs text-charcoal-400 dark:text-charcoal-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-lavender-400" />
                    <span>Upcoming certification goal</span>
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements & Activities */}
        <div className="mt-10">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-400 dark:text-charcoal-400">
            Achievements &amp; Activities
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {ACHIEVEMENTS_DATA.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex items-start gap-4 rounded-3xl border border-ivory-300/90 bg-ivory-50/90 p-6 shadow-soft dark:border-charcoal-800 dark:bg-charcoal-900/85"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blush-100/80 text-blush-500 dark:bg-blush-500/15 dark:text-blush-300">
                  <Trophy className="h-5 w-5 stroke-[1.7]" />
                </span>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lavender-500 dark:text-lavender-300">
                    {item.event}
                  </span>
                  <h4 className="mt-1 font-display text-lg font-medium text-charcoal-900 dark:text-ivory-50">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-600 dark:text-charcoal-200">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Coding Profiles & Social Developer Links */}
        <div className="mt-10">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal-400 dark:text-charcoal-400">
            Coding Profiles &amp; Developer Presence
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CODING_PROFILES.map((profile, idx) => (
              <motion.a
                key={profile.platform}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                className="group flex flex-col justify-between rounded-2xl border border-ivory-300/90 bg-ivory-50/90 p-5 shadow-soft transition-all hover:border-lavender-300 dark:border-charcoal-800 dark:bg-charcoal-900/80 dark:hover:border-lavender-400/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Code className="h-4 w-4 text-lavender-500 dark:text-lavender-300" />
                    <ArrowUpRight className="h-4 w-4 text-charcoal-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-charcoal-800 dark:group-hover:text-ivory-100" />
                  </div>
                  <h4 className="mt-3 font-display text-lg font-medium text-charcoal-900 dark:text-ivory-50">
                    {profile.platform}
                  </h4>
                  <p className="text-xs font-medium text-blush-500 dark:text-blush-300">
                    {profile.handle}
                  </p>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-charcoal-600 dark:text-charcoal-400">
                  {profile.tagline}
                </p>
              </motion.a>
            ))}

            {/* GitHub */}
            <motion.a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: 0.2 }}
              whileHover={{ y: -3 }}
              className="group flex flex-col justify-between rounded-2xl border border-ivory-300/90 bg-ivory-50/90 p-5 shadow-soft transition-all hover:border-blush-300 dark:border-charcoal-800 dark:bg-charcoal-900/80 dark:hover:border-blush-400/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Github className="h-4 w-4 text-charcoal-700 dark:text-ivory-200" />
                  <ArrowUpRight className="h-4 w-4 text-charcoal-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-charcoal-800 dark:group-hover:text-ivory-100" />
                </div>
                <h4 className="mt-3 font-display text-lg font-medium text-charcoal-900 dark:text-ivory-50">
                  GitHub
                </h4>
                <p className="text-xs font-medium text-blush-500 dark:text-blush-300">
                  @praneesha17
                </p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-charcoal-600 dark:text-charcoal-400">
                Repositories, source code &amp; open builds
              </p>
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: 0.25 }}
              whileHover={{ y: -3 }}
              className="group flex flex-col justify-between rounded-2xl border border-ivory-300/90 bg-ivory-50/90 p-5 shadow-soft transition-all hover:border-blush-300 dark:border-charcoal-800 dark:bg-charcoal-900/80 dark:hover:border-blush-400/40"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Linkedin className="h-4 w-4 text-charcoal-700 dark:text-ivory-200" />
                  <ArrowUpRight className="h-4 w-4 text-charcoal-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-charcoal-800 dark:group-hover:text-ivory-100" />
                </div>
                <h4 className="mt-3 font-display text-lg font-medium text-charcoal-900 dark:text-ivory-50">
                  LinkedIn
                </h4>
                <p className="text-xs font-medium text-blush-500 dark:text-blush-300">
                  praneesha-voleti
                </p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-charcoal-600 dark:text-charcoal-400">
                Professional network &amp; updates
              </p>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
