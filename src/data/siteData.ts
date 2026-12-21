// Single source of truth for portfolio content. Everything here comes from the
// master specification PDF, the CV-based starter data, and the public GitHub
// repository. Edit this file to change copy, links or projects.

export const profile = {
  name: "Omar Ayman Fathi",
  short: "Omar",
  title: "AI Automation Engineer | n8n & API Integrations",
  headline: "AI Automation Engineer | n8n Workflow Automation | API Integrations",
  heroStatement: "Engineering Intelligent Systems. Beyond Traditional Automation.",
  supporting:
    "I build reliable automation workflows, integrate AI into real processes, and design systems that are easier to monitor, validate and improve.",
  location: "Kafr El-Sheikh, Egypt",
  email: "omarayman.mail@gmail.com",
  github: "https://github.com/Omar-Ayman0/n8n-ai-automation-projects",
  githubProfile: "https://github.com/Omar-Ayman0",
  linkedin: "https://linkedin.com/in/omar-ayman-2a2182390",
  linkedinHandle: "linkedin.com/in/omar-ayman-2a2182390",
  phone: "+20 1068937016",
  summary:
    "Early-career AI Automation Engineer specializing in n8n orchestration, API/webhook integrations, and Gemini AI agents with structured validation and human-in-the-loop controls. Deployed a student booking pipeline (500+ registrations) and built the n8n automation layer for NEXORA and a 3rd-place NASA Space Apps prototype. Freelance consultant and DEPI trainee leading 20+ participants.",
  // WhatsApp chat (Egypt +20, leading 0 dropped)
  cv: "/Omar_Ayman_Fathi_CV.pdf",
  whatsapp: "201068937016",
  whatsappLink: "https://wa.me/201068937016",
};

export const aboutText =
  "I'm Omar, an early-career AI engineer focused on intelligent automation, I build AI agents and custom automation systems that save hours and turn repetitive workflows into 24/7 operations.";

export const proofPoints = [
  {
    value: "500+",
    label: "student registrations",
    context: "Student Booking Automation V1 ran in production with duplicate checks, seat limits, waiting lists and staff alerts. Delivered within 30 days.",
  },
  {
    value: "3rd",
    label: "among 60+ teams",
    context: "NASA Space Apps team ASTROHEALTH (global-round qualifier, per the CV). Omar built the n8n automation layer; backend and UI were teammates' work.",
  },
  {
    value: "20+",
    label: "participants led",
    context: "Team lead during the DEPI AI Automation training track (Digital Egypt Pioneers Initiative). A training programme, not employment.",
  },
  {
    value: "12",
    label: "documented projects",
    context: "Public on GitHub, each with an importable workflow export, an architecture diagram and notes on setup and known limits.",
  },
];

export type PieceName = "pawn" | "knight" | "bishop" | "rook" | "queen" | "king";
export const services: { name: string; piece: PieceName; square: string; metaphor: string; description: string; tools: string[] }[] = [
  { name: "Scripting & Data", piece: "pawn", square: "a2", metaphor: "Small, quick, and where every move starts.", description: "The glue code that keeps data clean and flows predictable: validation, parsing and small web apps.", tools: ["JavaScript", "Apps Script", "Python", "Pandas", "Regex"] },
  { name: "Workflow Automation", piece: "knight", square: "b3", metaphor: "Jumps between systems that never touch.", description: "Connected n8n workflows with webhooks, scheduled triggers, human-in-the-loop steps and error recovery paths.", tools: ["n8n", "Webhooks", "Cron triggers", "Human-in-the-loop", "Error workflows"] },
  { name: "AI Integration", piece: "bishop", square: "c4", metaphor: "Sees the diagonals: patterns hidden in plain data.", description: "Gemini-powered steps with prompt engineering, structured JSON outputs and AI-assisted extraction, plus RAG pipelines where the work supports it.", tools: ["Gemini", "Prompt design", "Structured output", "Pinecone", "Supabase"] },
  { name: "Reliability & Validation", piece: "rook", square: "d5", metaphor: "Holds the structure straight, rank after rank.", description: "Duplicate prevention, idempotency, retries, input sanitisation, signature verification and clear failure logs.", tools: ["HMAC", "Idempotency", "LockService", "Sanitisation", "Retries"] },
  { name: "APIs & Integrations", piece: "queen", square: "e6", metaphor: "Reaches every corner of the board.", description: "Joining the tools a business already uses: REST APIs, messaging bots, Google Workspace and databases.", tools: ["REST", "Telegram Bot API", "WhatsApp APIs", "Google Workspace", "Airtable"] },
];

