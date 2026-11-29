import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';

// Enquiries go to the CubicTech API, so both sites share one inbox in Cubic OS.
const FORM_ENDPOINT = `${portfolioData.studioUrl}/api/contact`;
const STUDIO_URL = portfolioData.studioUrl;
const MIN_MESSAGE = 10;

const intents = [
  { id: 'role', label: 'Hiring for a role', placeholder: 'Tell me about the team, the role and what success looks like in the first 90 days.' },
  { id: 'ai', label: 'Building an AI product', placeholder: 'What are you building, who is it for, and where are you stuck?' },
  { id: 'site', label: 'Need a website or app', placeholder: 'What does the business do, and what should the site or app help customers do?' },
  { id: 'hello', label: 'Just saying hi', placeholder: 'Say hello. I read everything.' },
];

const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

const Field = ({ label, error, children }) => (
  <label className="flex flex-col gap-2">
    <span className="flex items-baseline justify-between text-[13px] font-medium text-[var(--a-soft)]">
      {label}
      {error && <span className="text-[12px] text-[#ff6482]">{error}</span>}
    </span>
    {children}
  </label>
);

const inputClass = (hasError) =>
  `w-full rounded-2xl border bg-white/[0.04] px-4 py-3.5 text-[16px] text-white outline-none transition placeholder:text-[#6e6e73] focus:bg-white/[0.07] ${
    hasError ? 'border-[#ff6482]/70' : 'border-white/10 focus:border-[#2997ff]/70'
  }`;

const Success = ({ name, onReset }) => (
  <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
    <motion.svg viewBox="0 0 52 52" className="mx-auto h-16 w-16" aria-hidden="true">
      <circle cx="26" cy="26" r="24" fill="none" stroke="#30d158" strokeWidth="2.5" opacity="0.35" />
      <motion.path
        d="M15 27l7 7 15-16"
        fill="none"
        stroke="#30d158"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
      />
    </motion.svg>
    <p className="mt-6 text-[26px] font-bold tracking-[-0.03em] text-white">Message sent{name ? `, ${name.split(' ')[0]}` : ''}.</p>
    <p className="a-body mt-2 text-[15px]">It’s in my inbox. I’ll get back to you personally.</p>
    <button type="button" onClick={onReset} className="a-link mt-6 cursor-pointer border-0 bg-transparent">
      Send another <span aria-hidden="true">›</span>
    </button>
  </motion.div>
);

// Sends to Formspree in the background so the visitor never leaves the page.
const ContactForm = ({ fallbackEmail }) => {
  const [intent, setIntent] = useState(intents[0].id);
  const [values, setValues] = useState({ name: '', email: '', message: '', company: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');

  const activeIntent = intents.find((item) => item.id === intent);
  const update = (field) => (event) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (values.name.trim().length < 2) next.name = 'Add your name';
    if (!isEmail(values.email)) next.email = 'Check the email';
    if (values.message.trim().length < MIN_MESSAGE) next.message = `At least ${MIN_MESSAGE} characters`;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
          service: activeIntent.label,
          page: 'chaitanyakhurana.com/contact',
          botcheck: values.company,
        }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        setServerError(response.status === 400 || response.status === 429 ? body.message ?? '' : '');
        throw new Error(`Inbox returned ${response.status}`);
      }
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  const reset = () => {
    setValues({ name: '', email: '', message: '', company: '' });
    setStatus('idle');
  };

  return (
    <div className="a-tile p-7 md:p-9">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <Success key="sent" name={values.name} onReset={reset} />
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="flex flex-col gap-6">
            <div>
              <p className="text-[13px] font-medium text-[var(--a-soft)]">What brings you here?</p>
              <LayoutGroup id="intent">
                <div className="mt-3 flex flex-wrap gap-2">
                  {intents.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={intent === item.id}
                      onClick={() => setIntent(item.id)}
                      className={`relative cursor-pointer rounded-full border px-4 py-2 text-[14px] transition ${
                        intent === item.id ? 'border-transparent text-black' : 'border-white/10 bg-transparent text-[var(--a-soft)] hover:text-white'
                      }`}
                    >
                      {intent === item.id && (
                        <motion.span layoutId="intent-pill" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                      )}
                      <span className="relative">{item.label}</span>
                    </button>
                  ))}
                </div>
              </LayoutGroup>
              <AnimatePresence>
                {intent === 'site' && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden text-[13px] text-[var(--a-muted)]"
                  >
                    <span className="mt-3 block">
                      Websites and apps for businesses go through my studio,{' '}
                      <a href={STUDIO_URL} target="_blank" rel="noreferrer" className="text-[var(--a-blue)]">CubicTech ↗</a>. Writing here works too.
                    </span>
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name}>
                <input value={values.name} onChange={update('name')} autoComplete="name" placeholder="Your name" className={inputClass(errors.name)} />
              </Field>
              <Field label="Email" error={errors.email}>
                <input type="email" value={values.email} onChange={update('email')} autoComplete="email" placeholder="you@company.com" className={inputClass(errors.email)} />
              </Field>
            </div>

            <Field label="Message" error={errors.message}>
              <textarea
                rows={6}
                value={values.message}
                onChange={update('message')}
                placeholder={activeIntent.placeholder}
                className={`${inputClass(errors.message)} resize-none`}
                maxLength={4000}
              />
              <span className="self-end text-[12px] tabular-nums text-[#6e6e73]">{values.message.length} / 4000</span>
            </Field>

            {/* Honeypot: real people never see or fill this. */}
            <input type="text" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={update('company')} className="hidden" aria-hidden="true" />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" disabled={status === 'sending'} className="a-btn min-w-[170px] cursor-pointer border-0 disabled:opacity-60">
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              {status === 'error' ? (
                <p className="text-[13px] text-[#ff6482]">
                  {serverError ? `${serverError}. ` : 'Couldn’t send just now. '}
                  Or email me at <a href={`mailto:${fallbackEmail}`} className="underline">{fallbackEmail}</a>.
                </p>
              ) : (
                <p className="text-[12px] text-[#6e6e73]">Goes straight to my inbox. No newsletter, ever.</p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactForm;
