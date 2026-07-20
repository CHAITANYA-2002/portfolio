import { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { EASE } from '../lib/motion';
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from '../components/BrandIcons';
import { CopyButton, Magnetic } from '../components/ui';

const CHANNELS = [
  {
    label: 'Email',
    value: portfolioData.email,
    href: `mailto:${portfolioData.email}`,
    note: 'Best for briefs and scoping',
    Icon: MailIcon,
  },
  {
    label: 'LinkedIn',
    value: '/in/chaitanya-khurana',
    href: 'https://linkedin.com/in/chaitanya-khurana',
    note: 'Professional network',
    Icon: LinkedInIcon,
  },
  {
    label: 'GitHub',
    value: '/CHAITANYA-2002',
    href: 'https://github.com/CHAITANYA-2002',
    note: 'Code and experiments',
    Icon: GitHubIcon,
  },
  {
    label: 'WhatsApp',
    value: portfolioData.phone,
    href: 'https://wa.me/917976989699',
    note: 'Quick questions',
    Icon: WhatsAppIcon,
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [touched, setTouched] = useState(false);

  const set = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }));

  const errors = {
    name: form.name.trim().length < 2 ? 'Tell me who you are.' : null,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? null : 'A valid email, so I can reply.',
    message: form.message.trim().length < 12 ? 'A sentence or two about the work.' : null,
  };
  const valid = !errors.name && !errors.email && !errors.message;

  const onSubmit = (event) => {
    event.preventDefault();
    setTouched(true);
    if (!valid) return;

    const subject = encodeURIComponent(
      `Portfolio enquiry — ${form.name}${form.company ? ` (${form.company})` : ''}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || '—'}\n\n${form.message}\n`,
    );
    window.location.href = `mailto:${portfolioData.email}?subject=${subject}&body=${body}`;
  };

  const fieldError = (key) => (touched && errors[key] ? errors[key] : null);

  return (
    <div className="shell pt-32 pb-24 md:pt-40">
      <motion.header
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <p className="mono-label mono-label--brass">Contact</p>
        <h1 className="display mt-6 max-w-[13ch] text-[var(--color-text-1)]">
          Let&rsquo;s scope something real.
        </h1>
        <p className="lede mt-6">
          Product engagements, AI build partnerships, and consulting across product, data and
          automation. Based in {portfolioData.location} — working across time zones.
        </p>
      </motion.header>

      <div className="mt-16 grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        {/* ── Form ─────────────────────────────────────────── */}
        <motion.form
          noValidate
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="grid gap-5"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="name"
              label="Name"
              value={form.name}
              onChange={set('name')}
              error={fieldError('name')}
              autoComplete="name"
              required
            />
            <Field
              id="company"
              label="Company"
              hint="optional"
              value={form.company}
              onChange={set('company')}
              autoComplete="organization"
            />
          </div>

          <Field
            id="email"
            type="email"
            label="Email"
            value={form.email}
            onChange={set('email')}
            error={fieldError('email')}
            autoComplete="email"
            required
          />

          <Field
            id="message"
            label="What are you building?"
            value={form.message}
            onChange={set('message')}
            error={fieldError('message')}
            textarea
            required
          />

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Magnetic>
              <button type="submit" className="btn btn-primary">
                Send message <span aria-hidden="true">→</span>
              </button>
            </Magnetic>
            <p className="max-w-[30ch] text-[13px] leading-snug text-[var(--color-text-3)]">
              Opens your email client with the message drafted — nothing is sent without you.
            </p>
          </div>
        </motion.form>

        {/* ── Channels ─────────────────────────────────────── */}
        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
        >
          <p className="mono-label mb-1">Direct channels</p>
          <ul className="m-0 list-none p-0">
            {CHANNELS.map(({ label, value, href, note, Icon }) => (
              <li key={label} className="border-b border-[var(--color-line-1)]">
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[var(--r-sm)] border border-[var(--color-line-1)] text-[var(--color-text-3)] transition-colors group-hover:border-[var(--color-brass)] group-hover:text-[var(--color-brass)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-[var(--color-text-1)]">
                      {value}
                    </span>
                    <span className="block text-[13px] text-[var(--color-text-3)]">{note}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[var(--color-text-3)] transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-[var(--color-brass)]"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-[var(--r-lg)] border border-[var(--color-line-1)] bg-[var(--color-ink-2)] p-6">
            <p className="mono-label mono-label--brass">Prefer to skip the form?</p>
            <p className="mt-3 text-sm text-[var(--color-text-2)]">
              Copy the address and mail from wherever you already are.
            </p>
            <div className="mt-5">
              <CopyButton value={portfolioData.email} label={`Copy ${portfolioData.email}`} />
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
}

/* ── Field ──────────────────────────────────────────────────
   Errors are wired with aria-describedby + aria-invalid so screen
   readers get the same feedback the sighted user does. */
function Field({ id, label, hint, error, textarea, ...rest }) {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <div className="grid gap-2">
      <label
        htmlFor={id}
        className="flex items-baseline gap-2 text-sm font-medium text-[var(--color-text-1)]"
      >
        {label}
        {hint && <span className="mono-label">{hint}</span>}
      </label>
      <Tag
        id={id}
        name={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`field ${textarea ? 'min-h-[9rem] resize-y' : ''} ${error ? 'border-[#D97070]' : ''}`}
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-[13px] text-[#D97070]">
          {error}
        </p>
      )}
    </div>
  );
}
