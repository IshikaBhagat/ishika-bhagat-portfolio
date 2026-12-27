export const PROFILE = {
    name: "Ishika Bhagat",
    firstName: "Ishika",
    lastName: "Bhagat",
    positioning: "Software Development Engineer",
    positioningDetail: "Backend & Full Stack Developer · AI Engineering",
    tagline:
        "I build intelligent applications, scalable backend systems and automated workflows. From LLM-powered applications to reusable workflow engines and multi-agent development systems, I enjoy solving complex engineering problems.",
    email: "ishikabhagat746@gmail.com",
    phone: "+91-8271081041",
    location: "Surat, Gujarat, India",
    linkedin: "https://www.linkedin.com/in/ishika-bhagat-/",
    github: "https://github.com/IshikaBhagat",
    resumeUrl:
        "https://customer-assets-7cd3h4nn.emergentagent.net/job_3d0a88b3-bec4-4548-b185-e16f9b88ba26/artifacts/059e51a3e50f22a0_ishika_bhagat_developer.pdf",
    photoUrl:
        "https://customer-assets-7cd3h4nn.emergentagent.net/job_3d0a88b3-bec4-4548-b185-e16f9b88ba26/artifacts/c416e6976337e4a6_WhatsApp%20Image%202026-12-23%20at%209.29.54%20PM.jpeg",
};

export const NAV_LINKS = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
];

export const TICKER_ITEMS = [
    "Multi-Agent Orchestration",
    "LLM Integration",
    "Claude Skills",
    "Model Routing — Haiku / Sonnet / Opus / Fable",
    "Workflow Automation",
    "Node.js · NestJS · AdonisJS",
    "PostgreSQL · MongoDB · SQL",
    "AWS Lambda + S3",
    "AI-driven E2E Testing",
    "Prompt Engineering",
    "Context Isolation",
    "REST APIs",
];

export const ABOUT_PARAGRAPHS = [
    "I'm a Software Development Engineer who cares most about the invisible parts of a product — the workflow engines, the API contracts, the data models that everything else stands on. At CodeWinglet, I build LLM-powered case-intake tooling and a configurable escalation engine, and I help run an AI-native development ecosystem built around Claude.",
    "My work spans backend engineering and AI in both directions: integrating Claude Sonnet into production features, and using hierarchical multi-agent orchestration — specialized frontend, backend, infrastructure, testing and code-review agents working in isolated Git worktrees — to build software itself faster and more reliably.",
    "I gravitate toward problems where the hard part is design: making a new module plug into an engine through configuration rather than code, modelling dynamic fields with the EAV pattern, or turning a messy, manual process into a workflow that audits itself.",
];

export const ABOUT_PILLARS = [
    { title: "Backend-first thinking", body: "APIs, data models and workflow engines designed before the first line of UI." },
    { title: "AI as infrastructure", body: "LLMs integrated into production paths — classification, extraction, agency discovery." },
    { title: "Reusable architecture", body: "Engines that new modules join through configuration, not custom code." },
    { title: "Automated delivery", body: "Multi-agent orchestration, isolated worktrees and AI-driven E2E testing." },
];

export const SKILL_GROUPS = [
    {
        id: "languages",
        label: "Languages",
        icon: "code",
        skills: ["JavaScript", "TypeScript"],
    },
    {
        id: "backend",
        label: "Backend Development",
        icon: "server",
        skills: ["Node.js", "NestJS", "AdonisJS", "REST APIs"],
    },
    {
        id: "databases",
        label: "Databases",
        icon: "database",
        skills: ["PostgreSQL", "MongoDB", "SQL"],
    },
    {
        id: "ai",
        label: "AI & Agentic Systems",
        icon: "sparkles",
        skills: [
            "LLM Integration",
            "Claude Skills",
            "Multi-Agent Orchestration",
            "Model Routing",
            "Context Isolation",
            "Prompt Engineering",
            "AI-driven E2E Testing",
        ],
    },
    {
        id: "cloud",
        label: "Cloud & DevOps",
        icon: "cloud",
        skills: ["AWS EC2", "AWS Lambda", "AWS S3", "Docker", "Git", "GitHub"],
    },
    {
        id: "tools",
        label: "Tools & Integrations",
        icon: "wrench",
        skills: ["Swagger", "Postman", "Slack Integration"],
    },
    {
        id: "concepts",
        label: "Core Concepts",
        icon: "compass",
        skills: ["OOP", "Data Structures & Algorithms", "Workflow Automation"],
    },
];

