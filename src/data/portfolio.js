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
      id: "stripe-crm-dashboard",
      title: "Stripe Analytics + CRM Dashboard",
      outcome: "Team's Daily Source of Truth",
      problem: "A SaaS team had no real-time view of revenue health — MRR, churn and trial conversion lived in spreadsheets updated by hand.",
      impact: "Built a real-time subscription-analytics + CRM platform that became the team's daily source of truth, cutting reporting from hours to minutes.",
      approach: "Modeled raw Stripe data into MRR/ARR/churn/LTV/trial-conversion metrics, layered a multi-pipeline CRM, and automated a customer-health signal engine.",
      challenge: "Revenue truth is scattered across Stripe objects (subscriptions, invoices, charges, refunds) with currency pools and billing intervals that never reconcile cleanly. The system had to compute defensible MRR and churn while flagging at-risk accounts before a human noticed them.",
      results: [
        { value: "hrs → mins", label: "Reporting time collapsed" },
        { value: "8 signals", label: "Auto customer-health flags" },
        { value: "USD + INR", label: "Multi-currency revenue pools" }
      ],
      highlights: [
        "Computed MRR, ARR, churn, LTV, ARPU and trial-conversion from raw Stripe entities with currency-pool and billing-interval normalization — the team's daily source of truth.",
        "Built an automated customer-health system detecting 8 risk signals (failed payments, trial expiries, cancellations) and auto-creating prioritized sales cases.",
        "Shipped a multi-pipeline CRM (signup, trial, win-back) with case journeys, activity timelines and AI next-step suggestions.",
        "Delivered a React + Vite + Tailwind front end with light/dark theming, deployed as a self-contained demo that runs entirely on mock data.",
        "Backed by a Node + MySQL service layer with type-safe queries and webhook-driven sync."
      ],
      techStack: ["React", "TypeScript", "Vite", "Node.js", "MySQL", "Stripe API", "Tailwind CSS"],
      hardSkills: ["Revenue Analytics", "CRM Systems", "Data Modeling", "Dashboarding"],
      softSkills: ["Product Strategy", "Stakeholder Reporting", "SaaS Domain Knowledge"],
      liveUrl: "https://chaitanya-2002.github.io/client-work/helix/",
      featured: true
    },
    {
      id: "llm-email-agent",
      title: "LLM Lifecycle Email Agent",
      outcome: "Signup → Trial → Win-back",
      problem: "Lifecycle emails were manual and inconsistent — and letting an LLM write them risked hallucinated offers or unreviewed sends.",
      impact: "Shipped an AI email agent on the Anthropic Claude API that drafts lifecycle messages behind truth-only guardrails and one-click human approval.",
      approach: "Designed stage-specific reusable prompt templates, a grounding/guardrail layer, and a human-in-the-loop review step before any send.",
      challenge: "An autonomous email agent is one hallucinated promise away from a compliance incident. The hard part was letting the model write freely while a deterministic gate guaranteed every claim was grounded and a human approved each send.",
      results: [
        { value: "3 stages", label: "Signup, trial, win-back" },
        { value: "Human-gated", label: "Review before every send" },
        { value: "Claude API", label: "Anthropic-powered drafting" }
      ],
      highlights: [
        "Built signup → trial → win-back flows on the Anthropic / Claude API with stage-specific, reusable prompt templates.",
        "Added a grounding layer and hallucination guardrails so drafts only reference real account data, with one-click human review before send.",
        "Packaged client-facing demos (a finance lifecycle agent and an outbound SDR agent) behind multi-check compliance and deliverability gates, deployed to GitHub Pages."
      ],
      techStack: ["Anthropic Claude API", "Python", "Node.js", "Prompt Engineering", "REST API"],
      hardSkills: ["LLM Orchestration", "Prompt Engineering", "Guardrail Design", "Agent Design"],
      softSkills: ["Lifecycle Marketing", "Compliance Awareness", "Human-in-the-loop Design"],
      liveUrl: "https://chaitanya-2002.github.io/client-work/finance-email-agent-demo/client-demo.html",
      featured: true
    },
    {
      id: "rag-knowledge-base",
      title: "RAG Knowledge-Base & Semantic Search",
      outcome: "+40% Search Accuracy",
      problem: "Product LLM features returned generic, ungrounded answers and couldn't cite where the information came from.",
      impact: "Architected a retrieval-augmented generation layer that grounds answers in source documents and lifted semantic search accuracy 40%.",
      approach: "Designed document ingestion, chunking and vector embeddings, then a prompt-construction and grounding layer over the retriever.",
      challenge: "Naive RAG retrieves plausible-but-wrong chunks and the LLM confidently runs with them. Source-grounded answers meant tuning chunking, embeddings and the grounding prompt so retrieval precision actually mapped to answer quality.",
      results: [
        { value: "+40%", label: "Semantic search accuracy" },
        { value: "+25%", label: "User engagement" },
        { value: "Source-cited", label: "Grounded answers" }
      ],
      highlights: [
        "Built a document ingestion → chunking → vector embedding pipeline for semantic search over a product knowledge base.",
        "Designed the prompt-construction and grounding layer that cut hallucinations and returned source-grounded answers across the product's LLM features.",
        "Tuned retrieval (chunk size, top-k, similarity) against an eval set — lifting semantic search accuracy 40% and user engagement 25%."
      ],
      techStack: ["Python", "LangChain", "Embeddings", "Vector Search", "FAISS", "Anthropic Claude API"],
      hardSkills: ["RAG Pipelines", "Semantic Search", "Embeddings", "LLM Evaluation"],
      softSkills: ["Technical Discovery", "Quality Benchmarking", "Iterative Tuning"]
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
      title: "HUM.AI — AI Interior Design App",
      outcome: "Photo → Redesign + Shoppable Products",
      problem: "Redesigning a room is intimidating — people can't visualize the options and don't know what to buy or whether it fits their budget.",
      impact: "Built a full-stack AI interior-design app that turns a bedroom photo into multiple redesigns and matches real, in-budget furniture products with direct purchase links.",
      approach: "Designed an upload → theme → budget flow, a product-selection engine that picks items by theme and budget tier, and a Replicate-powered generation step that renders the redesigned room using those products as context.",
      challenge: "Generic AI room renders look pretty but aren't actionable — you can't buy what's in the picture. The hard part was grounding generation in a real product catalog so the output is both visually convincing and shoppable within the user's budget.",
      results: [
        { value: "Before / after", label: "Tabbed redesign comparison" },
        { value: "Budget-matched", label: "Real products with buy links" },
        { value: "Replicate AI", label: "adirik/interior-design model" }
      ],
      highlights: [
        "Built the full stack: React + Vite front end, FastAPI (Python 3.11) back end, and Supabase (PostgreSQL + Storage) for products, jobs and generated results.",
        "Designed a product-selection engine that filters a furniture catalog by theme and budget tier, then feeds those items as context into the Replicate adirik/interior-design model so the render reflects buyable products.",
        "Delivered a before/after experience with tabbed design variants and product recommendation cards carrying direct purchase links.",
        "Deployed as a live product — front end on Vercel, FastAPI back end on Render with auto-generated API docs — wired to auto-deploy from GitHub."
      ],
      techStack: ["React", "Vite", "FastAPI", "Python", "Supabase", "Replicate"],
      hardSkills: ["Full-Stack Development", "Generative AI", "API Design", "Data Modeling"],
      softSkills: ["Product Strategy", "UX Design", "AI Product Thinking"],
      liveUrl: "https://bedroom-ai.vercel.app",
      featured: true
    },
    {
      id: "loan-app",
      title: "CreditLens — ML Credit Scoring & Loan App",
      outcome: "20% Default Reduction",
      problem: "Loan evaluation needed a clearer application flow and smarter risk signals before approval decisions.",
      impact: "Built a loan workflow with ML-assisted credit scoring that reduced default rates by 20%.",
      approach: "Designed borrower intake, eligibility checks, scoring logic, and dashboards for decision visibility.",
      challenge: "Traditional rule-based credit models failed to capture non-linear risk patterns in borrower data. The system needed to flag high-risk applicants without over-rejecting borderline-safe profiles — a precision-recall balancing act with real financial consequences.",
      results: [
        { value: "20%", label: "Reduction in loan defaults" },
        { value: "87%", label: "Model precision on risk flags" },
        { value: "5 mins", label: "Avg. loan decision time" }
      ],
      highlights: [
        "Trained a gradient-boosted classifier on 15+ borrower features (income, tenure, debt ratio, repayment history) with SMOTE oversampling to handle class imbalance in default data.",
        "Designed a multi-stage eligibility funnel: document verification → income validation → risk score → officer review, with each stage producing a structured audit log.",
        "Built Flask API endpoints serving score predictions in real-time; integrated into a Power BI dashboard that surfaces approval confidence, risk band, and model reasoning for loan officers.",
        "Validated model fairness across borrower segments using group-level precision/recall analysis — ensuring the system didn't disproportionately reject profiles from specific income bands.",
        "Deployed the scoring service behind a rate-limited Flask API with input validation and error codes, making it callable by both the loan officer dashboard and a future mobile app layer."
      ],
      techStack: ["Python", "TensorFlow", "scikit-learn", "SQL", "Flask", "Pandas", "NumPy"],
      hardSkills: ["Predictive Modeling", "Risk Scoring", "Data Engineering", "Dashboarding"],
      softSkills: ["Product Strategy", "Fintech Domain Knowledge", "User Experience Design"],
      repoUrl: "https://github.com/CHAITANYA-2002/credit-decision-engine",
      featured: true
    },
    {
      id: "raspberry-pi-chatbot",
      title: "Edge AI Chatbot on Raspberry Pi 5",
      outcome: "On-device AI Assistant",
      problem: "Teams needed a compact local assistant that could respond quickly without relying on cloud infrastructure.",
      impact: "Prototyped a fully offline Raspberry Pi 5 chatbot for lightweight on-device interaction and automation.",
      approach: "Combined Python services, prompt flows, and hardware-constrained deployment with a local LLM backend.",
      challenge: "Running a capable LLM on a Raspberry Pi 5's 8GB RAM with acceptable latency required aggressive model selection, 4-bit quantization, and a lean orchestration layer — with no GPU and no cloud fallback.",
      results: [
        { value: "<3s", label: "Response latency on-device" },
        { value: "4-bit", label: "Quantization for RAM fit" },
        { value: "100%", label: "Offline — zero cloud calls" }
      ],
      highlights: [
        "Selected Mistral 7B Q4_K_M via Ollama after benchmarking 4 models on Pi 5 hardware; it was the only model hitting the sub-3s p95 latency target with coherent multi-turn output.",
        "Built a LangChain orchestration layer with a conversation memory buffer — handles context windowing to stay within the 4096 token limit without truncating critical history.",
        "Exposed the assistant via a lightweight Flask API with a local React UI; packaged as a systemd service so it auto-starts on boot and recovers from crashes without manual intervention.",
        "Implemented a custom prompt template that enforces persona, response length limits, and fallback behavior — preventing the model from hallucinating capabilities or looping on ambiguous queries.",
        "Stress-tested the system with concurrent sessions using a Python load harness; identified memory ceiling at 2 parallel conversations and added request queuing to handle overflow gracefully."
      ],
      techStack: ["Python", "Raspberry Pi 5", "Ollama", "LangChain", "Flask", "Linux", "Shell Scripting"],
      hardSkills: ["RAG Pipelines", "LLM Deployment", "Hardware-Software Integration", "Prompt Engineering"],
      softSkills: ["Rapid Prototyping", "Technical Feasibility Study", "Resource Optimization"]
    },
    {
      id: "healthcare-bi-admin",
      title: "Healthcare Admin & BI Dashboard",
      outcome: "Unified Ops & Intelligence Platform",
      problem: "A healthcare firm needed admin workflows and leadership dashboards consolidated into one operational view.",
      impact: "Designed an admin system with BI dashboards that improved reporting cycles and leadership decision speed.",
      approach: "Mapped user roles, operational data views, KPI modules, and reporting screens for healthcare stakeholders.",
      challenge: "Healthcare data is siloed by department (ops, finance, clinical) and locked in incompatible schemas. Unifying it into a single BI layer without breaking HIPAA-adjacent privacy boundaries required careful ETL design and role-based data scoping.",
      results: [
        { value: "5 KPIs", label: "Automated in Power BI" },
        { value: "30%", label: "Faster leadership reporting" },
        { value: "3 roles", label: "Ops / Finance / Clinical" }
      ],
      highlights: [
        "Designed a unified SQL data model that joins patient intake, billing, and staff scheduling tables — using surrogate keys to anonymize patient identifiers before they reach the BI layer.",
        "Built 5 KPI modules (bed occupancy, avg. discharge time, billing cycle length, staff utilization, and cost-per-patient) with Power BI calculated measures and auto-refresh on a 4-hour schedule.",
        "Created role-scoped dashboard views: operations sees workflow bottlenecks, finance sees billing health, leadership sees org-wide performance — same data model, different access layers.",
        "Wrote a Python ETL pipeline that normalizes inconsistent date formats, fills missing values using department-level medians, and flags anomalous records for manual review before they enter the BI layer.",
        "Documented the entire data dictionary and KPI calculation logic in Confluence, enabling the client's internal team to own and extend the dashboards without depending on external support."
      ],
      techStack: ["Power BI", "SQL", "Python", "FastAPI", "React", "PostgreSQL", "Figma", "REST APIs", "Excel"],
      hardSkills: ["Business Intelligence", "KPI Modeling", "Data Visualization", "ETL Process"],
      softSkills: ["Stakeholder Management", "Requirement Analysis", "Operational Workflow Design"],
      liveUrl: "https://chaitanya-2002.github.io/client-work/healthcare/"
    },
    {
      id: "healthcare-website",
      title: "Healthcare Firm Website",
      outcome: "Trust-first Web Presence",
      problem: "The firm needed a credible website making services, trust signals, and contact paths easy to understand.",
      impact: "Delivered a clean healthcare website focused on clarity, conversion, and professional brand presence.",
      approach: "Structured service pages, responsive layouts, contact flows, and calm visual hierarchy.",
      challenge: "Healthcare sites fail when they feel clinical and cold, but also fail when they feel too marketing-heavy. The design challenge was balancing warmth and authority — making a first-time visitor feel safe enough to book a consultation within one scroll.",
      results: [
        { value: "90+", label: "Lighthouse performance score" },
        { value: "1 scroll", label: "Conversion path to contact" },
        { value: "100%", label: "Responsive across breakpoints" }
      ],
      highlights: [
        "Structured a trust-first content hierarchy — hero credibility statement → service proof → patient testimonials → CTA — designed to reduce cognitive load and guide anxious users toward action.",
        "Implemented JSON-LD schema markup for MedicalOrganization and LocalBusiness types; this structured data is read by Google to generate rich results, directly cutting time-to-index.",
        "Achieved Lighthouse 90+ by lazy-loading below-fold images, deferring non-critical JS, and serving WebP assets — all without a CDN, using Vite's built-in optimization pipeline.",
        "Built a mobile-first Figma design system with a defined 4-color palette, two typefaces, and reusable component tokens — handed off to the client alongside a style guide for future updates.",
        "Implemented Framer Motion page transitions and scroll-triggered reveals to create a calm, reassuring feel — animation timing was deliberately slowed to 0.7s ease to match healthcare's need for composure over energy."
      ],
      techStack: ["React", "Tailwind CSS", "Figma", "Vite", "Framer Motion", "SEO"],
      hardSkills: ["Web Architecture", "SEO Optimization", "Responsive UI", "Performance Tuning"],
      softSkills: ["Brand Positioning", "UX Strategy", "Content Architecture"]
    },
    {
      id: "mani-doro-jewellery",
      title: "Mani D'Oro — Gold Jewellery Storefront",
      outcome: "Luxury E-commerce Showcase",
      problem: "Handcrafted jewellery sells on emotion and detail, but most small-brand storefronts feel generic and fail to convey craftsmanship or heritage.",
      impact: "Designed and built a premium gold-jewellery e-commerce showcase with a luxury 'Obsidian & Gold' editorial aesthetic and a full cart & reservation experience.",
      approach: "Built a full-stack TypeScript storefront — React front end, Express server, Drizzle ORM — with a mobile-first gallery, lightbox, and global cart state.",
      challenge: "Luxury retail lives or dies on feel. The challenge was engineering interactions — a spring-animated cart drawer, tap-to-zoom lightbox, touch-swipe galleries — that read as 'high-end boutique' rather than 'template store' on any device.",
      results: [
        { value: "Obsidian & Gold", label: "Curated luxury palette" },
        { value: "Cart + reserve", label: "Context state, live subtotal" },
        { value: "Mobile-first", label: "Swipe gallery + zoom lightbox" }
      ],
      highlights: [
        "Built a global cart & reservation system with React Context — a spring-animated slide-in drawer with quantity/size controls, live subtotal, and an animated nav badge that updates instantly.",
        "Crafted a premium dynamic gallery: touch-responsive swiping, a full-screen tap-to-zoom lightbox, overlaid prev/next navigation, synced dot indicators and a thumbnail grid.",
        "Designed a fully responsive, mobile-first 'Obsidian & Gold' UI on a curated palette (Obsidian #1d1c12, Cream #fef9e9, Artisanal Gold #795900) for a rich, immersive feel.",
        "Shipped on a modern full-stack TypeScript architecture (React + Vite front end, Express + Drizzle ORM back end), deployed live to Netlify."
      ],
      techStack: ["React", "TypeScript", "Vite", "Express", "Drizzle ORM", "Tailwind CSS", "Framer Motion"],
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
      impact: "Architected and built a self-contained financial operating system (FinSight 360) that integrates expense intelligence, invoice workflows, investment risk metrics, and loan calculators under a single domain event graph.",
      approach: "Designed a modular FastAPI + React/TS architecture, modeled decimal-accurate operations, built a rule-based + keyword-ML classification engine for bank statement imports, and calculated portfolio risk metrics using live market feeds.",
      challenge: "Fintech integration fails when domain states are siloed. The core engineering challenge was designing a robust domain event bus that ensures mutations (like invoice payment records, CSV imports, or investment rebalancing) correctly trigger downstream updates — recalculating the 8-pillar financial health score and refreshing the AI recommendation engine with zero race conditions.",
      results: [
        { value: "One Connected OS", label: "Unified executive workspace" },
        { value: "92%", label: "ML classification accuracy" },
        { value: "Decimal", label: "Safe financial math end-to-end" }
      ],
      highlights: [
        "Built a connected finance workspace containing 5 modules: Expense Intelligence (CSV parsing + ML categorization), Invoices & Receivables (GST-aware mutable lifecycle), Loan Center (refinancing + FOIR calculators), Savings, and Investment Risk.",
        "Engineered a dual-pass categorization engine using HDFC/ICICI/SBI normalization rules and a TF-IDF classifier (trained on 2,000 labeled entries) achieving 92% categorization accuracy.",
        "Computed key portfolio risk metrics (annualized Sharpe ratio, portfolio beta relative to market, and historical 95% Value-at-Risk) from live market data cached via Redis.",
        "Implemented a deterministic 0-100 financial health engine scoring across 8 weighted pillars, triggered reactively by domain events like invoice closures or budget alerts.",
        "Built with strict tenant isolation, JWT auth, SQLAlchemy 2.0 (with NUMERIC 14,2 representation), and custom rate-limiting middleware, tested with 60+ unit/integration tests."
      ],
      techStack: ["React", "TypeScript", "FastAPI", "SQLAlchemy", "PostgreSQL", "Redis", "Tailwind CSS", "Scikit-Learn"],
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
      id: "superfox-roam",
      title: "Superfox Roam — Travel Platform",
      outcome: "A Travel Business, Fully Online",
      problem: "A travel company needed one platform that sells holidays online and gives its sales team a place to work every enquiry.",
      impact: "Built a complete travel business online: searchable holiday packages, an AI trip planner, bookings and payments, and the back office that runs it.",
      approach: "Paired a public storefront with an operations side: package search and SEO pre-rendering for discovery, an AI planner for intent, and a sales workspace and admin console with roles for follow-through.",
      challenge: "A travel site lives or dies on two things at once: being found on search, and turning a vague \"somewhere in Kerala\" into a bookable plan before the visitor leaves. The platform had to rank every package page and still feel like talking to a planner.",
      results: [
        { value: "30 packages", label: "Searchable, with a travel blog" },
        { value: "~2 minutes", label: "AI day-by-day itinerary" },
        { value: "Book + pay", label: "Online, with customer accounts" }
      ],
      highlights: [
        "Public website with 30 searchable holiday packages and a travel blog.",
        "AI trip planner that drafts a day-by-day itinerary in about two minutes.",
        "Online booking, payments and a customer account.",
        "Sales workspace and admin console with roles, so every enquiry has an owner.",
        "SEO pre-rendering so every package page can rank."
      ],
      techStack: ["React", "TypeScript", "Node API", "PostgreSQL", "Vercel"],
      hardSkills: ["Full-Stack Development", "AI Product Design", "SEO Architecture", "Payments"],
      softSkills: ["Product Strategy", "Travel Domain", "Sales Workflow Design"],
      liveUrl: "https://on-trip-holidays.vercel.app"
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
      liveUrl: "https://interviewly-ow35.onrender.com"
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
        { value: "9 roles", label: "Staff console with live boards" },
        { value: "My Stay", label: "Guest portal for food, rooms, bills" }
      ],
      highlights: [
        "Story-led website that walks through the haveli room by room.",
        "Direct booking with a rate always below the booking sites.",
        "Guest \"My Stay\" portal: order food, housekeeping and maintenance requests, bill and pre-check-in.",
        "Staff console with nine roles, live boards, room board, rates and menu.",
        "Munshi ji, a rule-based guest assistant."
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
      impact: "Built an AI sales development rep that researches prospects, writes personal outreach, follows up and books meetings for a human to close.",
      approach: "Combined prospect research and fit scoring with personalised multi-step sequences, reply classification and a gate of deliverability and compliance checks before anything sends.",
      challenge: "Outbound at scale usually means spam. The agent had to write like a person who had done the research, know when to stop, and never send anything that would burn the sender's domain.",
      results: [
        { value: "11 checks", label: "Deliverability and compliance per send" },
        { value: "4 reply types", label: "Interested, objection, not now, referral" },
        { value: "Multi-step", label: "Personalised sequences" }
      ],
      highlights: [
        "Prospect research and fit scoring before any email is written.",
        "Personalised multi-step email sequences.",
        "Reply classification: interested, objection, not now and referral.",
        "11 deliverability and compliance checks before every send.",
        "Live console: run two weeks of outbound, approve drafts, reply as a prospect, test any prospect in the Gate lab."
      ],
      techStack: ["JavaScript (ES modules)", "Rules Engine", "Node test runner"],
      hardSkills: ["Agent Design", "Simulation", "Email Deliverability", "Classification"],
      softSkills: ["B2B Sales", "Compliance Awareness", "Go-to-market"],
      liveUrl: "https://chaitanya-2002.github.io/client-work/sdr-email-agent-demo/sdr-client-demo.html"
    }
  ],

  experience: [
    {
      role: "Product Manager & AI Developer",
      company: "Self-Employed (Freelance)",
      duration: "Jul 2024 – Present",
      summary: "End-to-end AI product delivery across independent engagements.",
      bullets: [
        "Shipped 3 AI products end-to-end within 6 weeks per engagement.",
        "Reduced manual reporting time by 30% through intelligent automation.",
        "Improved semantic search accuracy by 40% and engagement by 25% using RAG."
      ],
      techStack: ["Python", "LangChain", "OpenAI", "Flask", "Power BI", "Raspberry Pi"],
      hardSkills: ["RAG Pipelines", "Prompt Engineering", "CI/CD", "Computer Vision", "Embedded Systems"],
      softSkills: ["Product Roadmapping", "Client Management", "Agile Leadership", "Requirement Engineering"]
    },
    {
      role: "QA Engineer — Release & Product Quality",
      company: "Cyntexa",
      duration: "Feb 2024 – Jul 2024",
      summary: "Full QA ownership across CRM product releases.",
      bullets: [
        "Achieved 95% pre-launch issue resolution across CRM releases.",
        "Delivered 8+ feature releases with complete QA ownership.",
        "Translated client feedback into 12 shipped product enhancements."
      ],
      techStack: ["Salesforce", "Selenium", "JIRA", "Confluence", "Jenkins"],
      hardSkills: ["Test Automation", "CRM Lifecycle", "Regression Testing", "Performance Testing"],
      softSkills: ["Cross-functional Collaboration", "Stakeholder Communication", "Process Documentation"]
    },
    {
      role: "Data Scientist — Applied AI & Analytics",
      company: "Aru Technologies",
      duration: "Aug 2023 – Jan 2024",
      summary: "ML-driven analytics for financial risk and executive reporting.",
      bullets: [
        "Reduced loan default rates by 20% using a ML-based credit scoring system.",
        "Built an executive dashboard tracking 5 company-wide KPIs.",
        "Enabled weekly data-driven decision-making across leadership."
      ],
      techStack: ["Python", "TensorFlow", "SQL", "Power BI", "Excel"],
      hardSkills: ["Predictive Modeling", "Feature Engineering", "EDA", "Statistical Analysis"],
      softSkills: ["Data Storytelling", "Business Analysis", "Executive Presentation"]
    },
    {
      role: "Cloud Developer Intern",
      company: "Celebal Technologies",
      duration: "May 2023 – Jul 2023",
      summary: "Full-stack cloud infrastructure and microservices development.",
      bullets: [
        "Built a MERN + Azure microservices system end-to-end.",
        "Improved backend API performance by 22% through optimization.",
        "Resolved critical integration blockers ahead of production deadline."
      ],
      techStack: ["Node.js", "React", "Azure", "Docker", "MERN"],
      hardSkills: ["API Design", "Microservices", "Cloud Migration", "Backend CI/CD"],
      softSkills: ["Agile Development", "Technical Problem Solving", "System Architecture"]
    },
    {
      role: "Azure Cloud Intern",
      company: "Microsoft (Remote)",
      duration: "May 2022 – Aug 2022",
      summary: "Cloud infrastructure and DevOps pipeline optimization.",
      bullets: [
        "Reduced deployment time by 15% through CI/CD pipeline redesign.",
        "Authored incident retrospectives adopted as team-wide standard."
      ],
      techStack: ["Azure DevOps", "GitHub Actions", "Azure Functions"],
      hardSkills: ["Pipeline Optimization", "Cloud Computing Foundations", "DevOps Automation"],
      softSkills: ["Technical Research", "Standardization", "Collaborative Problem Solving"]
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
      description: "Co-inventor of a registered design patent officially accepted and published in the Indian Patent Journal. The innovation applies AI-driven computer vision on an embedded wearable system to monitor and flag retinal stress indicators in real time."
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
