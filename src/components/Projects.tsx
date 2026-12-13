import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, FolderGit2, Sparkles, X } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative border-y border-ivory-300/60 bg-ivory-100/45 py-20 dark:border-charcoal-800/80 dark:bg-charcoal-900/35 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="From full-stack automation portals and adaptive assistive mobile apps to healthcare scheduling and ServiceNow applications."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {PROJECTS_DATA.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col overflow-hidden rounded-[2rem] border border-ivory-300/90 bg-ivory-50 shadow-soft transition-all duration-300 hover:border-blush-200 hover:shadow-soft-lg dark:border-charcoal-800 dark:bg-charcoal-900/90 dark:hover:border-blush-400/30"
            >
              {/* Project Visual */}
              <div className="relative aspect-video w-full overflow-hidden bg-ivory-200 dark:bg-charcoal-800">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/25 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-40" />

                <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-ivory-50/40 bg-ivory-50/85 px-3.5 py-1 text-[11px] font-medium tracking-wide text-charcoal-800 backdrop-blur-md dark:border-charcoal-700/70 dark:bg-charcoal-900/85 dark:text-ivory-100">
                  <Sparkles className="h-3 w-3 text-blush-500 dark:text-blush-300" />
                  <span>{project.category}</span>
                </span>
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-blush-500 dark:text-blush-300">
                  {project.subtitle}
                </p>

                <h3 className="mt-2 font-display text-2xl font-medium leading-snug text-charcoal-900 dark:text-ivory-50">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-charcoal-600 dark:text-charcoal-200 sm:text-[0.9375rem]">
                  {project.description}
                </p>

                {/* Preview of key features if present */}
                {project.features && project.features.length > 0 && (
                  <ul className="mt-5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {project.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-xs text-charcoal-600 dark:text-charcoal-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blush-400 dark:text-blush-300" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Tech Stack Tags */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-ivory-300 bg-ivory-100 px-3 py-1 text-[11px] font-medium text-charcoal-700 dark:border-charcoal-700 dark:bg-charcoal-800 dark:text-ivory-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer Links */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-ivory-200 pt-5 dark:border-charcoal-800">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-charcoal-800 underline decoration-blush-300 decoration-2 underline-offset-4 transition-colors hover:text-blush-500 dark:text-ivory-100 dark:hover:text-blush-300"
                  >
                    Explore Overview
                  </button>

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-charcoal-900 px-4 py-2 text-xs font-medium text-ivory-50 transition-all hover:bg-charcoal-700 dark:bg-ivory-100 dark:text-charcoal-900 dark:hover:bg-blush-100"
                    >
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>View on GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-lavender-200 bg-lavender-50 px-4 py-2 text-xs font-medium text-lavender-500 transition-colors hover:bg-lavender-100 dark:border-lavender-400/25 dark:bg-lavender-500/10 dark:text-lavender-200 dark:hover:bg-lavender-500/20"
                    >
                      <Clock className="h-3.5 w-3.5" />
                      <span>{project.statusLabel ?? 'Details Coming Soon'}</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/55 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-ivory-300 bg-ivory-50 p-6 shadow-soft-lg dark:border-charcoal-700 dark:bg-charcoal-900 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-ivory-300 bg-ivory-100 text-charcoal-700 transition-colors hover:bg-blush-50 dark:border-charcoal-700 dark:bg-charcoal-800 dark:text-ivory-100"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="overflow-hidden rounded-2xl border border-ivory-200 dark:border-charcoal-800">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>

              <div className="mt-6">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-blush-500 dark:text-blush-300">
                  {selectedProject.category} · {selectedProject.subtitle}
                </span>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-medium text-charcoal-900 dark:text-ivory-50 sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-charcoal-600 dark:text-charcoal-200 sm:text-base">
                  {selectedProject.description}
                </p>

                {selectedProject.features && selectedProject.features.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-700 dark:text-ivory-200">
                      Key Capabilities
                    </h4>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {selectedProject.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 rounded-xl bg-ivory-100/80 px-3.5 py-2.5 text-sm text-charcoal-700 dark:bg-charcoal-800/70 dark:text-ivory-100"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blush-500 dark:text-blush-300" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal-700 dark:text-ivory-200">
                    Technology Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-ivory-300 bg-ivory-100 px-3.5 py-1 text-xs font-medium text-charcoal-700 dark:border-charcoal-700 dark:bg-charcoal-800 dark:text-ivory-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-end gap-3 border-t border-ivory-200 pt-5 dark:border-charcoal-800">
                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-5 py-2.5 text-xs font-medium text-ivory-50 transition-all hover:bg-charcoal-800 dark:bg-ivory-100 dark:text-charcoal-900"
                    >
                      <FolderGit2 className="h-4 w-4" />
                      <span>Open GitHub Repository</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-lavender-200 bg-lavender-50 px-5 py-2.5 text-xs font-medium text-lavender-500 dark:border-lavender-400/25 dark:bg-lavender-500/10 dark:text-lavender-200">
                      <Clock className="h-4 w-4" />
                      <span>Repository &amp; Case Study Details Coming Soon</span>
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
