// One set of rules for the contact form. The browser uses them for instant feedback;
// the Worker runs them again because it never trusts what the browser sends.

export const CONTACT_LIMITS = Object.freeze({
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  messageMin: 10,
  // Matches the CubicTech inbox, which rejects anything longer.
  messageMax: 3000,
});

export const CONTACT_INTENTS = Object.freeze([
  { id: 'role', label: 'Hiring for a role' },
  { id: 'ai', label: 'Building an AI product' },
  { id: 'site', label: 'Need a website or app' },
  { id: 'hello', label: 'Just saying hi' },
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const asText = (value) => (typeof value === 'string' ? value : '');

// Names go into email subjects downstream, so line breaks and runs of spaces collapse.
const cleanLine = (value) => asText(value).replace(/\s+/g, ' ').trim();
const cleanBlock = (value) => asText(value).replace(/\r\n?/g, '\n').trim();

export const intentLabel = (id) => CONTACT_INTENTS.find((intent) => intent.id === id)?.label ?? '';

const nameError = (name) => {
  if (name.length < CONTACT_LIMITS.nameMin) return 'Add your name';
  if (name.length > CONTACT_LIMITS.nameMax) return `Keep it under ${CONTACT_LIMITS.nameMax} characters`;
  return undefined;
};

const emailError = (email) => {
  if (!email) return 'Add your email so I can reply';
  if (email.length > CONTACT_LIMITS.emailMax || !EMAIL_PATTERN.test(email)) return 'Check the email address';
  return undefined;
};

const messageError = (message) => {
  if (message.length < CONTACT_LIMITS.messageMin) {
    return `A little more, please (at least ${CONTACT_LIMITS.messageMin} characters)`;
  }
  if (message.length > CONTACT_LIMITS.messageMax) return 'Keep it under 3,000 characters';
  return undefined;
};

/**
 * Cleans and checks one submission.
 * Returns `data` (trimmed values, unknown intents dropped) and `errors` keyed by field.
 */
export const validateContact = (input = {}) => {
  const data = {
    name: cleanLine(input.name),
    email: cleanLine(input.email),
    message: cleanBlock(input.message),
    intent: intentLabel(input.intent) ? input.intent : '',
  };
  const errors = Object.fromEntries(
    [
      ['name', nameError(data.name)],
      ['email', emailError(data.email)],
      ['message', messageError(data.message)],
    ].filter(([, error]) => error),
  );
  return { data, errors };
};