export const EXPERIENCE = [
    {
        id: "codewinglet",
        company: "CodeWinglet Private Limited",
        role: "Software Development Engineer (SDE I)",
        period: "Jul 2026 — Present",
        location: "Surat, Gujarat",
        stack: ["Node.js", "NestJS", "PostgreSQL", "Claude Sonnet", "Slack Integration"],
        summary:
            "Building LLM-powered case-intake workflows and reusable workflow engines for a platform serving a large YouTube news and true-crime media network — and helping run the AI-native development ecosystem that builds the product itself.",
        highlights: [
            {
                title: "Case AI — LLM-powered case intake",
                body: "Integrated Claude Sonnet to analyse case descriptions and news articles: extracting key dates and relevant agencies, then classifying each case to dynamically determine form fields and agency requirements. Automated Google-based agency discovery, case linking, user confirmation and agency request generation — one-step outreach emails that eliminate manual research and setup.",
            },
            {
                title: "Escalation Engine — generic configurable workflow engine",
                body: "Designed and built end to end. Any module registers as a client; the engine supports configurable follow-up cadence, grace windows and chase intervals, automatically escalates overdue items up the chain of authority, and applies deadline-aware ladder compression using a configurable pre-deadline buffer.",
            },
            {
                title: "Obligations & Record Review",
                body: "Permission-based workflow gating for pipeline statuses: configured record-review holders receive Slack notifications when a case enters review; reviewers raise obligations — missing file, insufficient information — must attest to data accuracy to proceed, and must add a note before scrapping a case. Cases cannot advance while obligations remain open, and only permitted holders can move them forward.",
            },
            {
                title: "AI-native development ecosystem",
                body: "Built an ecosystem around Claude: custom skills, plugins, automation scripts and automated E2E testing. Designed a hierarchical multi-agent system using Herder — a Master Agent and Supervisor Agent coordinating specialised frontend, backend, infrastructure, testing and code-review agents across isolated Git worktrees, with task-based model routing (Haiku, Sonnet, Opus, Fable), isolated context windows and inter-agent communication to optimise parallel development and token utilisation.",
                featured: true,
            },
        ],
        onEngineModules:
            "Onboarded onto the Escalation Engine: reminders that auto-escalate to authorities after 48 hours with full audit history, task escalation, and attorney-engagement escalation — new client modules plug in through configuration rather than custom code.",
    },
    {
        id: "webledger",
        company: "Webledger Solutions",
        role: "Software Engineer",
        period: "Jul 2025 — Jun 2026",
        location: "Jaipur, Rajasthan",
        stack: ["AdonisJS", "TypeScript", "JavaScript", "SQL", "REST APIs", "AWS Lambda", "AWS S3"],
        summary:
            "Full-stack engineering for a platform serving CA firms — automation systems for data ingestion, messaging and billing, plus data-model work that made the product configurable without code changes.",
        highlights: [
            {
                title: "Automated Excel Import–Export System",
                body: "Engineered using AWS Lambda and S3, with dynamic column-key mapping, business-rule-driven dependent dropdowns and enhanced validation — streamlining data ingestion and reducing manual corrections.",
            },
            {
                title: "Trigger Messaging & Billing Automation",
                body: "Developed a configurable Trigger Messaging System for condition-based notifications and a Billing Automation System tied to specific workflow statuses — reducing manual intervention and keeping billing cycles consistent.",
            },
            {
                title: "Workboard Module optimisation",
                body: "Optimised a task and workflow management system for CA firms — multiple task boards, recurring tasks, status tracking, client-linked invoice management. Refactored backend logic and introduced SQL views to optimise complex joins across tasks, clients and invoices, improving API response times and reducing task loading and update times.",
            },
            {
                title: "Metadata-driven Custom Fields System",
                body: "Designed and developed using an Entity-Attribute-Value (EAV) data model, separating field configurations from module-specific values. Enabled dynamic field creation and configuration with country-wise and section-wise visibility — letting businesses tailor sections like Basic Details and GST Details to their operational requirements.",
            },
        ],
    },
];