export type FlowKind = "step" | "gate" | "human" | "alert" | "fail" | "end";
export interface FlowNode { label: string; sub?: string; kind?: FlowKind }
export interface Lane { title: string; nodes: FlowNode[] }

export interface Project {
  id: string;
  move: string;
  category: string;
  name: string;
  status: string;
  statusTone: "deployed" | "team" | "demo" | "prototype" | "build";
  role: string;
  summary: string;
  stack: string[];
  result: string;
  link?: { href: string; label: string };
  link2?: { href: string; label: string };
  image?: { src: string; alt: string };
  visual:
    | { kind: "hub"; centre: string; centreSub: string; nodes: FlowNode[] }
    | { kind: "cycle"; centre: string; nodes: FlowNode[] }
    | { kind: "lanes"; lanes: Lane[] };
}

const REPO = "https://github.com/Omar-Ayman0/n8n-ai-automation-projects/tree/main/";

export const projects: Project[] = [
  {
    id: "nexora",
    move: "e4",
    category: "Flagship team capstone",
    name: "NEXORA",
    status: "Team capstone · DEPI AI & Automation",
    statusTone: "team",
    role: "Talk-to-your-data analyst for a real-estate sales team, answering in English and Arabic from verified read-only SQL and policy PDFs. Omar led the whole AI automation layer: all eight n8n workflows (136 functional nodes), the prompt and JSON validation contracts, the SQL Guard, bounded corrective retries and the offline tests. The web app, FastAPI proxy and database were built by the six-person team. Runs on a synthetic dataset, not a live production deployment.",
    summary: "Ask in plain language. Get an answer, the SQL and the proof.",
    stack: ["n8n", "Groq", "Gemini", "Supabase", "pgvector", "Gmail", "JavaScript"],
    result: "8 workflows · 136 nodes · 38 offline checks passing · read-only, no PII, verified SQL",
    link: { href: REPO + "nexora-talk-to-your-data-analyst", label: "View on GitHub" },
    image: { src: "/images/projects/nexora.jpg", alt: "NEXORA bilingual chat answering a revenue question with KPI cards and the verified SQL" },
    visual: {
      kind: "lanes",
      lanes: [
        {
          title: "Data question",
          nodes: [
            { label: "WF-1 Orchestrator", sub: "validate + classify" },
            { label: "WF-2 SQL Analyst", sub: "holds no DB credentials" },
            { label: "WF-3 SQL Guard", sub: "read-only executor", kind: "gate" },
            { label: "WF-5 Insights", sub: "numbers checked" },
            { label: "Answer + SQL + period", kind: "end" },
          ],
        },
        {
          title: "Policy and safety",
          nodes: [
            { label: "WF-4 Knowledge Agent", sub: "pgvector + citations" },
            { label: "PII or write request", kind: "fail" },
            { label: "Blocked and logged", kind: "alert" },
            { label: "Gmail escalation", kind: "human" },
          ],
        },
      ],
    },
  },
  {
    id: "astrohealth",
    move: "e5",
    category: "Team research prototype",
    name: "ASTROHEALTH",
    status: "Team prototype · NASA Space Apps",
    statusTone: "team",
    role: "Omar owned the automation layer: five n8n workflows (four core, one error-handling) connecting Gemini, structured outputs, evidence validation and the backend APIs. The backend and UI were built by teammates.",
    summary: "AI-assisted astronaut health monitoring on synthetic data.",
    stack: ["n8n", "Gemini", "REST APIs", "Webhooks", "JavaScript"],
    result: "Team placed 3rd among 60+ teams · global-round qualifier",
    link: { href: REPO + "astrohealth-nasa-space-apps", label: "View on GitHub" },
    visual: {
      kind: "hub",
      centre: "Automation layer",
      centreSub: "5 n8n workflows · Omar",
      nodes: [
        { label: "Synthetic health data", sub: "input", kind: "step" },
        { label: "Gemini prompts", sub: "structured JSON", kind: "step" },
        { label: "Evidence check", sub: "validate before use", kind: "gate" },
        { label: "Backend APIs", sub: "teammates", kind: "end" },
        { label: "UI", sub: "teammates", kind: "end" },
        { label: "Error workflow", sub: "alerts + recovery", kind: "alert" },
      ],
    },
  },
  {
    id: "booking",
    move: "Nf3",
    category: "Deployed automation",
    name: "Student Booking Automation",
    status: "V1 deployed · V2 reliability demo",
    statusTone: "deployed",
    role: "Replaced manual registration for a tutoring centre: duplicate detection, per-group seat limits, a waiting list and Telegram alerts with a prefilled WhatsApp link. V2 is a reliability demonstration, not a client deployment.",
    summary: "Registrations that check themselves.",
    stack: ["n8n", "Google Sheets", "Telegram Bot API", "Apps Script", "JavaScript"],
    result: "500+ registrations processed · delivered within 30 days",
    link: { href: REPO + "students-booking-system", label: "View V1 on GitHub" },
    link2: { href: REPO + "students-booking-system-v2", label: "View V2 on GitHub" },
    image: { src: "/images/projects/booking.jpg", alt: "n8n canvas of the student booking workflow" },
    visual: {
      kind: "lanes",
      lanes: [
        {
          title: "V1 · deployed",
          nodes: [
            { label: "New form row" },
            { label: "Duplicate?", kind: "gate" },
            { label: "Group full?", kind: "gate" },
            { label: "Roster or waiting list" },
            { label: "Staff alert", kind: "alert" },
          ],
        },
        {
          title: "V2 · reliability demo",
          nodes: [
            { label: "LockService", sub: "no double booking" },
            { label: "Seen before?", sub: "idempotency key", kind: "gate" },
            { label: "Retries" },
            { label: "Recovery", kind: "end" },
          ],
        },
      ],
    },
  },
  {
    id: "certificate",
    move: "Bc4",
    category: "Automation system",
    name: "Certificate Automation",
    status: "Automation system",
    statusTone: "build",
    role: "A Google Docs, Drive, Sheets and Gmail workflow: it fills a template, exports the PDF, archives it in Drive, emails it, prevents duplicates, tracks each certificate's state and recovers failed steps on a schedule. A weekly XLSX report closes the loop.",
    summary: "From a spreadsheet row to a delivered, archived PDF.",
    stack: ["n8n", "Google Docs", "Drive", "Sheets", "Gmail"],
    result: "End-to-end document flow with weekly XLSX reporting",
    link: { href: REPO + "certificate-automation-system", label: "View on GitHub" },
    visual: {
      kind: "cycle",
      centre: "State tracking",
      nodes: [
        { label: "Sheet row" },
        { label: "Fill Doc template" },
        { label: "Export PDF" },
        { label: "Archive in Drive" },
        { label: "Gmail delivery" },
        { label: "State saved?", kind: "gate" },
        { label: "Recovery sweep", kind: "alert" },
      ],
    },
  },
  {
    id: "invoice",
    move: "d4",
    category: "AI prototype",
    name: "AI Invoice Processing",
    status: "Prototype",
    statusTone: "prototype",
    role: "A prototype focused on safer extraction: PDF text extraction with an OCR fallback, Gemini JSON extraction, normalisation, validation, and a human approval checkpoint for flagged invoices.",
    summary: "AI extraction with a person in the loop.",
    stack: ["n8n", "Gemini", "OCR.space", "Gmail", "Google Sheets"],
    result: "Human-in-the-loop validation · clearly a prototype",
    link: { href: REPO + "invoice-processing-system", label: "View on GitHub" },
    visual: {
      kind: "lanes",
      lanes: [
        {
          title: "Automatic path",
          nodes: [
            { label: "PDF intake" },
            { label: "Text or OCR", sub: "fallback" },
            { label: "Gemini → JSON" },
            { label: "Valid?", kind: "gate" },
            { label: "Log to Sheets", kind: "end" },
          ],
        },
        {
          title: "Flagged invoice",
          nodes: [
            { label: "Validation fails", kind: "fail" },
            { label: "Human approval", kind: "human" },
            { label: "Resume or reject", kind: "end" },
          ],
        },
      ],
    },
  },
  {
    id: "woocommerce",
    move: "O-O",
    category: "Integration automation",
    name: "WooCommerce Order Tracking",
    status: "DEPI project · tested with simulated webhooks",
    statusTone: "demo",
    role: "A public webhook has to reject forged requests. This flow verifies the HMAC signature on the raw body first, filters by topic, sanitises input, generates tracking links, notifies the customer and logs failures.",
    summary: "Verified webhooks and customer updates.",
    stack: ["n8n", "Webhooks", "HMAC", "Apps Script", "Google Sheets", "Gmail"],
    result: "Forged requests rejected with 401 and logged",
    link: { href: REPO + "order-tracking-workflow", label: "View on GitHub" },
    image: { src: "/images/projects/woocommerce.jpg", alt: "n8n canvas of the order tracking workflow" },
    visual: {
      kind: "lanes",
      lanes: [
        {
          title: "Verified",
          nodes: [
            { label: "WooCommerce webhook" },
            { label: "Right topic?", kind: "gate" },
            { label: "HMAC valid?", kind: "gate" },
            { label: "Sanitise + sheet" },
            { label: "Email tracking link", kind: "end" },
          ],
        },
        {
          title: "Rejected",
          nodes: [
            { label: "HMAC invalid", kind: "fail" },
            { label: "Log failure", kind: "alert" },
            { label: "401", kind: "end" },
          ],
        },
      ],
    },
  },
];

