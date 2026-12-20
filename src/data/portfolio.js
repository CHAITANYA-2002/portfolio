export const portfolioData = {
  name: "Chaitanya Khurana",
  role: "Technical Product Manager | AI & Data Orchestrator",
  email: "chaitanya100502@gmail.com",
  phone: "+91 7976989699",
  location: "Jaipur, India",
  linkedin: "https://www.linkedin.com/in/chaitanya-khurana10/",
  github: "https://github.com/CHAITANYA-2002",
  studioUrl: "https://cubictech.chaitanyakhurana.com",
  
  metrics: [
    { label: "AI Products Shipped", value: 6, suffix: "+" },
    { label: "Reduction in Loan Defaults", value: 20, suffix: "%" },
    { label: "Pre-launch Bug Resolution", value: 95, suffix: "%" },
    { label: "Experience", value: 3, suffix: "y" },
  ],

  projects: [
    {
      id: "packgrid",
      title: "Packgrid — Returnable Packaging Website Demo",
      outcome: "A clearer case for returnable packaging",
      problem: "Automotive buyers need to see how reusable crates protect parts, what the service covers, and how each crate gets back to the supplier.",
      impact: "Built a public website demo for Packgrid that explains reusable polypropylene packaging and its per-trip service for automotive supply chains in India.",
      approach: "Organized the site around three buyer questions: why switch to returnables, which packaging fits the part, and how does the return loop work?",
      challenge: "The material science, packaging options, and logistics model had to make sense to purchasing teams and plant operators browsing the same site.",
      results: [
        { value: "4 stops", label: "In the illustrated crate loop" },
        { value: "1 trip rate", label: "Pricing model explained on the site" },
        { value: "11 pages", label: "In the public demo sitemap" }
      ],
      highlights: [
        "Material comparison covering compression, moisture, vibration and abrasion.",
        "Packaging catalog showing reusable formats for different automotive parts.",
        "Step-by-step walkthrough of the crate loop and a route enquiry page.",
        "Prerendered public pages with page metadata and a sitemap."
      ],
      techStack: ["React", "Vercel"],
      hardSkills: ["Frontend Development", "Information Architecture", "Technical SEO"],
      softSkills: ["B2B Product Storytelling", "Domain Research"],
      liveUrl: "https://packgrid-demo.vercel.app/"
    },
    {
      id: "stripe-crm-dashboard",
      title: "Helix — Stripe Analytics + CRM Dashboard",
      outcome: "Revenue Health in One View",
      problem: "Subscription businesses rebuild MRR, churn and trial conversion by hand in spreadsheets, so a failed payment or a cancellation is noticed days after someone could have acted on it.",
      impact: "Built Helix, a subscription-analytics and CRM front end that turns Stripe-shaped data into MRR, churn and at-risk accounts, then opens a case for whoever should act. The public demo runs on an in-memory mock dataset, with no Stripe account or backend.",
      approach: "Modelled Stripe objects (subscriptions, invoices, charges, refunds) into MRR, ARR, churn, LTV and trial conversion, put a four-pipeline CRM on top, and turned billing and sales events into cases with an owner, a severity and a set of resolutions.",
      challenge: "Revenue truth is scattered across Stripe objects (subscriptions, invoices, charges, refunds) with currency pools and billing intervals that never reconcile cleanly. The system had to compute defensible MRR and churn while flagging at-risk accounts before a human noticed them.",
      results: [
        { value: "8 case types", label: "From payment overdue to demo booked" },
        { value: "4 pipelines", label: "Sales inquiry, signup, trial, win-back" },
        { value: "USD ↔ INR", label: "Every metric re-pools on one toggle" }
      ],
      highlights: [
        "Computed MRR, ARR, churn, LTV, ARPU and trial conversion from Stripe-shaped data, normalising currencies and billing intervals.",
        "Turned billing and sales events into 8 case types (payment overdue, trialing, cancelling, cancelled, missed chat, signup pending, let's talk, demo booked), each with a severity and its own resolutions.",
        "Built four CRM pipelines (sales inquiry, signup, trial, win-back) with founder and sales views, quality scoring, activity timelines and an AI next-step suggestion.",
        "Showed MRR movement month by month (new, lost and net) and exactly which customers upgraded, downgraded or left.",
        "Wrote typed API clients for a real backend; in the demo an in-memory mock store answers every call, so every page runs unchanged and edits persist for the session."
      ],
      techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Axios", "Stripe data model"],
      hardSkills: ["Revenue Analytics", "CRM Systems", "Data Modeling", "Dashboarding"],
      softSkills: ["Product Strategy", "Stakeholder Reporting", "SaaS Domain Knowledge"],
      liveUrl: "https://chaitanya-2002.github.io/client-work/helix/",
      featured: true
    },
    {
      id: "llm-email-agent",
      title: "Northwind — Lending Lifecycle Email Agent",
      outcome: "Inquiry to Win-back, Compliant by Design",
      problem: "A lender's borrower emails, from the first inquiry through collections to win-back, were written by hand and inconsistently. Letting an AI write them instead risks a wrong figure, a missing disclosure or a message nobody approved.",
      impact: "Designed a lifecycle email agent for a lender and built it as an interactive client demo: it reads each borrower's loan data, decides whether a message is warranted, drafts it with real numbers and disclosures, runs a 10-check compliance gate and waits for one-click human approval.",
      approach: "One pipeline: read live loan data, derive the borrower's lifecycle state, draft, self-check, compliance gate, then a human approval outbox. The agent reads the lender's existing origination, servicing and CRM tables and owns only four small ones: consent, suppression, idempotency and escalations.",
      challenge: "In lending, one invented number or missing disclosure is a compliance incident. The demo had to show personal, well-written emails while a deterministic gate checks every figure against the borrower's data and a person approves every send.",
      results: [
        { value: "47 scenarios", label: "Across 24 sample borrowers" },
        { value: "10 checks", label: "Compliance gate before approval" },
        { value: "7 stages", label: "Inquiry to win-back" }
      ],
      highlights: [
        "Covered seven lifecycle stages (inquiry, apply and KYC, decision, repayment, collections, engagement, win-back) plus borrower replies.",
        "Built a situation command centre: pick any borrower state and event, then watch the agent read the data, decide, run the policy gate and draft the message.",
        "Put a 10-check compliance gate and a human approval outbox in front of every send.",
        "Showed the client exactly which existing tables the agent reads and the four small tables it owns, plus a four-week pilot plan with an agreed scorecard.",
        "Wrote a Node audit script that fails if any of the 47 scenarios is inconsistent: each must map to a real borrower with at least three source facts and three guardrails."
      ],
      techStack: ["HTML", "JavaScript", "Node.js", "Prompt Engineering"],
      hardSkills: ["Agent Design", "Guardrail Design", "Compliance Workflows", "Prompt Engineering"],
      softSkills: ["Lifecycle Marketing", "Compliance Awareness", "Human-in-the-loop Design"],
      liveUrl: "https://chaitanya-2002.github.io/client-work/finance-email-agent-demo/client-demo.html",
      featured: true
    },
    {
      id: "rag-knowledge-base",
      title: "RAG Knowledge-Base & Semantic Search",
      outcome: "Source-Grounded Answers",
      problem: "A product's AI features gave generic answers and couldn't say where the information came from, so users had no reason to trust them.",
      impact: "Built the retrieval layer behind the product's AI answers: documents are split, embedded and searched by meaning, and every answer is grounded in the passages it came from and names its source.",
      approach: "Designed document ingestion, chunking and vector embeddings, then a prompt-construction and grounding layer over the retriever.",
      challenge: "Naive RAG retrieves plausible-but-wrong chunks and the LLM confidently runs with them. Source-grounded answers meant tuning chunking, embeddings and the grounding prompt so retrieval precision actually mapped to answer quality.",
      results: [
        { value: "Cited", label: "Every answer names its source" },
        { value: "FAISS", label: "Vector search by meaning" },
        { value: "Tuned", label: "Chunking and top-k tested on real questions" }
      ],
      highlights: [
        "Built a document ingestion → chunking → vector embedding pipeline for semantic search over a product knowledge base.",
        "Designed the prompt-construction and grounding layer so answers stick to the retrieved passages and cite the document they came from.",
        "Tuned retrieval (chunk size, top-k, similarity) against a set of test questions so retrieval precision carried through to answer quality."
      ],
      techStack: ["Python", "LangChain", "Embeddings", "Vector Search", "FAISS"],
      hardSkills: ["RAG Pipelines", "Semantic Search", "Embeddings", "LLM Evaluation"],
      softSkills: ["Technical Discovery", "Quality Benchmarking", "Iterative Tuning"],
      confidential: true
    },
    {
      id: "aria-frontdesk",
      title: "Aria — AI Front Desk for Clinics",
      outcome: "Books, Calls & Runs the Clinic",
      problem: "Clinics spend heavily on ads but leak revenue at the front desk — slow replies lose leads, unconfirmed patients quietly don't show, freed-up slots go unfilled — and the day itself runs on paper tokens, handwritten prescriptions and a cash drawer nobody reconciles.",
      impact: "Built and deployed a one-stop clinic system: an agent that books patients by chat or voice in English, Hindi and Hinglish and phones anyone who hasn't confirmed; a desk that runs the day (queue and tokens, prescriptions, billing with UPI, day book, stock); and a Hindi-first patient website that a first-time phone user can book from.",
      approach: "Split the product into a pure conversation engine that can only request actions and a booking service that decides them, so the agent can never give away a slot that isn't free. Calls reuse the same engine — the browser's speech on the website, a signed Twilio bridge for a real line. One codebase runs on an embedded Postgres on a laptop and on Neon in production.",
      challenge: "A demo has to survive a live sales call and a public URL: two desks checking in at once, a patient who says \"please don't cancel\", a medical emergency, a visitor typing a stranger's number. The hard part was making each of those safe — tokens and bills made unique by the database, the doctor's private notes kept off the patient's link, consent required before real before/after photos, and a demo that can never ring a real phone.",
      results: [
        { value: "Calls + chat", label: "English, Hindi script and Hinglish" },
        { value: "0 double bookings", label: "Enforced by the database, not the UI" },
        { value: "163 tests", label: "Conversations, calls, queue and billing" }
      ],
      highlights: [
        "Wrote a deterministic conversation engine for booking, moving, cancelling, waitlists, price questions and objections, in English, Hinglish and Devanagari Hindi, with emergency detection and no medical advice — it runs offline and free, and passes what it can't answer to staff.",
        "Built confirmation calls: Aria messages first, then phones unconfirmed patients (twice at most, in clinic hours), turns a missed call into a text, and writes every call out word for word on the desk.",
        "Built the clinic's day in one desk: queue with tokens and a waiting-room screen, visit notes that become the patient's prescription, bills with GST and a UPI QR, a day book with the cash drawer, stock alerts and tasks, with owner / front desk / doctor roles.",
        "Rebuilt the patient site around the patient: big picture buttons (\"what's bothering you?\"), talk or chat with Aria, the doctor, before/after results and reviews — plus tracked links so the clinic sees how many bookings came from Google Maps, Instagram or the QR at the door.",
        "Built a demo studio that creates a client-branded clinic in seconds (dental, med spa, skin; India or US) with a demo clock, a simulated patient phone that rings when Aria calls, and a QR so the client can book from their own phone."
      ],
      techStack: ["Next.js 15", "TypeScript", "React 19", "Postgres (Neon / PGlite)", "Web Speech API", "Twilio Voice", "Tailwind CSS", "Vercel"],
      hardSkills: ["Agent Design", "Conversational AI", "Voice Agents", "System Design", "Concurrency", "Booking Automation"],
      softSkills: ["Product Strategy", "Sales Enablement", "Vertical SaaS Positioning"],
      liveUrl: "https://aria-frontdesk.vercel.app",
      featured: true
    },
    {
      id: "hum-ai-interior",
      title: "Humorah — AI Room Redesign",
      outcome: "Photo → Redesign + Shoppable Products",
      problem: "Redesigning a room is intimidating: people can't picture the options, and AI room images show furniture nobody can actually buy or afford.",
      impact: "Built Humorah for Humorah Ventures: upload a photo of a room, pick a style and a budget, and get the room redesigned with real products you can buy, shown before and after with a shopping list.",
      approach: "Claude Vision reads the room's architecture, windows and fixed features; a selector picks real catalogue products for the chosen style and budget; gpt-image-1 empties the room and refurnishes it with exactly those products.",
      challenge: "A pretty render is useless if the furniture in it isn't for sale. The image had to contain only items from the shopping list, so a final check rejects any render with furniture that isn't on it, while a daily spend limit and a queue keep a rush of users from running up the image bill.",
      results: [
        { value: "Real products", label: "Every item in the render is on the list" },
        { value: "Before / after", label: "With a shoppable product list" },
        { value: "Razorpay", label: "Credit packs after a free first design" }
      ],
      highlights: [
        "Sign in, upload one or two photos of a room, then choose the room type, a style and a budget.",
        "Claude Vision analyses the room; gpt-image-1 empties it, then refurnishes it with the products picked for that style and budget.",
        "A check that rejects renders containing furniture that is not on the shopping list.",
        "Before/after result with a shoppable product list and a downloadable image.",
        "First design free, then credit packs through Razorpay; a daily spend kill-switch, and a queue that tells customers they are waiting so they don't resubmit."
      ],
      techStack: ["React", "Vite", "FastAPI", "Supabase", "Claude Vision", "gpt-image-1", "Razorpay"],
      hardSkills: ["Full-Stack Development", "Generative AI", "API Design", "Payments"],
      softSkills: ["Product Strategy", "UX Design", "AI Product Thinking"],
      liveUrl: "https://bedroom-ai.vercel.app",
      featured: true
    },
    {
      id: "loan-app",
      title: "CreditLens — ML Credit Scoring & Loan App",
      outcome: "Credit Decisioning, End to End",
      problem: "Rule-based loan approval misses non-linear risk: high debt hurts self-employed borrowers far more, and risk jumps once credit utilisation passes 70%. Lenders end up approving bad loans or rejecting safe ones.",
      impact: "Built a loan-decisioning app with ML credit scoring, a four-stage eligibility funnel and fairness reporting. All data is synthetic; in a simulated comparison the model's approved pool defaulted 53.7% less than rule-based decisioning.",
      approach: "Generated 20,000 synthetic borrowers with known non-linear risk, trained a gradient-boosted model with SMOTE on the training fold only, set the decision threshold under a precision target, and wrapped it in a four-stage funnel with officer review, audit logs and fairness reports.",
      challenge: "Held to the same precision, a logistic regression caught 59% of defaulters and the gradient-boosted model caught 81%. The work was proving that honestly: a held-out test set, a documented rule-based baseline, and precision and recall checked by income band.",
      results: [
        { value: "0.886", label: "Test-set precision on risk flags" },
        { value: "53.7%", label: "Fewer defaults, simulated" },
        { value: "81% vs 59%", label: "Defaulters caught, GBM vs logistic" }
      ],
      highlights: [
        "Trained a gradient-boosted classifier on 18 borrower features (income, tenure, debt ratio, repayment history) with SMOTE oversampling on the training fold to handle class imbalance.",
        "Designed a four-stage eligibility funnel ending in officer review, where every stage transition writes one append-only audit row.",
        "Built Flask endpoints for real-time scoring (about 9 ms median) that return probability, risk band and the top five reasons, shown on a loan-officer dashboard (vanilla JS + Chart.js).",
        "Reported precision and recall by income band, a band used only for fairness analysis and never as a model feature.",
        "Rate-limited the scoring API with per-field validation errors, and made the synthetic dataset and model retrain reproducible from a seed."
      ],
      techStack: ["Python", "scikit-learn", "imbalanced-learn", "Flask", "SQLite", "Pandas", "Chart.js"],
      hardSkills: ["Predictive Modeling", "Risk Scoring", "Model Validation", "Dashboarding"],
      softSkills: ["Product Strategy", "Fintech Domain Knowledge", "User Experience Design"],
      repoUrl: "https://github.com/CHAITANYA-2002/credit-decision-engine",
      featured: true
    },
    {
      id: "raspberry-pi-chatbot",
      title: "Offline RAG Chatbot on Raspberry Pi 5",
      outcome: "AI That Works Without the Internet",
      problem: "Healthcare teams in low-connectivity areas can't depend on a cloud chatbot: when the network drops, so does the answer.",
      impact: "Built a fully offline chatbot on a Raspberry Pi 5 that answers from local documents using retrieval (LangChain and FAISS) and a quantised local model, improving semantic response accuracy by 40%.",
      approach: "Ran a 4-bit quantised model through Ollama, retrieved the relevant passages from a local FAISS index with LangChain, and served it through a small Flask API that starts with the device.",
      challenge: "Running a capable LLM on a Raspberry Pi 5's 8GB RAM with acceptable latency required aggressive model selection, 4-bit quantization, and a lean orchestration layer — with no GPU and no cloud fallback.",
      results: [
        { value: "100% offline", label: "Zero cloud calls" },
        { value: "40%", label: "Better semantic response accuracy" },
        { value: "Pi 5", label: "8 GB RAM, no GPU" }
      ],
      highlights: [
        "Built retrieval over local documents with LangChain and a FAISS index, so answers come from the material stored on the device.",
        "Compared several 4-bit quantized models through Ollama on the Pi 5 and picked the one that balanced speed and coherent multi-turn answers on that hardware.",
        "Added a conversation memory buffer that keeps the most important history inside the model's 4,096-token context window.",
        "Exposed the assistant through a lightweight Flask API with a local web UI, packaged as a systemd service that starts on boot and restarts after a crash.",
        "Load-tested concurrent sessions, found the device's memory ceiling, and added request queuing so extra users wait instead of crashing it."
      ],
      techStack: ["Python", "Raspberry Pi 5", "Ollama", "LangChain", "FAISS", "Flask", "Linux"],
      hardSkills: ["RAG Pipelines", "Edge LLM Deployment", "Hardware-Software Integration", "Prompt Engineering"],
      softSkills: ["Rapid Prototyping", "Technical Feasibility Study", "Resource Optimization"],
      confidential: true
    },
    {
      id: "healthcare-bi-admin",
      title: "VitalView — Healthcare Equipment Ops & BI",
      outcome: "Lead to Invoice, One Platform",
      problem: "Companies that sell and service lab and diagnostic equipment for hospitals run sales, installed machines, service tickets, AMC renewals and invoices in separate silos, so renewals are missed and SLA breaches go unseen.",
      impact: "Built an operating platform with four permission-scoped portals over one warehouse, covering the full equipment lifecycle from lead to payment. Every record in the demo is synthetic.",
      approach: "Modelled the lifecycle as server-enforced workflows behind role-based access, then layered decision-focused analytics and an ETL pipeline on top.",
      challenge: "Hospitals, OEM partners and the supplier's own staff share one system but must each see only their own data. The API, not the screen, had to be the boundary: row-level scope per portal, state machines that refuse illegal moves, and an audit trail on every write.",
      results: [
        { value: "4 portals", label: "Employee, hospital, OEM, admin" },
        { value: "~35", label: "Granular permission codes" },
        { value: "19 tests", label: "API, authorization, workflows" }
      ],
      highlights: [
        "Built auth and RBAC with PBKDF2 credentials, signed expiring tokens, login lockout and per-user permission overrides; hospital users see only their own machines, tickets and invoices.",
        "Made orders and service tickets server-side state machines: illegal transitions return 409 with the allowed moves, and engineers can resolve but never close their own tickets.",
        "Kept finance consistent: paid invoices are immutable, cancelled orders refuse payment, AR aging is derived from due dates, and every payment writes a ledger row.",
        "Wrote a Python ETL that parses four date formats, imputes missing values with department medians, quarantines anomalies and anonymizes identifiers with salted surrogate keys.",
        "Ships as a SQLite demo with static snapshots on GitHub Pages; the PostgreSQL design (80 OLTP tables plus a 20-table star schema) is checked in and validated by CI."
      ],
      techStack: ["Python", "FastAPI", "Pydantic", "React", "Vite", "Recharts", "SQLite", "PostgreSQL", "pandas", "Docker"],
      hardSkills: ["Business Intelligence", "KPI Modeling", "Data Visualization", "ETL Process"],
      softSkills: ["Stakeholder Management", "Requirement Analysis", "Operational Workflow Design"],
      liveUrl: "https://chaitanya-2002.github.io/client-work/healthcare/"
    },
    {
      id: "healthcare-website",
      title: "Healthcare Firm Website",
      outcome: "Trust-first Web Presence",
      problem: "The firm needed a credible website making services, trust signals, and contact paths easy to understand.",
      impact: "Designed and built a healthcare firm's website around trust: credentials first, services explained plainly, and a short path from the first visit to booking a consultation.",
      approach: "Structured service pages, responsive layouts, contact flows, and calm visual hierarchy.",
      challenge: "Healthcare sites fail when they feel clinical and cold, but also fail when they feel too marketing-heavy. The design challenge was balancing warmth and authority — making a first-time visitor feel safe enough to book a consultation within one scroll.",
      results: [
        { value: "90+", label: "Lighthouse performance score" },
        { value: "JSON-LD", label: "Medical schema for rich search results" },
        { value: "Mobile-first", label: "Figma design system, handed over" }
      ],
      highlights: [
        "Structured a trust-first content hierarchy — credibility statement, then services, then patient testimonials, then a call to action — so an anxious visitor always knows the next step.",
        "Added JSON-LD markup for the MedicalOrganization and LocalBusiness types, so search engines understand the business and can show it as a rich result.",
        "Reached a Lighthouse performance score above 90 by lazy-loading below-the-fold images, deferring non-critical JavaScript and serving WebP.",
        "Built a mobile-first Figma design system (a four-colour palette, two typefaces, reusable components) and handed it over with a style guide.",
        "Kept motion slow and calm with Framer Motion page transitions and scroll reveals, to suit a healthcare brand."
      ],
      techStack: ["React", "Tailwind CSS", "Figma", "Vite", "Framer Motion", "SEO"],
      hardSkills: ["Web Architecture", "SEO Optimization", "Responsive UI", "Performance Tuning"],
      softSkills: ["Brand Positioning", "UX Strategy", "Content Architecture"],
      confidential: true
    },
    {
      id: "mani-doro-jewellery",
      title: "Mani D'Oro — Gold Jewellery Storefront",
      outcome: "Luxury E-commerce Showcase",
      problem: "Handcrafted jewellery sells on emotion and detail, but most small-brand storefronts feel generic and fail to convey craftsmanship or heritage.",
      impact: "Designed and built the storefront for the Mani D'Oro gold-jewellery brand, live on its own domain: a luxury 'Obsidian & Gold' editorial look, a cart, and one-tap WhatsApp enquiries that arrive with the product already filled in.",
      approach: "Built a full-stack TypeScript storefront — React front end, Express server, Drizzle ORM on PostgreSQL — with a mobile-first gallery, lightbox and global cart state, and an in-memory fallback so the shop still runs without a database connection.",
      challenge: "Luxury retail lives or dies on feel. The challenge was engineering interactions — a spring-animated cart drawer, tap-to-zoom lightbox, touch-swipe galleries — that read as 'high-end boutique' rather than 'template store' on any device.",
      results: [
        { value: "WhatsApp", label: "One-tap enquiry with the product filled in" },
        { value: "Cart + reserve", label: "Context state, live subtotal" },
        { value: "Mobile-first", label: "Swipe gallery + zoom lightbox" }
      ],
      highlights: [
        "Built a global cart & reservation system with React Context — a spring-animated slide-in drawer with quantity/size controls, live subtotal, and an animated nav badge that updates instantly.",
        "Crafted a premium dynamic gallery: touch-responsive swiping, a full-screen tap-to-zoom lightbox, overlaid prev/next navigation, synced dot indicators and a thumbnail grid.",
        "Added a WhatsApp enquiry button that pre-fills the product's name, price, size and page link, and a bespoke-commission form for custom sizing and stones.",
        "Designed a fully responsive, mobile-first 'Obsidian & Gold' UI on a curated palette (Obsidian #1d1c12, Cream #fef9e9, Artisanal Gold #795900) with Noto Serif and Manrope.",
        "Shipped on full-stack TypeScript (React 18 + Vite, Express 5 + Drizzle ORM on PostgreSQL), live at manidoroofficial.com."
      ],
      techStack: ["React", "TypeScript", "Vite", "Express", "Drizzle ORM", "PostgreSQL", "Tailwind CSS", "Framer Motion"],
      hardSkills: ["Web Architecture", "E-commerce UX", "Responsive UI", "State Management"],
      softSkills: ["Brand Positioning", "Luxury UX Strategy", "Visual Design"],
      liveUrl: "https://manidoroofficial.com",
      featured: true
    },
    {
      id: "finsight-360",
      title: "FinSight 360 — Financial Operating System",
      outcome: "Connected Personal & Business Finance",
      problem: "Managing multiple fragmented financial tools — separate apps for invoicing, expense tracking, investments, and loan planning — leads to broken workflows, high manual effort, and zero unified analytics.",
      impact: "Built FinSight 360, one financial operating system for individuals, freelancers and small businesses: expenses, invoices, loans, investments and savings goals connected through one domain event bus, with a health score and insights that explain why every number moved.",
      approach: "Every module publishes domain events, and the handlers run inside the same database session. Record one invoice payment and the health score, insights, notifications and audit log are all up to date before the response returns. Money is Decimal end to end.",
      challenge: "Connected modules break when one update leaves the others stale. Handlers run synchronously so the dashboard is never behind, a failing subscriber can never block the payment itself, and the bus can move to Redis or a queue without changing any publisher.",
      results: [
        { value: "8 pillars", label: "Explainable 0–100 health score" },
        { value: "121 tests", label: "73 backend, 48 frontend" },
        { value: "Decimal", label: "Money math end to end" }
      ],
      highlights: [
        "Five connected modules: Expense Intelligence (bank CSV import for HDFC, ICICI, SBI and Axis), Invoices & Receivables, Loan & Credit Center, Investment Center and Savings Goals.",
        "Health score from eight weighted pillars, recomputed on every change and stored as history, each with a plain-English reason; eight deterministic insight analyzers alongside it.",
        "Invoices as a real state machine: illegal transitions and overpayments are rejected, paid invoices can't be edited, and receivables age automatically.",
        "Loan EMI and amortisation in Decimal, FOIR checks and refinancing; investment Sharpe ratio, beta, 1-day 95% VaR and a diversification score from price history.",
        "Expense categoriser (Naive Bayes) exported as reviewable JSON instead of a pickle, with a confidence threshold and keyword-rule fallback; trained on 1,200 synthetic narrations, so the write-up treats its near-perfect score as a ceiling, not a promise."
      ],
      techStack: ["React", "TypeScript", "FastAPI", "SQLAlchemy", "PostgreSQL", "scikit-learn", "Docker"],
      hardSkills: ["Financial Architecture", "Event-Driven Systems", "Data Modeling", "Risk Math"],
      softSkills: ["Product Strategy", "Fintech Literacy", "System Security"],
      repoUrl: "https://github.com/CHAITANYA-2002/Finsight360"
    },
    {
      id: "slopewatch",
      title: "Slopewatch — Landslide Early Warning",
      outcome: "Daily Himalayan Landslide Risk",
      problem: "Landslides are rare — about one per 48,000 cell-days — so a model that always says \"no landslide\" scores 99.998% accuracy and is useless to a field team deciding where to go first.",
      impact: "Built a daily landslide-risk system for the Indian Himalaya on an 11 km grid, from rainfall and terrain, with a map that ranks where a field team should go first.",
      approach: "Pulled NASA landslide records, Copernicus elevation, Open-Meteo weather and OpenStreetMap into a MySQL warehouse, then trained an XGBoost model on case-control samples with time-blocked validation.",
      challenge: "Every design choice had to work against a brutal base rate. Accuracy was meaningless, random splits leaked the future, and a bug in my own sampler would have shipped silently — the write-up walks through six real failures and how each was caught.",
      results: [
        { value: "1 in 48,000", label: "Landslide base rate per cell-day" },
        { value: "82M → 11,955", label: "Cell-days sampled into training rows" },
        { value: "24 + 18", label: "Verification checks and tests" }
      ],
      highlights: [
        "Built the data pipeline from NASA landslide records, Copernicus elevation data, Open-Meteo weather and OpenStreetMap into a MySQL warehouse.",
        "Designed case-control sampling that turns 82 million cell-days into 11,955 training rows without losing the rare positives.",
        "Trained an XGBoost model checked with time-blocked validation and a leakage audit, explained with SHAP.",
        "Shipped a six-view Streamlit app: risk map, district command centre, cell detail, model, offline field reports and history.",
        "Backed the system with 24 automated verification checks and 18 tests."
      ],
      techStack: ["Python", "MySQL", "XGBoost", "SHAP", "Streamlit", "Open-Meteo API"],
      hardSkills: ["Rare-event Modeling", "Geospatial Data", "Data Engineering", "Model Validation"],
      softSkills: ["Problem Framing", "Technical Writing", "Climate Risk Domain"],
      repoUrl: "https://github.com/CHAITANYA-2002/imarticus/tree/main/imarticus%20projects/Capstone%201"
    },
    {
      id: "aml-sentinel",
      title: "AML Sentinel — Money-laundering Triage",
      outcome: "Riskiest 500 Payments First",
      problem: "An anti-money-laundering team that can review about 500 of 450,000 daily payments reads 0.11% of the day. The question was which 500 to open first.",
      impact: "Built a ranker over five million payments so a fixed AML team opens the riskiest 500 a day first, with a 13-page Power BI report on where the risk sits.",
      approach: "Built a SQLite pipeline over IBM's AMLworld synthetic benchmark with hard data-quality gates, then trained a gradient-boosting ranker on past days only and judged it on cases found per analyst hour.",
      challenge: "A textbook red-flag checklist found zero laundering cases, while a rule built from the data itself found 13. The model then had to be judged the way an analyst team works — cases found per hour of review — not on a generic accuracy score.",
      results: [
        { value: "5.08M", label: "Synthetic payments ranked" },
        { value: "37 gates", label: "Data-quality checks that stop the pipeline" },
        { value: "12% → 87%", label: "ACH share of volume vs laundering" }
      ],
      highlights: [
        "Built a SQLite pipeline over 5,078,345 synthetic payments from IBM's AMLworld benchmark.",
        "Added 37 data-quality gates that stop the pipeline if any count drifts.",
        "Trained a gradient-boosting ranker on past days only, judged on cases found per analyst hour.",
        "Found that ACH is 12% of payments but 87% of labelled laundering — the finding that reshaped the triage rule.",
        "Delivered a 13-page Power BI report from business problem to recommended actions."
      ],
      techStack: ["SQL", "SQLite", "Python", "scikit-learn", "networkx", "Power BI"],
      hardSkills: ["Financial Crime Analytics", "Ranking Models", "Data Quality", "Dashboarding"],
      softSkills: ["Fintech Domain Knowledge", "Data Storytelling", "Operational Design"],
      repoUrl: "https://github.com/CHAITANYA-2002/imarticus/tree/main/imarticus%20projects/capstone%20-powerbi/blog"
    },
    {
      id: "ipo-predictor",
      title: "Primary Desk — IPO Listing-Day Predictor",
      outcome: "Subscribe or Avoid, Before Day One",
      problem: "A retail investor applying for an Indian IPO sees the final-day subscription book and has to decide before listing day. A long queue usually means a jump, but subscription numbers have inflated so much over the years that yesterday's \"100x is safe\" rule no longer holds.",
      impact: "Built a model that predicts an Indian mainboard IPO's listing-day gain the moment subscription closes, with a calibrated 80% range, a Subscribe or Avoid call and the reasons behind it. Following its calls earned more than applying to every IPO, in a backtest and in a one-time forward test.",
      approach: "Joined 652 IPOs from Kaggle to NSE symbols and Yahoo Finance listing prices, cleaned them to 634 (Jan 2010 to May 2026), and built 18 features known before listing. Tuned a Random Forest with year-fold time-series cross-validation, kept 2024–26 as a hidden final exam, and retrained it every quarter (walk-forward).",
      challenge: "A model trained once and frozen lost to a simple subscription lookup on 2024–26, because subscription had inflated. Retraining every quarter fixed the ranking, but the lookup still matched the model on exact-gain error, so the project says so openly and judges the model on what it is good at: ranking IPOs and the apply-or-skip call, measured in rupees with the allotment lottery priced in.",
      results: [
        { value: "0.71", label: "Spearman ranking on unseen 2024–26 IPOs" },
        { value: "₹30,588", label: "Following its calls, vs ₹24,506 applying to all" },
        { value: "78 new IPOs", label: "One-time forward test, Jun–Nov 2026" }
      ],
      highlights: [
        "Cross-checked listing prices against the NSE open from Yahoo Finance after fixing its split adjustment: 95% of the 499 checkable prices agreed.",
        "Validated with year folds and a 7-day gap instead of a shuffled KFold, so every score is on a year the model had never seen.",
        "Added conformal calibration so the 80% range really holds about 80% of outcomes (79% on 2024–26, 87% in the forward test), and SHAP reasons for every call.",
        "Backtested the way a retail investor applies: one lot per IPO with the allotment lottery, plus a bootstrap showing the edge over applying to everything is real (95% interval ₹1,241 to ₹11,978).",
        "Shipped Primary Desk, a Streamlit app with a research note per issue, a planner to compare open issues, a market-heat monitor and a hash-chained ledger of calls locked before listing."
      ],
      techStack: ["Python", "pandas", "scikit-learn", "SHAP", "Streamlit", "yfinance"],
      hardSkills: ["Time-series Validation", "Walk-forward Retraining", "Conformal Prediction", "Backtesting"],
      softSkills: ["Honest Reporting", "Investor Domain Knowledge", "Data Storytelling"],
      repoUrl: "https://github.com/CHAITANYA-2002/imarticus/tree/main/imarticus%20projects/ML/ipo-listing-predictor"
    },
    {
      id: "superfox-roam",
      title: "Superfox Roam — Travel Platform",
      outcome: "A Travel Business, Fully Online",
      problem: "A Jaipur travel company needed one platform that sells holidays online and gives its sales team a place to work every enquiry.",
      impact: "Built the agency's whole business online: 30 holiday packages, an AI trip planner, booking with customer accounts, and the sales and admin back office that runs it.",
      approach: "Paired a public storefront with an operations side: pre-rendered package pages for search, an AI planner for intent, and a sales workspace and admin console with roles for follow-through. A React front end talks to one Hono API with Drizzle on Postgres.",
      challenge: "A travel site lives or dies on two things at once: being found on search, and turning a vague \"somewhere in Kerala\" into a bookable plan before the visitor leaves. The platform had to rank every package page and still feel like talking to a planner.",
      results: [
        { value: "30 packages", label: "Curated itineraries, plus a travel blog" },
        { value: "238 pages", label: "Pre-rendered so each one can rank" },
        { value: "368 tests", label: "Run against a real Postgres" }
      ],
      highlights: [
        "Public site with 30 curated holiday packages, group departures with live seat counts, travel themes and a blog.",
        "AI trip planner (Gemini) that drafts a day-by-day itinerary in about two minutes, to edit, share or download.",
        "Booking with verified customer accounts; Razorpay checkout is built in and switches on with the client's payment account, until then checkout sends a booking request.",
        "Sales workspace and admin console with roles, so every enquiry has an owner.",
        "Hardened through a full QA and security audit: 368 tests on real Postgres, a strict content security policy and a 288-page crawl with no errors; it now runs on Cloudflare Workers."
      ],
      techStack: ["React 19", "TypeScript", "Tailwind CSS", "Hono", "Drizzle", "PostgreSQL (Neon)", "Gemini", "Cloudflare Workers"],
      hardSkills: ["Full-Stack Development", "AI Product Design", "SEO Architecture", "Payments"],
      softSkills: ["Product Strategy", "Travel Domain", "Sales Workflow Design"],
      liveUrl: "https://superfox-roam-demo.superfoxroam.workers.dev"
    },
    {
      id: "interviewly",
      title: "Interviewly — AI Interviewer",
      outcome: "Plans, Runs & Scores Interviews",
      problem: "Practice interviews either praise every answer or are easy to bluff. The brief was an interviewer that is hard to fake but never unfair.",
      impact: "Built an AI interviewer that plans, runs, scores and reports a full job interview from a resume and a target role, by voice or text.",
      approach: "Designed a four-stage Gemini pipeline — plan, live interviewer, per-answer evaluator, final report — and built the interface and LLM layer around it, with partner teams supplying the speech and body-language models.",
      challenge: "An evaluator that is too generous is useless and one that is too harsh is unfair. Every score had to point to evidence in the answer, and body-language signals had to stay coaching-only, never part of the score.",
      results: [
        { value: "4 stages", label: "Plan, interview, evaluate, report" },
        { value: "Voice + text", label: "Answers transcribed with Whisper" },
        { value: "Evidence-based", label: "Every score shows its reason" }
      ],
      highlights: [
        "Four-stage Gemini pipeline: interview plan, live interviewer, per-answer evaluator and final report.",
        "Voice answers transcribed by a Whisper speech service.",
        "Candidate studio with camera preview, screen share and local recording.",
        "Review workspace with per-answer scores, evidence and what to work on next.",
        "Reviewer console where body-language signals are shown as coaching only, never scored."
      ],
      techStack: ["Next.js 16", "TypeScript", "Gemini", "Whisper", "FastAPI", "Render"],
      hardSkills: ["LLM Orchestration", "Evaluation Design", "Voice Interfaces", "Prompt Engineering"],
      softSkills: ["Hiring Domain", "Responsible AI", "Cross-team Integration"],
      liveUrl: "https://interviewly-ow35.onrender.com",
      liveNote: "Runs on free hosting, so the first visit can take about 30 seconds to wake up."
    },
    {
      id: "alsisar-haveli",
      title: "Alsisar Haveli — Heritage Hotel System",
      outcome: "Pitch Concept · Website + Hotel OS",
      problem: "An 1892 haveli hotel in Jaipur had a website with no rates, room details or menu, and sent every booking away to third-party sites.",
      impact: "Designed a pitch concept: a royal storytelling website plus one operating system for guests and every hotel department.",
      approach: "Led with the story — a site that walks through the haveli room by room — then gave direct booking a reason to exist and connected guests and staff to the same live system.",
      challenge: "Heritage hotels lose margin to booking sites because their own site gives guests no reason to book direct. The concept had to beat the OTAs on price and on experience without losing the haveli's character.",
      results: [
        { value: "Direct rate", label: "Always below the booking sites" },
        { value: "9 roles", label: "The guest plus eight staff roles" },
        { value: "My Stay", label: "Guest portal for food, rooms, bills" }
      ],
      highlights: [
        "Story-led website that walks through the haveli room by room.",
        "Direct booking with a rate the system never lets rise above the booking sites.",
        "Guest \"My Stay\" portal: order food, housekeeping and maintenance requests, bill and pre-check-in.",
        "Sign-in for eight staff roles (owner, manager, front desk, kitchen, housekeeping, maintenance, concierge, accounts) with live boards, a room board, rates and the menu; the owner sees occupancy, ADR, RevPAR and commission saved.",
        "Munshi ji, a rule-based guest assistant that answers in Hinglish and that staff can teach new answers."
      ],
      techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Neon Postgres", "Vercel"],
      hardSkills: ["Hospitality Systems", "Booking Flows", "Role-based Access", "Web Architecture"],
      softSkills: ["Brand Storytelling", "Pitching", "Operational Design"],
      liveUrl: "https://alsisar-haveli-demo.vercel.app"
    },
    {
      id: "flowops-sdr",
      title: "FlowOps — AI Sales Outreach Agent",
      outcome: "Researches, Writes & Follows Up",
      problem: "Founders know outbound works but cannot spend hours a day researching prospects, writing emails and following up.",
      impact: "Built a working client demo of an AI sales development rep that researches prospects, writes personal outreach, follows up and books meetings for a human to close. The prospects are fictional and no email is ever really sent.",
      approach: "Combined prospect research and fit scoring with personalised five-touch sequences, reply classification and a gate of 11 deliverability and compliance checks before anything sends.",
      challenge: "Outbound at scale usually means spam. The agent had to write like a person who had done the research, know when to stop, and never send anything that would burn the sender's domain.",
      results: [
        { value: "11 checks", label: "Deliverability and compliance per send" },
        { value: "4 reply types", label: "Interested, objection, not now, referral" },
        { value: "5 touches", label: "Personalised sequence per prospect" }
      ],
      highlights: [
        "Prospect research and fit scoring before any email is written.",
        "Personalised five-touch email sequences, from a trigger-based intro to a polite break-up.",
        "Reply classification: interested, objection, not now and referral.",
        "11 deliverability and compliance checks before every send, with domain warm-up, daily caps and an automatic pause on a bounce spike.",
        "Live console: run two weeks of outbound, approve drafts, reply as a prospect, and test any prospect in the Gate lab."
      ],
      techStack: ["JavaScript (ES modules)", "Rules Engine", "Node test runner"],
      hardSkills: ["Agent Design", "Simulation", "Email Deliverability", "Classification"],
      softSkills: ["B2B Sales", "Compliance Awareness", "Go-to-market"],
      liveUrl: "https://chaitanya-2002.github.io/client-work/sdr-email-agent-demo/sdr-client-demo.html"
    },
    {
      id: "briefcase",
      title: "Briefcase — Private AI Legal Review",
      outcome: "Legal Review That Never Leaves the Laptop",
      problem: "Indian lawyers cannot paste client contracts and pleadings into a cloud chatbot, yet reading every clause by hand is slow and easy to get wrong.",
      impact: "Built a desktop app that reviews whole contracts, plaints, notices, judgments, deeds, affidavits and wills on the lawyer's own computer, ties every point to the exact words, and writes the lawyer's decisions back into their original Word file as tracked changes.",
      approach: "A local model (gemma3:4b through Ollama) reviews the document part by part in the background, while deterministic checks for Indian law, limitation and quotes run without AI and keep the model honest.",
      challenge: "A 4-billion-parameter model on a 4 GB laptop GPU makes specific, repeatable mistakes: invented case names, wrong notice periods, quotes that are not in the document. Each one seen in real runs is now caught by a plain rule, not by hoping the model behaves.",
      results: [
        { value: "0 bytes", label: "Of document text sent online" },
        { value: "16 rules", label: "Indian-law contract checks, no AI" },
        { value: "199 tests", label: "Run before every desktop build" }
      ],
      highlights: [
        "Every quote matched against the source as verified, close match or not found; a second AI pass marks weak points as doubtful.",
        "Indian-law checks with no AI: s.27 non-competes, unilateral arbitrators, s.138 notice periods, IPC to BNS mapping after 1 July 2024.",
        "Limitation calculator that follows ss.4 and 12 of the Limitation Act, with court holidays and calendar export.",
        "Drafting from the lawyer's facts only, court bundles with an index and page numbers, and Hindi ↔ English translation with number checks.",
        "Team mode with partner review and an audit trail, optional AES-256 encryption at rest, and a per-user Windows installer."
      ],
      techStack: ["Python", "FastAPI", "SQLite / SQLCipher", "Ollama", "Tesseract OCR", "Vanilla JS"],
      hardSkills: ["Local LLMs", "Legal Tech", "Guardrail Design", "Desktop Packaging"],
      softSkills: ["Domain Research", "Privacy by Design", "Product Ownership"],
      tourUrl: "https://chaitanyakhurana.com/briefcase/"
    },
    {
      id: "abharsh",
      title: "ABHARSH — Lab Website & Management Software",
      outcome: "From Testing Machine to Report, One Portal",
      problem: "A pathology lab runs several blood-testing machines for human and animal samples, and many people need the results: hospitals that send samples, lab staff, the labs themselves, admins, the owner and patients.",
      impact: "Built ABHARSH Healthcare's public website and the lab management software behind it: results come from the testing machines into the software, reports are made there, and every role signs in to the same portal.",
      approach: "One Django platform for the website and the software, with role-based sign-in so hospitals, employees, labs, admins and the owner each see only their part of the work, and patients get their own portal.",
      challenge: "Every analyser sends results its own way, and human and veterinary samples need their own reports. All of it had to land in one system that each role can trust.",
      results: [
        { value: "Human + vet", label: "Blood-test reports for both" },
        { value: "5 roles", label: "Hospital, employee, lab, admin, owner" },
        { value: "1 platform", label: "Website, software and patient portal" }
      ],
      highlights: [
        "Results flow from the lab's blood-testing machines into the software, ready for reporting.",
        "Reports for human and animal blood tests from the same system.",
        "Separate sign-in for hospitals, employees, labs, admins and the owner.",
        "Patient portal: sign in, create an account, or fetch results with a receipt number.",
        "Public website with services, health packages, labs, team, careers and enquiries."
      ],
      techStack: ["Django", "Python", "Role-based Portals"],
      hardSkills: ["Lab Systems", "Instrument Data", "Role-based Access", "Healthcare Web"],
      softSkills: ["Client Delivery", "Operational Design", "Stakeholder Management"],
      privateNote: "The live site is temporarily offline. I can walk you through the platform on a call."
    }
  ],

  experience: [
    {
      role: "AI Developer & Technical Product Manager",
      company: "Self-Employed (Freelance)",
      duration: "Jul 2024 – Present",
      summary: "Projects on this site, built for clients and as working demos: AI agents, fintech, healthcare, data platforms and websites, from concept to deployment.",
      bullets: [
        "AI agents: Aria, a clinic front desk that books and phones patients in English, Hindi and Hinglish; FlowOps, a sales outreach agent; a lifecycle email agent for lenders; and Interviewly, an AI interviewer that plans, runs and scores interviews.",
        "Private and generative AI: Briefcase, legal review on a local model that never leaves the lawyer's laptop; Humorah, which turns a room photo into a shoppable redesign; and an offline RAG chatbot on a Raspberry Pi 5 (LangChain, FAISS) for low-connectivity healthcare, improving semantic response accuracy 40%.",
        "Revenue operations: led product strategy, PRDs and architecture for an AI RevOps platform, with a RAG knowledge base (BM25, chunking, metadata tagging), support, risk and response-quality agents, and a Stripe analytics + CRM dashboard for MRR, ARR, churn, LTV and customer health.",
        "Fintech: product manager and lead engineer on a P2P lending platform with XGBoost credit scoring, cutting loan defaults 20% and approval cycles 35%; plus CreditLens credit decisioning, the FinSight 360 finance OS, and AML Sentinel, which ranks the riskiest 500 payments a day; and an IPO listing-day predictor whose calls beat applying to every IPO.",
        "Healthcare: ABHARSH, a live lab website and software that turns blood-testing machine results into human and vet reports; VitalView, an equipment ops and BI platform with four portals; a healthcare employee and lab data system in Flask (scalability up 40%, manual HR work down 35%); and a healthcare firm website.",
        "Web and data: the Superfox Roam travel platform, the Alsisar Haveli hotel website and OS, the Mani D'Oro jewellery storefront, Slopewatch landslide early warning, and reusable NLP pipelines with BERT and LSTM."
      ],
      techStack: ["Python", "TypeScript", "React", "Next.js", "FastAPI", "Flask", "LangChain", "Ollama", "XGBoost", "PostgreSQL", "Power BI", "Raspberry Pi"],
      hardSkills: ["RAG Pipelines", "Agent Design", "Credit Scoring", "SaaS Analytics", "NLP"],
      softSkills: ["Product Strategy", "PRD Writing", "Stakeholder Management", "Solution Architecture"]
    },
    {
      role: "Salesforce Quality Assurance Intern",
      company: "Cyntexa",
      duration: "Feb 2024 – Jul 2024",
      summary: "Owned the QA lifecycle for Salesforce CRM releases, working directly with Product Owners.",
      bullets: [
        "Maintained 95% pre-launch defect resolution with zero post-deployment issues.",
        "Tested Sales Cloud, Service Cloud, Experience Cloud and CPQ: functional, regression, API and performance testing inside Agile sprints.",
        "Built Postman API collections and Selenium automation to catch issues before production.",
        "Led UAT sessions and feature demos with clients, turning feedback into 12 backlog items shipped across 2 sprints.",
        "Improved on-time release delivery 20% through tighter alignment between QA, engineering and product."
      ],
      techStack: ["Salesforce", "Selenium", "Postman", "JIRA", "Agile"],
      hardSkills: ["Test Automation", "API Testing", "Regression Testing", "UAT"],
      softSkills: ["Acceptance Criteria", "Client Demos", "Cross-functional Collaboration"]
    },
    {
      role: "Data Scientist",
      company: "Aru Technologies",
      duration: "Aug 2023 – Jan 2024",
      summary: "Credit risk scoring and BI that leadership tracked every week.",
      bullets: [
        "Built and deployed a credit risk scoring engine (XGBoost, Random Forest) into production lending decisions, reducing borrower default rates 20%.",
        "Designed automated ETL pipelines consolidating KYC, financial history and repayment data from multiple sources.",
        "Built Power BI dashboards for credit trends, customer segmentation and portfolio performance, used in weekly leadership reviews.",
        "Wrote monitoring for model accuracy, feature importance and data drift over time.",
        "Delivered a fleet sustainability dashboard combining telematics from multiple vendors to track efficiency and emissions."
      ],
      techStack: ["Python", "XGBoost", "scikit-learn", "SQL", "MySQL", "Power BI"],
      hardSkills: ["Predictive Modeling", "ETL Pipelines", "Model Monitoring", "Dashboarding"],
      softSkills: ["Data Storytelling", "Business Analysis", "Executive Reporting"]
    },
    {
      role: "Cloud SDE Intern",
      company: "Celebal Technologies",
      duration: "May 2023 – Jul 2023",
      summary: "A MERN inventory system with microservices and real-time sync.",
      bullets: [
        "Built a MERN-stack inventory management system (MongoDB, React, Node.js) with microservices and real-time sync, improving backend performance 22%.",
        "Designed modular REST APIs alongside senior developers.",
        "Worked with CI/CD pipelines, Git workflows and Docker in production."
      ],
      techStack: ["MongoDB", "React", "Node.js", "Docker", "REST APIs"],
      hardSkills: ["API Design", "Microservices", "Containerization"],
      softSkills: ["Agile Development", "Technical Problem Solving"]
    },
    {
      role: "Azure Developer Intern",
      company: "Microsoft",
      duration: "May 2022 – Aug 2022",
      summary: "CI/CD, monitoring and cost control on Azure.",
      bullets: [
        "Cut deployment time 15% by optimizing CI/CD pipelines with GitHub Actions.",
        "Tuned application performance with Azure Monitor and Application Insights.",
        "Built and deployed a web app on Azure App Services and Storage Accounts.",
        "Learned SLA compliance and cost optimization through real-time performance tracking."
      ],
      techStack: ["Azure App Services", "Azure Monitor", "Application Insights", "GitHub Actions"],
      hardSkills: ["CI/CD", "Cloud Monitoring", "Azure Deployment"],
      softSkills: ["Technical Research", "Cost Awareness"]
    },
    {
      role: "Software Development Intern",
      company: "STPI (Software Technology Parks of India)",
      duration: "Oct 2021",
      summary: "Systems programming in C++.",
      bullets: [
        "Wrote a C++ file-handling program (create, read, write, append) that processed large datasets 70% faster through better data structures.",
        "Built a CLI for the file operations, with error handling and fault tolerance."
      ],
      techStack: ["C++", "Linux", "Git"],
      hardSkills: ["Data Structures", "File I/O", "Debugging"],
      softSkills: ["Documentation", "Version Control"]
    }
  ],

  skills: {
    "Product & Business Strategy": [
      "Product Strategy & Vision", "KPI Design (North Star)", "A/B Testing & Experimentation",
      "Data-Driven Decision Making", "Customer Journey Mapping", "Product Analytics (Mixpanel/Amplitude)",
      "Pricing & Monetization Strategy", "Stakeholder Communication", "Structured Thinking (MECE)",
      "Documentation (PRDs/RFCs)", "Negotiation & Influence", "Product Discovery (Dual Track Agile)"
    ],
    "AI & Data Engineering": [
      "Feature Engineering", "Model Evaluation (Precision/Recall/F1)", "MLOps (Deployment & Monitoring)",
      "Vector Databases (FAISS/Pinecone)", "Embeddings & Similarity Search", "LLM Fine-tuning",
      "Prompt Optimization", "API Integration (OpenAI/HuggingFace)", "Anthropic / Claude API",
      "Experiment Tracking (MLflow)", "Keras / scikit-learn"
    ],
    "Data & Business Intelligence": [
      "Advanced SQL (Window Functions)", "Data Visualization (Tableau/Power BI)", "Dashboard Design",
      "Business Intelligence", "Data Storytelling", "Excel (Advanced/Pivot/Forecasting)",
      "Metrics Analysis", "Cohort Analysis", "ETL Pipelines"
    ],
    "Cloud & System Architecture": [
      "System Design (HL Architecture)", "Microservices Architecture", "REST API Design",
      "Authentication (JWT/OAuth)", "Kubernetes Foundations", "Infrastructure as Code (Terraform)",
      "Monitoring & Logging (Prometheus/Grafana)", "Scalability & Load Handling",
      "Stripe API Integration", "Node.js / Express", "MongoDB"
    ]
  },

  publications: [
    {
      title: "Review on Digital Watermarking Techniques and Its Retrieval",
      venue: "IEEE ICFIRTP 2022",
      doi: "10.1109/ICFIRTP56122.2022.10059440",
      href: "https://doi.org/10.1109/ICFIRTP56122.2022.10059440",
      year: "2022",
      type: "Conference Paper",
      publisher: "IEEE",
      coAuthors: "Co-authored",
      techStack: ["MATLAB", "Signal Processing Toolbox", "LaTeX"],
      hardSkills: ["Digital Watermarking", "Steganography", "Signal Processing", "Benchmarking"],
      softSkills: ["Academic Research", "Technical Writing", "Conference Presentation"],
      description: "Co-authored peer-reviewed research on security and privacy in digital watermarking; presented findings at an international conference. Covers spatial and frequency-domain embedding techniques, robustness evaluations, and retrieval performance benchmarks."
    }
  ],

  patents: [
    {
      title: "AI Based Smart Glasses for Determining Retinal Stress",
      authority: "Controller General of Patents, Designs & Trademarks, Government of India",
      status: "Published: Mar 2026",
      id: "Application No: 489030-001",
      href: "https://iprsearch.ipindia.gov.in/",
      year: "2026",
      type: "Design Patent",
      publisher: "Indian Patent Journal (03/2026)",
      coAuthors: "Co-inventor",
      techStack: ["Python", "OpenCV", "Embedded C"],
      hardSkills: ["Computer Vision", "Retinal Analysis", "Biomedical Engineering", "Edge AI"],
      softSkills: ["Intellectual Property Drafting", "Product Innovation", "R&D Leadership"],
      description: "Co-inventor on a design application published in the Indian Patent Journal for AI-based smart glasses that flag retinal stress. A design registration protects the product's shape and appearance, not the AI method inside it."
    }
  ],
  certifications: [
    {
      title: "Microsoft Certified: Azure AI Engineer Associate",
      issuer: "Microsoft",
      year: "2025",
      id: "AI-102",
      vendor: "microsoft",
      logo: "/assets/logos/msft.png",
      foundation: "Azure AI Studio // OpenAI Orchestration",
      rationale: "Formalizing the ability to architect RAG pipelines and cognitive services at an enterprise scale, bridging the gap between raw LLMs and production-ready AI products.",
      competencies: ["Cognitive Search", "Vectorization", "Prompt Engineering", "Model Deployment"]
    },
    {
      title: "Generative AI Fundamentals",
      issuer: "Databricks",
      year: "2024",
      vendor: "databricks",
      logo: "/assets/logos/databricks.png",
      foundation: "Unity Catalog // Databricks Dolly // MLflow",
      rationale: "Mastering the Databricks Lakehouse architecture to scale Generative AI. Focuses on data-centric AI, model evaluation, and governance through Unity Catalog.",
      competencies: ["Lakehouse Architecture", "LLM Evaluation", "Feature Store", "Data Governance"]
    },
    {
      title: "Databricks Lakehouse Fundamentals",
      issuer: "Databricks",
      year: "2024",
      vendor: "databricks",
      logo: "/assets/logos/databricks.png",
      foundation: "Data Lakehouse // Delta Lake // Unity Catalog",
      rationale: "Mastering the unified management architecture that combines the performance of data warehouses with the flexibility of data lakes. Focuses on operational efficiency and data democratization.",
      competencies: ["Delta Lake Architecture", "Lakehouse Lifecycle", "Unifying Analytics", "Data Warehouse Convergence"]
    },
    {
      title: "Microsoft Fabric Analytics Engineer Associate",
      issuer: "Microsoft",
      year: "2024",
      id: "DP-600",
      vendor: "microsoft",
      logo: "/assets/logos/msft.png",
      foundation: "OneLake // Synapse // Power BI",
      rationale: "Orchestrating the end-to-end data lifecycle in a unified SaaS environment. Ensuring that data-to-decision latency is minimized through optimized Lakehouse patterns.",
      competencies: ["OneLake Governance", "Synapse Data Eng", "Real-time Intelligence", "DAX Optimization"]
    },
    {
      title: "Oracle Cloud Infrastructure Foundations",
      issuer: "Oracle",
      year: "2025",
      vendor: "oracle",
      logo: "/assets/logos/oracle.png",
      foundation: "OCI Gen 2 // IAM // VCN Design",
      rationale: "Ensuring cross-cloud operational resilience. Mastering OCI's core infrastructure primitives to build secure, scalable, and multi-cloud architectural foundations.",
      competencies: ["Cloud Security", "VCN Configuration", "Compute Architecture", "Storage Orchestration"]
    },
    {
      title: "Oracle Cloud Infrastructure Data Foundations",
      issuer: "Oracle",
      year: "2025",
      vendor: "oracle",
      logo: "/assets/logos/oracle.png",
      foundation: "Autonomous DB // ADW // Big Data",
      rationale: "Leveraging high-performance autonomous data systems. Focuses on automating data warehousing and analytics workflows to drive high-density business intelligence.",
      competencies: ["Autonomous Database", "Data Lake Integration", "OCI Analytics", "ETL Automation"]
    },
    {
      title: "AWS — The Elements of Data Science",
      issuer: "Amazon Web Services",
      year: "2024",
      vendor: "aws",
      logo: "/assets/logos/aws.svg",
      foundation: "SageMaker // ML Workflow // Model Eval",
      rationale: "Grounding the end-to-end machine-learning workflow on AWS — from problem framing and feature engineering to model evaluation and the deployment trade-offs that decide whether a model survives production.",
      competencies: ["ML Workflow", "Feature Engineering", "Model Evaluation", "Bias-Variance Trade-offs"]
    }
  ],
  education: [
    {
      degree: "B.Tech in Computer Science and Engineering",
      university: "Rajasthan Technical University",
      location: "India",
      gpa: "8.96 / 10",
      duration: "2020 – 2024",
      modules: ["Data Structures", "Cloud Computing", "ML/AI", "DBMS", "Java", "Linux", "UNIX", "System Design"],
      dissertation: "Developed a QR Code-based Medicine Inventory System for real-time retrieval of medicine details and purchase locations."
    }
  ]
};
