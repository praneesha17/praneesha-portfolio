import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError('Please complete all fields before sending your note.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Praneesha,\n\n${form.message}\n\nBest,\n${form.name} (${form.email})`
  )}`;

  return (
    <section
      id="contact"
      className="relative border-t border-ivory-300/60 bg-gradient-to-b from-ivory-100/50 to-blush-50/40 py-20 dark:border-charcoal-800/80 dark:from-charcoal-900/40 dark:to-charcoal-950 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial CTA & Channels */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Get in Touch"
              title="Let's Create Something Meaningful."
              subtitle="Have an opportunity, collaboration idea, or just want to connect? I'd love to hear from you."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-8 space-y-4"
            >
              {/* Email Card */}
              <div className="rounded-3xl border border-ivory-300 bg-ivory-50/90 p-5 shadow-soft dark:border-charcoal-800 dark:bg-charcoal-900/85">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-blush-500 dark:text-blush-300">
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email</span>
                  </span>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="truncate text-sm font-medium text-charcoal-900 underline decoration-blush-200 underline-offset-4 hover:decoration-blush-400 dark:text-ivory-50 sm:text-base"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-ivory-300 bg-ivory-100 px-3 py-1.5 text-xs font-medium text-charcoal-700 transition-colors hover:bg-blush-50 dark:border-charcoal-700 dark:bg-charcoal-800 dark:text-ivory-100"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-blush-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ivory-200 pt-3.5 text-xs text-charcoal-600 dark:border-charcoal-800 dark:text-charcoal-300">
                  <a
                    href={`tel:${SITE_CONFIG.phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-1.5 hover:text-charcoal-900 dark:hover:text-ivory-100"
                  >
                    <Phone className="h-3.5 w-3.5 text-blush-400" />
                    <span>{SITE_CONFIG.phone}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-lavender-400" />
                    <span>{SITE_CONFIG.location}</span>
                  </span>
                </div>
              </div>

              {/* LinkedIn & GitHub Direct Links */}
              <div className="grid grid-cols-2 gap-3.5">
                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-ivory-300 bg-ivory-50/90 p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:border-blush-200 dark:border-charcoal-800 dark:bg-charcoal-900/85 dark:hover:border-blush-400/30"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blush-50 text-blush-500 dark:bg-blush-500/15 dark:text-blush-300">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-charcoal-400 dark:text-charcoal-400">Connect</p>
                    <p className="text-sm font-medium text-charcoal-900 dark:text-ivory-50">
                      LinkedIn
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-2xl border border-ivory-300 bg-ivory-50/90 p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:border-lavender-200 dark:border-charcoal-800 dark:bg-charcoal-900/85 dark:hover:border-lavender-400/30"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lavender-50 text-lavender-500 dark:bg-lavender-500/15 dark:text-lavender-300">
                    <Github className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs text-charcoal-400 dark:text-charcoal-400">Explore</p>
                    <p className="text-sm font-medium text-charcoal-900 dark:text-ivory-50">
                      GitHub
                    </p>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Functional Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[2.25rem] border border-ivory-300/90 bg-ivory-50 p-6 shadow-soft-lg dark:border-charcoal-800 dark:bg-charcoal-900/90 sm:p-9">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blush-100 text-blush-500 dark:bg-blush-500/15 dark:text-blush-300">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium text-charcoal-900 dark:text-ivory-50">
                    Thank you for reaching out, {form.name}!
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal-600 dark:text-charcoal-200">
                    Your message has been prepared. You can also launch your email app directly to
                    send it right away.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-6 py-3 text-xs font-medium text-ivory-50 transition-all hover:bg-charcoal-800 dark:bg-ivory-100 dark:text-charcoal-900"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm(INITIAL_FORM);
                      }}
                      className="rounded-full border border-ivory-300 px-5 py-3 text-xs font-medium text-charcoal-700 transition-colors hover:bg-ivory-100 dark:border-charcoal-700 dark:text-ivory-200 dark:hover:bg-charcoal-800"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal-600 dark:text-charcoal-200"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-2xl border border-ivory-300 bg-ivory-100/60 px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:border-blush-400 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-blush-200/60 dark:border-charcoal-700 dark:bg-charcoal-800/70 dark:text-ivory-50 dark:placeholder:text-charcoal-400 dark:focus:border-blush-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal-600 dark:text-charcoal-200"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-2xl border border-ivory-300 bg-ivory-100/60 px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:border-blush-400 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-blush-200/60 dark:border-charcoal-700 dark:bg-charcoal-800/70 dark:text-ivory-50 dark:placeholder:text-charcoal-400 dark:focus:border-blush-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal-600 dark:text-charcoal-200"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Collaboration, opportunity, or a quick hello"
                      className="w-full rounded-2xl border border-ivory-300 bg-ivory-100/60 px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:border-blush-400 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-blush-200/60 dark:border-charcoal-700 dark:bg-charcoal-800/70 dark:text-ivory-50 dark:placeholder:text-charcoal-400 dark:focus:border-blush-400"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal-600 dark:text-charcoal-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share a bit about what you have in mind..."
                      className="w-full resize-none rounded-2xl border border-ivory-300 bg-ivory-100/60 px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-400 focus:border-blush-400 focus:bg-ivory-50 focus:outline-none focus:ring-2 focus:ring-blush-200/60 dark:border-charcoal-700 dark:bg-charcoal-800/70 dark:text-ivory-50 dark:placeholder:text-charcoal-400 dark:focus:border-blush-400"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-2xl border border-blush-300 bg-blush-50 px-4 py-2.5 text-xs font-medium text-blush-500 dark:border-blush-400/30 dark:bg-blush-500/15 dark:text-blush-200"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-charcoal-400 dark:text-charcoal-400">
                      Thoughtful messages always welcome.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-charcoal-900 px-7 py-3.5 text-sm font-medium text-ivory-50 shadow-soft transition-all hover:-translate-y-0.5 hover:bg-charcoal-800 dark:bg-ivory-100 dark:text-charcoal-900 dark:hover:bg-blush-100"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
