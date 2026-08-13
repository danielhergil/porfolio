// Single source of content for the whole page. Edit here, not in the components.

export const me = {
  name: "Daniel Hernández Gil",
  role: "Agentic AI Developer",
  location: "Madrid, Spain",
  email: "daniel.hergil@gmail.com",
  github: "https://github.com/danielhergil",
  linkedin: "https://www.linkedin.com/in/daniel-hernandez-gil",
  cv: "/daniel-hernandez-gil-cv.pdf",
}

/** The hero run. `start` and `dur` are milliseconds on a shared axis. */
export const runTotal = 1840

export const spans = [
  { name: "orchestrator.run", kind: "agent", start: 0, dur: 1840, depth: 0 },
  { name: "resume_agent", kind: "agent", start: 60, dur: 420, depth: 1 },
  { name: "fetch_resume", kind: "tool", start: 90, dur: 210, depth: 2 },
  { name: "work_agent", kind: "agent", start: 500, dur: 520, depth: 1 },
  { name: "list_roles", kind: "tool", start: 530, dur: 180, depth: 2 },
  { name: "rank_impact", kind: "tool", start: 730, dur: 250, depth: 2 },
  { name: "media_agent", kind: "agent", start: 1040, dur: 380, depth: 1 },
  { name: "pipeline.stats", kind: "tool", start: 1070, dur: 300, depth: 2 },
  { name: "synthesize", kind: "llm", start: 1440, dur: 400, depth: 1 },
] as const

export const runQuery = "who is daniel and what can he build?"

export const runAnswer =
  "Nine years a software engineer, the last two building multi-agent systems that run in production. " +
  "He coordinates specialised agents with Pydantic AI over text, image, video and 3D pipelines. " +
  "Before agents: SRE and QA — which is why what he ships stays up."

export const runStats = [
  { value: "9 yrs", label: "shipping software" },
  { value: "2 yrs", label: "agents in production" },
  { value: "4", label: "modalities orchestrated" },
]

export const now = [
  {
    title: "Multi-agent orchestration",
    body: "Several agents, each with one responsibility, coordinated with Pydantic AI and wired into the systems and infrastructure the company already runs.",
    tone: "ai",
  },
  {
    title: "Generative media pipelines",
    body: "Text, image, video and 3D models combined into a single workflow, plus the backend and frontend around it.",
    tone: "media",
  },
  {
    title: "Shipped, not demoed",
    body: "Claude Code and Codex daily, from first prototype to the code that ships, against delivery dates agreed with the business.",
    tone: "platform",
  },
]

export const projects = [
  {
    name: "Trellis2 API",
    summary:
      "Inference API that turns a single image into a 3D model, running TRELLIS.2 on H100 GPUs. Synchronous calls for small jobs, a queue for everything else.",
    tags: ["Python", "FastAPI", "Docker", "GPU"],
    tone: "media",
    status: "private",
  },
  {
    name: "Calypso",
    summary:
      "Android app for streaming live sports: camera control from the phone and real-time overlays drawn on top of the video feed.",
    tags: ["Kotlin", "Android", "RTMP/SRT"],
    tone: "ai",
    status: "private",
  },
  {
    name: "Web Motion Atlas",
    summary:
      "Catalogue of web motion and layout patterns that composes a chosen pattern into a precise prompt for a coding agent.",
    tags: ["React", "TypeScript", "GSAP"],
    tone: "platform",
    status: "private",
  },
]

/** Career spans. Dates are decimal years so the bars share one axis. */
export const axis = { from: 2017, to: 2026.7 }

export const career = [
  {
    role: "Agentic AI Developer",
    company: "Game Strategies",
    period: "2024 — present",
    from: 2024,
    to: 2026.7,
    tone: "ai",
    points: [
      "Building a new product around several agents with different responsibilities, coordinated with Pydantic AI.",
      "Built the pipelines that combine text, image, video and 3D models into one workflow, and the backend and frontend around them.",
      "Coding agents daily to take ideas from concept to a working MVP, on the dates agreed with the business.",
    ],
  },
  {
    role: "SRE & Tooling Engineer",
    company: "Game Strategies",
    period: "2022 — 2024",
    from: 2022,
    to: 2024,
    tone: "platform",
    points: [
      "Internal tools that gave developers their own view of Kubernetes — logs, service state, deployments — so they stopped escalating to diagnose.",
      "Automated the whole product's deployments with Argo Workflows, Argo Events, Docker and Ansible, replacing steps still done by hand.",
      "Ran the infrastructure across cloud environments: networking, monitoring, production troubleshooting.",
    ],
  },
  {
    role: "QA Automation Engineer",
    company: "Game Strategies",
    period: "2020 — 2022",
    from: 2020.1,
    to: 2022,
    tone: "quality",
    points: [
      "End-to-end suites for a microservices architecture in Python and JavaScript, taking coverage up by 80%.",
      "Automated API checks in the CI pipelines with GitHub Actions, and fixed the defects directly in backend and frontend code.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "CEITA SL",
    period: "2018 — 2020",
    from: 2018.1,
    to: 2020.1,
    tone: "stack",
    points: [
      "Java, BPM and PostgreSQL for a banking client.",
      "Built a test automation framework with Java and FitNesse, and handled releases across frontend, backend and database.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Indra",
    period: "2017 — 2018",
    from: 2017.1,
    to: 2018.1,
    tone: "stack",
    points: ["Frontend and backend with Java and REST services, in a shared codebase with a large team."],
  },
]

export const stack = [
  { group: "AI & agents", tone: "ai", items: ["Multi-agent systems", "Pydantic AI", "Claude Code", "Codex", "Generative media"] },
  { group: "Build", tone: "media", items: ["Python", "JavaScript", "FastAPI", "React"] },
  { group: "Platform", tone: "platform", items: ["Kubernetes", "Docker", "Argo Workflows", "GitHub Actions", "Ansible", "Redis"] },
  { group: "Quality", tone: "quality", items: ["Playwright", "E2E & API testing", "CI/CD"] },
]

export const education = {
  degree: "BSc Telecommunications Engineering",
  school: "Universidad Politécnica de Madrid",
  years: "2009 — 2014",
  languages: "Spanish (native) · English (advanced) · Greek (beginner)",
}