export const CASE_STUDIES = [
    {
        id: "case-ai",
        index: "01",
        title: "Case AI",
        subtitle: "LLM-powered case intake & agency discovery",
        company: "CodeWinglet",
        problem:
            "A large YouTube news and true-crime media network needed every incoming case described, dated, classified and routed to the right agencies — work that was manual, slow and error-prone.",
        approach:
            "I integrated Claude Sonnet into the intake pipeline: case descriptions and news articles are analysed to extract key dates and relevant agencies, then each case is classified so the platform can dynamically determine form fields and agency requirements. Around that, I automated Google-based agency discovery, case linking, user confirmation and agency request generation into one-step outreach emails.",
        flow: [
            "Case description + news articles",
            "Claude Sonnet analysis",
            "Key dates & agencies extracted",
            "Case classified",
            "Dynamic form fields & requirements",
            "Agency discovery → one-step outreach",
        ],
        tech: ["Node.js", "NestJS", "PostgreSQL", "Claude Sonnet", "Prompt Engineering"],
        contribution:
            "End-to-end: LLM integration, extraction and classification design, agency discovery automation, and the outreach workflow.",
        outcome: "Manual research and setup eliminated from case intake.",
    },
    {
        id: "escalation-engine",
        index: "02",
        title: "Configurable Escalation Engine",
        subtitle: "Reusable workflow automation architecture",
        company: "CodeWinglet",
        problem:
            "Every module on the platform needed its own flavour of chasing: reminders, task escalation, attorney engagement. Building each by hand didn't scale.",
        approach:
            "I designed and built a generic, configurable workflow engine that any module can register with as a client. It supports configurable follow-up cadence, grace windows and chase intervals; escalates overdue items automatically up the chain of authority; and applies deadline-aware ladder compression using a configurable pre-deadline buffer.",
        flow: [
            "Client module registers via configuration",
            "Cadence, grace window & chase interval set",
            "Automated follow-up cycle",
            "Pre-deadline buffer → ladder compression",
            "Escalation up the chain of authority",
            "Full audit history retained",
        ],
        tech: ["Node.js", "NestJS", "PostgreSQL", "Workflow Automation"],
        contribution:
            "Designed and built the engine end to end, then onboarded live modules onto it: reminders that auto-escalate to authorities after 48 hours with full audit history, task escalation, and attorney-engagement escalation.",
        outcome: "New client modules integrate through configuration rather than custom code.",
    },
    {
        id: "multi-agent",
        index: "03",
        title: "Hierarchical Multi-Agent Development System",
        subtitle: "Master Agent, Supervisor Agent & specialised agents in parallel",
        company: "CodeWinglet",
        problem:
            "Shipping faster with AI meant more than using coding assistants — it needed an orchestration layer where multiple agents could work in parallel without colliding or blowing up context.",
        approach:
            "Using Herder, I designed a hierarchical system: a Master Agent decomposes work and a Supervisor Agent coordinates specialised frontend, backend, infrastructure, testing and code-review agents. Each agent runs in an isolated Git worktree with an independent context window, and tasks are routed to the right model — Haiku, Sonnet, Opus or Fable — with inter-agent communication handling handoffs.",
        flow: [
            "Task enters the backlog",
            "Master Agent decomposes & isolates context",
            "Supervisor Agent dispatches to specialists",
            "Frontend · Backend · Infra · Testing · Review agents work in parallel",
            "Isolated Git worktrees per agent",
            "Task-based model routing: Haiku / Sonnet / Opus / Fable",
        ],
        tech: ["Claude", "Herder", "Git Worktrees", "Claude Skills", "AI-driven E2E Testing"],
        contribution:
            "Designed the hierarchy, the worktree isolation model, the model-routing strategy and the inter-agent communication — plus the surrounding ecosystem of Claude skills, plugins, automation scripts and automated E2E testing.",
        outcome: "Parallel development and token utilisation optimised across the AI-native workflow.",
    },
    {
        id: "eav-custom-fields",
        index: "04",
        title: "Metadata-driven Custom Fields System",
        subtitle: "EAV architecture & dynamic configuration",
        company: "Webledger",
        problem:
            "Businesses on the platform needed their own fields and sections — Basic Details, GST Details, country-specific requirements — but every new field meant schema changes and code.",
        approach:
            "I designed a metadata-driven Custom Fields System on an Entity-Attribute-Value (EAV) data model, separating field configurations from module-specific field values. Visibility is controlled country-wise and section-wise, so the same module renders different forms for different business contexts.",
        flow: [
            "Field configuration stored as metadata",
            "Values stored separately (EAV)",
            "Country-wise visibility rules",
            "Section-wise visibility rules",
            "Forms render dynamically — no schema change",
        ],
        tech: ["AdonisJS", "TypeScript", "SQL", "EAV Data Modelling"],
        contribution:
            "Designed the EAV architecture and built the dynamic field configuration and visibility system end to end.",
        outcome: "Businesses customise fields and sections to their operational requirements — without code changes.",
    },
    {
        id: "excel-lambda",
        index: "05",
        title: "Automated Excel Import–Export System",
        subtitle: "AWS Lambda & S3 pipeline",
        company: "Webledger",
        problem:
            "Getting business data in and out of the platform meant manual spreadsheet handling, mapping errors and repeated corrections.",
        approach:
            "I engineered an automated import–export system on AWS Lambda and S3, implementing dynamic column-key mapping so incoming files map to domain keys regardless of layout, business-rule-driven dependent dropdowns, and enhanced validation across the pipeline.",
        flow: [
            "Excel file lands in S3",
            "Lambda processes the workbook",
            "Dynamic column-key mapping",
            "Business-rule-driven dependent dropdowns",
            "Validation pass",
            "Clean data ingested",
        ],
        tech: ["AWS Lambda", "AWS S3", "AdonisJS", "TypeScript", "REST APIs"],
        contribution: "Engineered the full pipeline — mapping, dependent dropdown rules and validation.",
        outcome: "Streamlined data ingestion with reduced manual corrections.",
    },
];

