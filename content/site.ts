export type DemoProvider = "placeholder" | "mp4" | "youtube" | "vimeo";

export const siteContent = {
  meta: {
    title: "Mantle Intelligence | Enterprise AI & Data Governance",
    description:
      "Mantle gives organisations control over how data, people and AI agents interact—governing context, permissions, model access, approvals and evidence.",
    canonicalUrl: "https://mantleintel.com",
  },
  navigation: [
    { label: "Product", href: "/product/" },
    { label: "How it works", href: "/how-it-works/" },
    { label: "Use cases", href: "/use-cases/" },
    { label: "Vision", href: "/vision/" },
    { label: "Company", href: "/company/" },
  ],
  hero: {
    eyebrow: "Enterprise AI & data governance",
    headline: "Trust is not assumed. It is governed.",
    body:
      "Mantle governs the data, models, approvals and evidence behind AI work—so people can use AI productively and organisations can trust how the result was produced.",
    note: "Built for organisations where trust is non-negotiable.",
    primaryCta: "Request a pilot",
    secondaryCta: "Explore the product",
  },
  problem: {
    eyebrow: "The operating gap",
    headline: "AI is already inside the organisation. Control usually isn’t.",
    body:
      "Teams are already using AI to review documents, analyse information, draft, research and support decisions. The real problem is not adoption—it is governing the data, permissions, models and actions around that work.",
    statement: "Security should not require making AI useless.",
  },
  demo: {
    eyebrow: "Product demonstration",
    headline: "See what leaves Mantle.",
    body:
      "Before information reaches an external model, Mantle shows exactly what will be kept, masked or removed—and why.",
    note: "Only the approved context leaves Mantle.",
    video: {
      provider: "mp4" as DemoProvider,
      source: "/demo/mantle-product-demo.mp4",
      title: "Mantle Product Demo",
      poster: "",
    },
  },
  workflow: [
    { title: "Understand the task", body: "Determine the user’s intended outcome and the information genuinely needed to complete it." },
    { title: "Inspect data and context", body: "Evaluate prompts and documents for relevance, sensitivity and declared restrictions." },
    { title: "Apply organisational policy", body: "Use deterministic organisation rules as the final authority over data and model access." },
    { title: "Transform and minimise", body: "Keep, mask, remove or escalate information before it crosses the trusted boundary." },
    { title: "Show the exact payload", body: "Let the user approve the precise outbound content—not a summary of it." },
    { title: "Route to an approved model", body: "Send only approved context to a model eligible for the task and classification." },
    { title: "Restore approved context", body: "Reintroduce approved masked values only where policy and the workflow permit." },
    { title: "Retain evidence", body: "Record decisions, approvals, routing and permitted actions without keeping raw removed values." },
  ],
  controls: ["Keep", "Mask", "Remove", "Human review"],
  planes: [
    { label: "Data", question: "What information may be used?", detail: "Classification · relevance · minimisation · permissions · retention" },
    { label: "AI", question: "Which intelligence may receive it?", detail: "Model eligibility · routing · private or local options · policy" },
    { label: "Action", question: "What may happen next?", detail: "Propose · approve · execute · expire · audit" },
  ],
  capabilities: [
    { title: "Task-aware context", status: "Live", body: "Evaluate prompts and documents in the context of the work, enforcing organisation rules and custom confidential keyword watchlists before any model call." },
    { title: "Data governance for AI", status: "Live", body: "Govern how organisational data is classified, masked, removed, approved, routed, and evidenced across both AI Workspace and Mantle Delivery." },
    { title: "Policy enforcement", status: "Live", body: "Configure active protection rules and organisation-specific confidential watchlists that enforce immediately across every prompt and attachment." },
    { title: "Exact outbound visibility", status: "Live", body: "Show users and reviewers the exact sanitised payload and SHA-256 fingerprint before an external model call is made." },
    { title: "Human approval", status: "Live", body: "Require exact-payload confirmation for AI requests and 2-approver executive sign-off before material project baselines or Go-Live dates change." },
    { title: "Multi-model routing (BYOM)", status: "Live · BYOM", body: "Route governed requests live across OpenAI, Anthropic Claude, Google Gemini and Microsoft Azure OpenAI using AES-256 encrypted server-side keys." },
    { title: "Audit and evidence", status: "Live", body: "Maintain a unified sanitised audit log with one-click CSV and JSON Governance Proof exports—without ever storing raw removed values." },
    { title: "Executive & role-based views", status: "Live", body: "Tailor visibility across Executive / CEO, PMO / Delivery Lead and Risk & Compliance perspectives—combining schedule, Budget vs. Actual and compliance oversight." },
  ],
  useCases: [
    { title: "Executive & project reporting (Mantle Delivery)", body: "Turn weekly project updates, milestones, tasks & blockers, and Budget vs. Actual spend into automated 08:30 HKT executive briefings, 2-approver sign-off links and editable Steering Committee PowerPoint packs without exposing confidential client, vendor or regulatory details." },
    { title: "Document review", body: "Review a credit or funding application while removing personal, banking and internal pricing details that are unnecessary to the task." },
    { title: "Internal analysis", body: "Summarise internal material without unnecessarily exposing employee, customer or transaction-level information." },
    { title: "Professional services", body: "Use approved AI models while applying firm-specific rules to client information and external sharing." },
    { title: "Research and education", body: "Work across sensitive research, administrative and institutional documents with clearer controls and accountability." },
    { title: "Regulated work", body: "Explore productive AI workflows while retaining permissions, approvals and evidence around their use." },
  ],
  sectors: {
    eyebrow: "Who Mantle is for",
    title: "Built for organisations where trust is non-negotiable.",
    body: "From banks and government departments to schools and enterprise teams, Mantle helps organisations put AI to work on sensitive information while keeping data, models, approvals and evidence under control.",
    columns: { sector: "Sector", help: "What Mantle helps with" },
    rows: [
      { sector: "Enterprise & private sector", help: "Increase everyday productivity without creating uncontrolled exposure of customer or commercially sensitive data." },
      { sector: "Government & public sector", help: "Accelerate review work while protecting citizen information, financial details, approvals and decision evidence." },
      { sector: "Banks & financial services", help: "Use AI for KYC, risk and compliance work while keeping sensitive financial information within policy." },
      { sector: "Schools, universities & research", help: "Give staff useful AI tools while protecting student privacy, research data and institutional accountability." },
      { sector: "Professional services", help: "Deliver client work faster while enforcing client confidentiality, firm policy and approved model access." },
      { sector: "Regulated industries & critical services", help: "Explore high-value AI workflows while preserving data access controls, human approvals and traceable evidence." },
    ],
  },
  philosophy: {
    eyebrow: "Architectural principle",
    headline: "Governance should understand the work.",
    body:
      "The same information can be necessary in one workflow and inappropriate in another. Mantle combines task understanding and semantic classification with deterministic policy, permissions, human review, model routing and audit evidence.",
    principle: "AI understands. Policy authorises.",
  },
  future: {
    eyebrow: "Future direction · Agent Workrooms",
    headline: "From AI answers to AI actions.",
    body:
      "Enterprise AI is moving from analysis and drafting toward retrieving information, updating systems and coordinating work. The scarce layer becomes context, authority, permissions and evidence.",
    statement: "Today: govern what AI can see and use. Tomorrow: govern what AI agents can do.",
    disclaimer:
      "Agent Workrooms are a future product direction—not a claim of production-ready autonomous capability.",
  },
  mission: "Make powerful AI usable inside organisations without forcing them to give up control.",
  vision:
    "A world where people and AI agents can work across organisational systems while authority, context and accountability remain governed.",
  foundingTeam: {
    eyebrow: "Company",
    headline: "Institutional judgement. Operator execution. Built in Hong Kong.",
    body:
      "Mantle Intelligence is being built in Hong Kong by a founding team of HKU MBA alumni, bringing experience across global investment banking, regulated finance, corporate operations, blockchain, Web3 and emerging technology.",
    experienceLabel: "The founding team brings experience from",
    experienceLogos: [
      { key: "jpmorgan", name: "J.P. Morgan", src: "/experience/jpmorgan.png" },
      { key: "sinopec", name: "Sinopec", src: "/experience/sinopec.png" },
      { key: "deutsche", name: "Deutsche Bank", src: "/experience/deutsche-bank.png" },
      { key: "animoca", name: "Animoca Brands", src: "/experience/animoca-brands.png" },
      { key: "hku", name: "HKU Business School", src: "/experience/hku-business-school.png" },
      { key: "hashkey", name: "HashKey Group", src: "/experience/hashkey-group.png" },
      { key: "olivex", name: "OliveX", src: "/experience/olivex.png" },
      { key: "standard-chartered", name: "Standard Chartered", src: "/experience/standard-chartered.png" },
    ],
    disclaimer: "Organisations represented in the founding team’s professional and academic backgrounds. No affiliation or endorsement implied.",
    pillars: [
      { label: "Institutional finance", detail: "Global investment banking, regulated financial services and institutional decision-making." },
      { label: "Operating experience", detail: "Hands-on work inside corporate, technology and digital-asset businesses." },
      { label: "Emerging technology", detail: "Blockchain, Web3 and product execution across fast-moving technology ecosystems." },
    ],
  },
  strategicEcosystem: {
    eyebrow: "Technology ecosystem",
    title: "Our Strategic Partners",
    intro: "",
    organisations: [
      { key: "nvidia", name: "NVIDIA Inception Program", src: "/ecosystem/nvidia.svg", note: "Founder programme participation" },
      { key: "apple", name: "Apple", src: "/ecosystem/apple.svg", note: "" },
      { key: "aws", name: "AWS", src: "/ecosystem/aws.png", note: "" },
      { key: "alibaba", name: "Alibaba Cloud", src: "/ecosystem/alibaba-cloud.svg", note: "" },
      { key: "microsoft", name: "Microsoft", src: "/ecosystem/microsoft.png", note: "" },
    ],
    disclaimer: "",
  },
  pilot: {
    eyebrow: "Pilot and design partner conversations",
    headline: "Bring one real AI workflow.",
    body:
      "Start with one workflow, one team and one real policy boundary. We’ll explore where AI can create useful productivity without sacrificing control.",
  },
  footer: {
    line: "Control for the AI-enabled organisation.",
    origin: "Built in Hong Kong. Designed for organisations operating across jurisdictions.",
  },
} as const;
