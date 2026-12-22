import { AnimatePresence, motion } from 'framer-motion';
import { CONTACT_LIMITS } from '../../../shared/contactRules';
import { portfolioData } from '../../data/portfolio';
import FormField from './FormField';
import FormSuccess from './FormSuccess';
import IntentPicker from './IntentPicker';
import useContactForm from './useContactForm';

const STUDIO_CONTACT_URL = `${portfolioData.studioUrl}/contact`;
const WHATSAPP_URL = 'https://wa.me/917976989699';

const PLACEHOLDERS = {
  '': 'What are you working on, and how can I help?',
  role: 'Tell me about the team, the role and what success looks like in the first 90 days.',
  ai: 'What are you building, who is it for, and where are you stuck?',
  site: 'What does the business do, and what should the site or app help customers do?',
  hello: 'Say hello. I read everything.',
};

const Spinner = () => (
  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const Counter = ({ length }) => {
  const near = length > CONTACT_LIMITS.messageMax * 0.9;
  return (
    <span className={`text-[12px] tabular-nums ${near ? 'text-[#ff9f0a]' : 'text-[#6e6e73]'}`} aria-hidden="true">
      {length.toLocaleString('en-IN')} / {CONTACT_LIMITS.messageMax.toLocaleString('en-IN')}
    </span>
  );
};

const StudioNote = () => (
  <motion.p
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: 'auto' }}
    exit={{ opacity: 0, height: 0 }}
    className="overflow-hidden text-[13px] leading-relaxed text-[var(--a-muted)]"
  >
    <span className="mt-3 block">
      Business websites and apps run through my studio. You can{' '}
      <a href={STUDIO_CONTACT_URL} target="_blank" rel="noreferrer" className="text-[var(--a-blue)] underline-offset-2 hover:underline">
        hire CubicTech directly ↗
      </a>
      , or write here and I’ll take it from there.
    </span>
  </motion.p>
);

const StatusLine = ({ status, serverError, errorCount, fallbackEmail }) => {
  if (status === 'error') {
    return (
      <p className="text-[13px] leading-relaxed text-[#ff6482]">
        {serverError} Try again, or email{' '}
        <a href={`mailto:${fallbackEmail}`} className="underline underline-offset-2">
          {fallbackEmail}
        </a>{' '}
        or{' '}
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="underline underline-offset-2">
          WhatsApp me
        </a>
        .
      </p>
    );
  }
  if (status === 'invalid' && errorCount > 0) {
    return (
      <p className="text-[13px] text-[#ff6482]">
        {errorCount === 1 ? 'One field needs a fix.' : `${errorCount} fields need a fix.`}
      </p>
    );
  }
  if (status === 'sending') return <p className="text-[13px] text-[var(--a-soft)]">Sending…</p>;
  return <p className="text-[12px] text-[#6e6e73]">Goes straight to my inbox. No newsletter, ever.</p>;
};

// The contact form used on the home page (#contact) and on /contact.
const ContactForm = ({ fallbackEmail = portfolioData.email, idPrefix = 'contact' }) => {
  const form = useContactForm();
  const { values, errors, status } = form;
  const sending = status === 'sending';

  return (
    <div className="a-tile p-6 sm:p-7 md:p-9">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <FormSuccess key="sent" name={values.name} onReset={form.reset} />
        ) : (
          <motion.form
            key="form"
            onSubmit={form.submit}
            noValidate
            aria-busy={sending}
            aria-describedby={`${idPrefix}-status`}
            exit={{ opacity: 0, y: -8 }}
            className="flex flex-col gap-6"
          >
            <div>
              <IntentPicker name={`${idPrefix}-intent`} value={values.intent} onChange={(id) => form.setField('intent', id)} />
              <AnimatePresence>{values.intent === 'site' && <StudioNote />}</AnimatePresence>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Name" error={errors.name}>
                <input
                  {...form.registerField('name')}
                  name="name"
                  autoComplete="name"
                  autoCapitalize="words"
                  enterKeyHint="next"
                  placeholder="Your name"
                  maxLength={CONTACT_LIMITS.nameMax}
                  required
                />
              </FormField>
              <FormField label="Email" error={errors.email}>
                <input
                  {...form.registerField('email')}
                  type="email"
                  name="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  placeholder="you@company.com"
                  maxLength={CONTACT_LIMITS.emailMax}
                  required
                />
              </FormField>
            </div>

            <FormField
              label="Message"
              error={errors.message}
              hint={`At least ${CONTACT_LIMITS.messageMin} characters.`}
              aside={<Counter length={values.message.length} />}
            >
              <textarea
                {...form.registerField('message')}
                name="message"
                rows={6}
                placeholder={PLACEHOLDERS[values.intent] ?? PLACEHOLDERS['']}
                maxLength={CONTACT_LIMITS.messageMax}
                className="min-h-[160px] resize-y"
                required
              />
            </FormField>

            {/* Honeypot: hidden from people and screen readers; bots that fill it are ignored. */}
            <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
              <label htmlFor={`${idPrefix}-website`}>Website (leave blank)</label>
              <input
                id={`${idPrefix}-website`}
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={values.website}
                onChange={(event) => form.setField('website', event.target.value)}
              />
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={sending}
                className="a-btn w-full cursor-pointer border-0 disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:min-w-[180px]"
              >
                {sending ? (
                  <>
                    <Spinner /> Sending…
                  </>
                ) : (
                  <>
                    Send message <span aria-hidden="true">→</span>
                  </>
                )}
              </button>
              <div id={`${idPrefix}-status`} aria-live="polite" className="sm:max-w-[34ch] sm:text-right">
                <StatusLine status={status} serverError={form.serverError} errorCount={form.errorCount} fallbackEmail={fallbackEmail} />
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactForm;
