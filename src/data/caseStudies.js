// Extra screens for each project's own page (/work/:id). Every image is a real
// screenshot of the live product; captions say only what the screen shows.
const work = (id, n) => `/shots/work/${id}-${n}.jpg`;

export const galleries = {
  packgrid: [
    { src: work('packgrid', 1), title: 'Packaging by part type', caption: 'The catalog introduces reusable containers and the logistics services available with them.' },
    { src: work('packgrid', 2), title: 'One crate through four stops', caption: 'The route walkthrough starts at the supplier and shows how a crate returns for reuse.' },
    { src: work('packgrid', 3), title: 'Why polypropylene', caption: 'The science page explains the stresses that packaging must handle in transit.' },
  ],
  'stripe-crm-dashboard': [
    { src: work('stripe-crm-dashboard', 1), title: 'The state of every payment', caption: 'Payment and invoice status side by side, with the customers who spend the most.' },
    { src: work('stripe-crm-dashboard', 2), title: 'Where MRR moved', caption: 'New, lost and net MRR for the period, bridged month by month.' },
    { src: work('stripe-crm-dashboard', 3), title: 'Who changed plans', caption: 'Upgrades and downgrades, and what each one did to recurring revenue.' },
  ],
  'llm-email-agent': [
    { src: work('llm-email-agent', 1), title: 'A guided walkthrough', caption: 'The five decisions behind every message, explained for the client in a few minutes.' },
    { src: work('llm-email-agent', 2), title: 'The whole borrower lifecycle', caption: 'From enquiry to win-back, and the reason each message exists.' },
    { src: work('llm-email-agent', 3), title: 'Guardrails first', caption: 'The compliance rules that decide what the agent is never allowed to send.' },
  ],
  'aria-frontdesk': [
    { src: work('aria-frontdesk', 1), title: 'One ordinary Thursday', caption: 'Reminders, a refilled cancellation, a busy line, a medical question handed to a human, a booking at midnight.' },
    { src: work('aria-frontdesk', 2), title: 'A desk, not a chatbot', caption: 'Inbox, calendar, waitlist, patients, automations and reports for the clinic team.' },
    { src: work('aria-frontdesk', 3), title: 'What the gaps cost', caption: 'A calculator that turns the clinic’s own numbers into the revenue missed calls and no-shows lose.' },
  ],
  'hum-ai-interior': [
    { src: work('hum-ai-interior', 1), title: 'Photo, style, budget', caption: 'Upload a bedroom, pick a style, set what you want to spend.' },
    { src: work('hum-ai-interior', 2), title: 'Things you can buy', caption: 'Designs that respect the real room, using products with real prices.' },
    { src: work('hum-ai-interior', 3), title: 'Collections with prices', caption: 'Ready-made bedroom looks, priced up front.' },
  ],
  'mani-doro-jewellery': [
    { src: work('mani-doro-jewellery', 1), title: 'Shop by what you wear', caption: 'Rings, earrings, neckwear and bracelets, then the newest pieces.' },
    { src: work('mani-doro-jewellery', 2), title: 'The catalogue', caption: 'Product photography first, prices in rupees.' },
    { src: work('mani-doro-jewellery', 3), title: 'The brand story', caption: 'Demi-fine jewellery, told in the brand’s own voice.' },
  ],
  'superfox-roam': [
    { src: work('superfox-roam', 1), title: 'Where to next', caption: 'A globe of places to explore, with packages for each city.' },
    { src: work('superfox-roam', 2), title: 'Trips by mood', caption: 'Honeymoon, culture, nature, beaches, luxury and group tours, then the bestsellers.' },
    { src: work('superfox-roam', 3), title: 'The AI planner', caption: 'Tell it how you like to travel and get a day-by-day plan to edit, share or download.' },
  ],
  'alsisar-haveli': [
    { src: work('alsisar-haveli', 1), title: 'Heritage first', caption: 'The family behind the haveli, before a single room is sold.' },
    { src: work('alsisar-haveli', 2), title: 'Book direct, then stay in the app', caption: 'Room prices without a booking site in between, and the phone app guests use during their stay.' },
    { src: work('alsisar-haveli', 3), title: 'Guests and the city', caption: 'Reviews, then the Pink City outside the gate.' },
  ],
  interviewly: [
    { src: work('interviewly', 1), title: 'The workspace', caption: 'Three steps to the next interview: bring your experience, have the conversation, reflect and improve.' },
  ],
  'flowops-sdr': [
    { src: work('flowops-sdr', 1), title: 'Agent console', caption: 'Every prospect researched, every check run and every draft waiting for a human, live.' },
    { src: work('flowops-sdr', 2), title: 'Deliverability', caption: 'Sending reputation spent like a budget: daily caps, warm-up, and an automatic pause on a bounce spike.' },
    { src: work('flowops-sdr', 3), title: 'Gate lab', caption: 'Make up any prospect and try to get a bad email past the 11 checks.' },
  ],
  'ipo-predictor': [
    { src: work('ipo-predictor', 1), title: 'Does following it pay?', caption: 'Forward test on 78 new IPOs: applying to every issue, only to 30x+ books, or following the desk, one lot each.' },
    { src: work('ipo-predictor', 2), title: 'Every call on the record', caption: 'Calls locked before listing and chained by fingerprint, so no past call can be edited or quietly dropped.' },
    { src: work('ipo-predictor', 3), title: 'How hot is the market', caption: 'A market-heat gauge from the last 90 days of listings, next to every IPO since 2010.' },
  ],
  briefcase: [
    { src: '/briefcase/shots/findings.jpg', title: 'Every point tied to the words', caption: 'Risks and Indian-law flags on the left, the agreement with the quoted clause highlighted on the right.' },
    { src: '/briefcase/shots/finding-detail.jpg', title: 'One finding, opened', caption: 'The risk, the quote marked as verified, the law it rests on and a suggested redraft.' },
    { src: '/briefcase/shots/limitation.jpg', title: 'Limitation, computed', caption: 'The article, the start date from the cause of action and the last date to file.' },
    { src: '/briefcase/shots/draft.jpg', title: 'Drafting from facts', caption: 'Templates on the left, the facts form for an s.138 demand notice on the right.' },
    { src: '/briefcase/shots/today.jpg', title: 'Today', caption: 'Deadlines, open high-risk findings and review status across matters.' },
  ],
};