export type WorkflowMotif = "recruitment" | "hse" | "assistant" | "rag" | "agents";
export const moreWork = [
  {
    name: "AI Recruitment Assistant",
    motif: "recruitment" as WorkflowMotif,
    tag: "Human-in-the-loop",
    text: "Form applications are checked for duplicates, classified by a Gemini agent into four seniority levels, stored in Sheets and sent to the recruiter on Telegram with Accept / Reject buttons. A tap triggers the email and the status update.",
    stack: ["n8n", "Gemini", "Telegram", "Sheets", "Gmail"],
    href: REPO + "automated-HR-recruitment-assistant",
  },
  {
    name: "HSE Incident Weekly Analysis",
    motif: "hse" as WorkflowMotif,
    tag: "Team project",
    text: "A scheduled workflow reads a week of Outlook incident emails, has an AI agent extract severity, root causes and trends into a validated schema, then emails an HTML report every Monday at 08:00 Cairo time. Built collaboratively; not presented as individual work.",
    stack: ["n8n", "Gemini", "OpenRouter", "Outlook", "Gmail"],
    href: REPO + "hse-incident-weekly-analysis",
  },
  {
    name: "Alexa Assistant V2",
    motif: "assistant" as WorkflowMotif,
    tag: "Tool-calling agent",
    text: "An executive AI assistant agent with 17 integrated tools across Gmail, Calendar, SerpApi and Airtable.",
    stack: ["n8n", "AI agent", "Gmail", "Calendar", "Airtable"],
    href: REPO + "alexa-assistant-v2",
  },
  {
    name: "Supabase RAG AI Agent",
    motif: "rag" as WorkflowMotif,
    tag: "RAG",
    text: "A retrieval pipeline over a Supabase vector store with Drive-triggered ingestion, used as a retrieval-first chatbot.",
    stack: ["n8n", "Supabase", "Embeddings", "Google Drive"],
    href: REPO + "supabase-rag-ai-agent",
  },
  {
    name: "Multi-Agent Patterns",
    motif: "agents" as WorkflowMotif,
    tag: "Orchestration",
    text: "A marketing-intelligence system with a supervisor agent coordinating research and analyst sub-agents.",
    stack: ["n8n", "Supervisor agent", "Sub-agents"],
    href: REPO + "multi-agent-patterns",
  },
];

