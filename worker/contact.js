// POST /api/contact: checks a contact-form submission at the edge, then relays it to the
// CubicTech inbox (Cubic OS), so the portfolio and the studio share one lead list.
import { intentLabel, validateContact } from '../shared/contactRules.js';

const MAX_BODY_BYTES = 16 * 1024;
const FORWARD_TIMEOUT_MS = 10_000;
const DEFAULT_FORWARD_URL = 'https://cubictech.chaitanyakhurana.com/api/contact';
const SITE_ORIGINS = new Set(['https://chaitanyakhurana.com', 'https://www.chaitanyakhurana.com']);
const LOOPBACK_HOST = /^(localhost|127\.0\.0\.1|\[::1\])$/;

// Fallback limiter for when the Rate Limiting binding is missing (it is per isolate, so
// only a backstop): at most 3 messages per IP per minute.
const MEMORY_LIMIT = 3;
const MEMORY_WINDOW_MS = 60_000;
const memoryHits = new Map();

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });

// Same-site browsers only. Local origins are accepted only while the Worker itself runs locally.
const originAllowed = (request) => {
  const origin = request.headers.get('Origin');
  if (!origin) return false;
  const url = new URL(request.url);
  if (origin === url.origin || SITE_ORIGINS.has(origin)) return true;
  try {
    return LOOPBACK_HOST.test(url.hostname) && LOOPBACK_HOST.test(new URL(origin).hostname);
  } catch {
    return false;
  }
};

const memoryLimited = (key) => {
  const now = Date.now();
  const recent = (memoryHits.get(key) ?? []).filter((stamp) => now - stamp < MEMORY_WINDOW_MS);
  const limited = recent.length >= MEMORY_LIMIT;
  memoryHits.set(key, limited ? recent : [...recent, now]);
  if (memoryHits.size > 5000) memoryHits.clear();
  return limited;
};

const rateLimited = async (env, ip) => {
  const key = `contact:${ip}`;
  if (typeof env.CONTACT_LIMITER?.limit !== 'function') return memoryLimited(key);
  try {
    const { success } = await env.CONTACT_LIMITER.limit({ key });
    return !success;
  } catch (error) {
    console.error('contact: rate limiter failed, using memory fallback', error);
    return memoryLimited(key);
  }
};

const readJson = async (request) => {
  const declared = Number(request.headers.get('Content-Length') ?? 0);
  if (declared > MAX_BODY_BYTES) return { error: json(413, { message: 'That message is too long to send.' }) };
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return { error: json(413, { message: 'That message is too long to send.' }) };
  try {
    const body = JSON.parse(text);
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('not an object');
    return { body };
  } catch {
    return { error: json(400, { message: 'The form sent something unreadable. Please try again.' }) };
  }
};

// Only a short site path is passed on, so the inbox can tell which page the lead came from.
const pagePath = (value) => (typeof value === 'string' && /^\/[\w\-/]{0,80}$/.test(value) ? value : '/');

const forward = async (env, data, page) => {
  const target = env.CONTACT_FORWARD_URL || DEFAULT_FORWARD_URL;
  const response = await fetch(target, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'User-Agent': 'chaitanyakhurana.com contact relay' },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      message: data.message,
      service: intentLabel(data.intent),
      page: `chaitanyakhurana.com${page}`,
      botcheck: '',
    }),
    signal: AbortSignal.timeout(FORWARD_TIMEOUT_MS),
  });
  if (response.ok) return json(200, { ok: true });

  const upstream = await response.json().catch(() => ({}));
  const upstreamMessage = typeof upstream.message === 'string' ? upstream.message.slice(0, 200) : '';
  if (response.status === 400) return json(400, { message: upstreamMessage || 'Please check the form and try again.' });
  if (response.status === 429) return json(429, { message: 'Too many messages just now. Please wait a minute and try again.' });
  console.error(`contact: inbox answered ${response.status}`);
  return json(502, { message: 'The inbox didn’t answer.' });
};

export const handleContact = async (request, env) => {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  }
  if (!originAllowed(request)) return json(403, { message: 'Send the form from chaitanyakhurana.com.' });
  if (!(request.headers.get('Content-Type') ?? '').includes('application/json')) {
    return json(415, { message: 'The form must be sent as JSON.' });
  }

  const { body, error } = await readJson(request);
  if (error) return error;

  // Honeypot: people never see the "website" field, so anything in it means a bot.
  // Bots get a normal-looking success and nothing is sent.
  if (typeof body.website === 'string' && body.website.trim() !== '') return json(200, { ok: true });

  const { data, errors } = validateContact(body);
  if (Object.keys(errors).length > 0) {
    return json(400, { message: 'Please check the highlighted fields.', errors });
  }

  const ip = request.headers.get('CF-Connecting-IP') ?? 'local';
  if (await rateLimited(env, ip)) {
    return json(429, { message: 'Too many messages just now. Please wait a minute and try again.' });
  }

  try {
    return await forward(env, data, pagePath(body.page));
  } catch (failure) {
    console.error('contact: relay to inbox failed', failure);
    return json(502, { message: 'The inbox didn’t answer.' });
  }
};