export const AGENT_TREE = {
    master: {
        id: "master",
        name: "Master Agent",
        role: "Decomposes tasks · isolates context · owns the plan",
        detail:
            "Breaks an incoming task into scoped units of work and assigns each an independent context window, so no agent carries more context than it needs.",
        model: "Opus",
    },
    supervisor: {
        id: "supervisor",
        name: "Supervisor Agent",
        role: "Dispatches work · verifies state · QA gate before merge",
        detail:
            "Coordinates the specialist layer: dispatches tasks, watches inter-agent communication, and verifies results before anything is merged.",
        model: "Sonnet",
    },
    workers: [
        { id: "frontend", name: "Frontend Agent", detail: "UI implementation inside its own Git worktree.", model: "Sonnet" },
        { id: "backend", name: "Backend Agent", detail: "APIs, data models and engine logic.", model: "Sonnet" },
        { id: "infra", name: "Infrastructure Agent", detail: "Environment, deploy and tooling concerns.", model: "Fable" },
        { id: "testing", name: "Testing Agent", detail: "Automated E2E tests against every change.", model: "Haiku" },
        { id: "review", name: "Code Review Agent", detail: "Reviews diffs before the Supervisor gate.", model: "Opus" },
    ],
    routing: [
        { model: "Haiku", use: "Fast, low-cost loops — tests and lightweight transforms" },
        { model: "Sonnet", use: "Core implementation work — frontend and backend logic" },
        { model: "Opus", use: "Complex reasoning — system design and code review" },
        { model: "Fable", use: "Specialised tasks routed by the task classifier" },
    ],
};

export const EDUCATION = [
    {
        id: "vit",
        school: "Vellore Institute of Technology, Vellore",
        degree: "Master of Computer Applications (MCA)",
        period: "2024 — 2026",
        grade: "CGPA 9.13",
        location: "Vellore, Tamil Nadu",
    },
    {
        id: "dbs",
        school: "Doon Business School, Dehradun",
        degree: "Bachelor of Computer Applications (BCA)",
        period: "2021 — 2024",
        grade: "CGPA 8.24",
        location: "Dehradun, Uttarakhand",
    },
];

export const JOURNEY_STOPS = [
    { id: "bhagalpur", city: "Bhagalpur", state: "Bihar", label: "School", stage: "school" },
    { id: "bokaro", city: "Bokaro", state: "Jharkhand", label: "School", stage: "school" },
    { id: "dehradun", city: "Dehradun", state: "Uttarakhand", label: "DBS · BCA", stage: "student" },
    { id: "vellore", city: "Vellore", state: "Tamil Nadu", label: "VIT · MCA", stage: "student" },
    { id: "jaipur", city: "Jaipur", state: "Rajasthan", label: "Webledger · Internship", stage: "pro" },
    { id: "surat-webledger", city: "Surat", state: "Gujarat", label: "Webledger · Professional", stage: "pro" },
    { id: "surat-codewinglet", city: "Surat", state: "Gujarat", label: "CodeWinglet · Current", stage: "pro" },
];