export const process = [
  { piece: "pawn", square: "a1", title: "Understand the problem", text: "Constraints, volumes and who is affected, before choosing a tool." },
  { piece: "knight", square: "b3", title: "Map the workflow", text: "Triggers, data, decisions and hand-offs on one page." },
  { piece: "bishop", square: "c4", title: "Integrate services", text: "APIs, webhooks and AI steps connected with clear contracts." },
  { piece: "rook", square: "d1", title: "Validate edge cases", text: "Duplicates, bad input, forged requests, empty runs." },
  { piece: "queen", square: "e2", title: "Handle failures", text: "Retries, fallbacks, error workflows and human review." },
  { piece: "king", square: "f1", title: "Monitor and improve", text: "Logs and alerts so the next change is informed." },
];

export const experience = [
  {
    date: "Jun 2026 — Present",
    role: "AI Automation Engineer (Freelance) · Independent Consultant",
    text: "Consulting on operational bottlenecks and designing custom n8n workflow automation for clients.",
    points: [
      "Consult with clients to identify operational bottlenecks and design custom n8n workflow automation solutions.",
      "Build n8n integrations with Python and third-party APIs (WhatsApp, Telegram, Google Workspace) to reduce manual data entry.",
      "Manage the full project lifecycle, from requirements gathering and pricing negotiation through deployment.",
    ],
  },
  {
    date: "Jul 2026 — Jan 2027 (expected)",
    role: "AI Automation Trainee & Team Lead · Digital Egypt Pioneers Initiative (DEPI)",
    text: "A training programme, not employment.",
    points: [
      "Training in n8n workflow orchestration, API/webhook system integration, validation logic and AI agent design.",
      "Lead and coordinate a cohort of 20+ participants, supporting peer mentoring, technical debugging and collaborative projects.",
    ],
  },
  {
    date: "2025 — 2029 (expected)",
    role: "B.Sc. Computer Science · Kafr El-Sheikh University, Egypt",
    text: "GPA 3.45 / 4.0",
    points: ["Building the foundation while continuing hands-on work in intelligent automation."],
  },
];

