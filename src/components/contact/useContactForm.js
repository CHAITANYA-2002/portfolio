import { useCallback, useMemo, useRef, useState } from 'react';
import { validateContact } from '../../../shared/contactRules';

// Same-origin route in the Cloudflare Worker (worker/contact.js), which relays to the CubicTech inbox.
const ENDPOINT = '/api/contact';
const TIMEOUT_MS = 15_000;
const FIELDS = ['name', 'email', 'message'];

const EMPTY = Object.freeze({ name: '', email: '', message: '', intent: '', website: '' });

const failureMessage = (status, body) => {
  if (typeof body?.message === 'string' && (status === 400 || status === 429)) return body.message;
  return 'Couldn’t send just now.';
};

/**
 * State for the contact form: values, which fields to show errors for, and the send cycle
 * (idle → sending → sent | error). Errors show once a field is left or the form is submitted.
 */
const useContactForm = ({ initialIntent = '' } = {}) => {
  const [values, setValues] = useState({ ...EMPTY, intent: initialIntent });
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const [serverFieldErrors, setServerFieldErrors] = useState({});
  const fieldRefs = useRef({});

  const { errors: clientErrors } = useMemo(() => validateContact(values), [values]);
  const visibleErrors = useMemo(
    () =>
      Object.fromEntries(
        FIELDS.map((field) => [field, touched[field] ? clientErrors[field] ?? serverFieldErrors[field] : undefined]).filter(
          ([, error]) => error,
        ),
      ),
    [clientErrors, serverFieldErrors, touched],
  );

  const setField = useCallback((field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setServerFieldErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));
  }, []);

  const touch = useCallback((field) => {
    setTouched((current) => (current[field] ? current : { ...current, [field]: true }));
  }, []);

  const registerField = useCallback(
    (field) => ({
      ref: (node) => {
        fieldRefs.current = { ...fieldRefs.current, [field]: node };
      },
      value: values[field],
      onChange: (event) => setField(field, event.target.value),
      onBlur: () => {
        if (values[field].trim() !== '') touch(field);
      },
    }),
    [setField, touch, values],
  );

  const submit = useCallback(
    async (event) => {
      event.preventDefault();
      if (status === 'sending') return;
      setTouched({ name: true, email: true, message: true });
      const firstInvalid = FIELDS.find((field) => clientErrors[field]);
      if (firstInvalid) {
        fieldRefs.current[firstInvalid]?.focus();
        setStatus('invalid');
        return;
      }

      setStatus('sending');
      setServerError('');
      try {
        const response = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...values, page: window.location.pathname }),
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        if (response.ok) {
          setStatus('sent');
          return;
        }
        const body = await response.json().catch(() => ({}));
        setServerFieldErrors(body?.errors && typeof body.errors === 'object' ? body.errors : {});
        setServerError(failureMessage(response.status, body));
        setStatus('error');
      } catch (error) {
        setServerError(error?.name === 'TimeoutError' ? 'That took too long.' : 'Couldn’t send just now.');
        setStatus('error');
      }
    },
    [clientErrors, status, values],
  );

  const reset = useCallback(() => {
    setValues((current) => ({ ...EMPTY, intent: current.intent }));
    setTouched({});
    setServerError('');
    setServerFieldErrors({});
    setStatus('idle');
  }, []);

  return {
    values,
    errors: visibleErrors,
    errorCount: Object.keys(clientErrors).length,
    status,
    serverError,
    setField,
    registerField,
    submit,
    reset,
  };
};

export default useContactForm;