export const skills: { area: string; items: string[] }[] = [
  { area: "Workflow Automation", items: ["n8n", "Workflow Architecture", "Webhooks", "Scheduled Cron", "Human-in-the-Loop", "Error Recovery"] },
  { area: "AI & LLMs", items: ["AI Agents", "Multi-Agent Systems", "Google Gemini", "Structured Outputs", "Prompt Engineering", "RAG (Pinecone, Supabase)"] },
  { area: "APIs & Integrations", items: ["REST APIs", "Telegram Bot API", "WhatsApp (WAPI / Green API)", "Google Sheets, Docs, Drive, Gmail", "Airtable"] },
  { area: "Programming & Data", items: ["JavaScript (n8n Code)", "Google Apps Script", "Python", "Pandas", "Regex", "HMAC Verification", "Data Validation"] },
  { area: "Professional", items: ["Client Consultation", "Requirements Gathering", "Project Lifecycle Management", "Technical Team Leadership"] },
];

// ---------------------------------------------------------------------------
// Journal "casebook": four chapters, each a spread of the 3D sketchbook.
// To use your own photos, set `src` on a photo (e.g. "/images/my-chess.jpg").
// Photos without `src` show a drawn sketch instead.
// ---------------------------------------------------------------------------
export type Sketch = "board" | "reticle" | "plane" | "flow";
export interface CasePhoto { src?: string; sketch: Sketch; caption: string; pos?: "top" }
export interface CaseChapter {
  id: string; banner: string; copy: [string, string];
  card: { tag: string; title: string; lines: string[]; icon: Sketch | "face" };
  photos: [CasePhoto, CasePhoto];
  object: "gear" | "rook" | "pad" | "key"; objectLabel: string;
  /** Optional handwritten note shown on the right page instead of the two photos. */
  note?: { tag: string; text: string };
  pins: [number, number][]; closed: boolean;
}
export const casebook: CaseChapter[] = [
  {
    id: "mindset", banner: "Mindset",
    copy: [
      "Good automation isn't the workflow that runs once. It's the one that still behaves when a webhook is forged, a row arrives twice or an API times out. I map the moving parts, then add validation and recovery before anything ships.",
      "Move the lens slowly across both pages to reveal the checks that most people never see.",
    ],
    card: { tag: "Case file", title: "Omar Ayman Fathi", lines: ["AI Automation Engineer", "Known for: reliable workflows", "Tools: n8n · Gemini · webhooks"], icon: "face" },
    note: { tag: "Off the record", text: "Alongside freelance work I lead a team in the DEPI programme, study agentic AI, and am learning German." },
    photos: [{ src: "/images/omar-smile.jpg", sketch: "flow", caption: "on the job" }, { src: "/images/omar-portrait.jpg", sketch: "flow", caption: "the builder" }],
    object: "gear", objectLabel: "Brass gear", pins: [[163, 231], [96, 394], [261, 363]], closed: true,
  },
  {
    id: "chess", banner: "Chess",
    copy: [
      "Chess is a recent interest, and it maps neatly onto systems work: plan for dependencies, anticipate consequences, and don't judge a decision only by the next step.",
      "Move the lens slowly across the board to reveal the squares worth watching.",
    ],
    card: { tag: "Off the clock", title: "The strategist", lines: ["Style: plans ahead", "Habit: think three moves out", "Level: still learning"], icon: "board" },
    photos: [{ sketch: "board", caption: "the opening" }, { sketch: "board", caption: "the endgame" }],
    object: "rook", objectLabel: "Brass rook", pins: [[250, 250], [190, 405], [390, 330]], closed: false,
  },
  {
    id: "focus", banner: "Focus",
    copy: [
      "Tactical shooters are how I unwind. They reward quick reads, teamwork and learning from each round, which is also how I debug a workflow under pressure.",
      "Move the lens slowly across the map to reveal the routes and calls that win the round.",
    ],
    card: { tag: "Off the clock", title: "Competitive games", lines: ["Mode: tactical shooters", "Strength: fast, calm reads", "Habit: short comms"], icon: "reticle" },
    photos: [{ sketch: "reticle", caption: "the setup" }, { sketch: "reticle", caption: "the squad" }],
    object: "pad", objectLabel: "Game controller", pins: [[205, 330], [330, 440], [80, 200]], closed: false,
  },
  {
    id: "germany", banner: "Germany",
    copy: [
      "I'm learning German as a long-term step toward an international career, with Germany as the goal. It is a work in progress, and I'm tracking it like any other project.",
      "Move the lens slowly across the globe to reveal where the route is heading.",
    ],
    card: { tag: "Next horizon", title: "Languages", lines: ["Arabic · English", "German: in progress", "Goal: Germany"], icon: "plane" },
    photos: [{ sketch: "plane", caption: "the notebook" }, { sketch: "plane", caption: "the plan" }],
    object: "key", objectLabel: "Brass key", pins: [[250, 395], [236, 238], [120, 500]], closed: false,
  },
];

// Real n8n canvases (from the GitHub repository) used by the parallax gallery.
export const canvases = [
  { src: "/images/projects/booking.jpg", alt: "n8n canvas: student booking workflow", title: "Student booking" },
  { src: "/images/projects/woocommerce.jpg", alt: "n8n canvas: order tracking workflow", title: "Order tracking" },
  { src: "/images/projects/recruitment.jpg", alt: "n8n canvas: recruitment assistant", title: "Recruitment assistant" },
  { src: "/images/projects/hse.jpg", alt: "n8n canvas: HSE weekly analysis", title: "HSE weekly analysis" },
];

// Client testimonials. Left empty on purpose: the section stays hidden until real,
// permission-granted quotes are added here, e.g.
// { quote: "…", name: "Client name", role: "Company or role" }
export const testimonials: { quote: string; name: string; role?: string }[] = [];
