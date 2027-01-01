// Single source of content for the whole page. Edit here, not in the components.
// Facts come from the candidate profile. No download, subscriber or revenue numbers on purpose.

export const me = {
  name: "Daniel Hernández Gil",
  role: "AI Product Engineer",
  location: "Madrid, Spain",
  email: "daniel.hergil@gmail.com",
  github: "https://github.com/danielhergil",
  cv: "/daniel-hernandez-gil-cv.pdf",
  intro: "I build products where AI agents do the work and a person approves what matters.",
}

export const about = [
  "I am an AI product engineer in Madrid. At Game Strategies I build a platform where specialised agents co-author a game design document and image, video, 3D and audio models make the content, until a pipeline assembles a playable game.",
  "On my own I design, build and run products: Opozi, a web app that prepares people for Spanish public exams, and Calypso, a live sports streaming app for Android and iOS. I started in QA and DevOps, so I check what an AI produces before a user sees it. I build with Claude Code every day.",
  "I work remotely from Spain, in Spanish or English.",
]

/** Sample trace of the game-creation platform. Illustrative, not a real run. */
export const trace = [
  { name: "orchestrator", kind: "agent", depth: 0, note: "receives the brief" },
  { name: "design_agent", kind: "agent", depth: 1, note: "co-authors the Game Design Document" },
  { name: "review_agent", kind: "agent", depth: 2, note: "checks the document before anything is generated" },
  { name: "media_agent", kind: "agent", depth: 1, note: "asks the models for content" },
  { name: "image model", kind: "model", depth: 2, note: "art" },
  { name: "video model", kind: "model", depth: 2, note: "cutscenes" },
  { name: "3D model", kind: "model", depth: 2, note: "objects and characters" },
  { name: "audio model", kind: "model", depth: 2, note: "music and sound" },
  { name: "assembler", kind: "tool", depth: 1, note: "builds the playable game" },
] as const

export type Project = {
  id: string
  name: string
  years: string
  line: string
  tags: string[]
  links: { label: string; href: string }[]
  paragraphs: string[]
  bullets?: string[]
  images?: { src: string; alt: string; w: number; h: number }[]
  trace?: boolean
}

export const projects: Project[] = [
  {
    id: "opozi",
    name: "Opozi",
    years: "2026 to now",
    line: "Name a Spanish public exam and AI prepares the syllabus, questions, lessons, podcasts and mock exams.",
    tags: ["TypeScript", "Preact", "Cloudflare Workers", "Stripe", "LLM evals"],
    links: [{ label: "opozi.es", href: "https://opozi.es/" }],
    paragraphs: [
      "A web app that installs on the phone and works offline. It finds the official syllabus, links each topic to the law it comes from, and creates the study material on demand. It is live, with accounts and Stripe payments. Users top up a balance, so there is no subscription.",
      "No question is trusted because a model wrote it. Code checks that it cites a real article and that the answer is in the text, and then a model from another family reviews it. When you answer, you see the article with the exact sentence highlighted.",
      "I chose that reviewer by measuring: 80 questions with known answers, 50 of them with a planted defect. The winner caught about 90% of the defects and cost roughly half as much per question as the reviewer I had.",
      "I build it with Claude Code inside a harness I set up: written rules, my approval before it touches payments or user data, a hook that blocks the agent while types or tests fail, and a code review by a model from another company.",
    ],
    bullets: [
      "Jobs run in queues and recover on their own after a failure. Anything that can't be delivered goes back to the balance.",
      "Stored laws are compared with their official text every day, and outdated questions are withdrawn.",
      "An agent writes and renders the promo reels under a cost cap. Nothing is published until I approve it in Telegram.",
    ],
    images: [
      { src: "/work/opozi-hoy.webp", alt: "Opozi home screen with the daily session", w: 600, h: 1298 },
      { src: "/work/opozi-respuesta.webp", alt: "Opozi answer with the legal article and the key sentence highlighted", w: 600, h: 1708 },
      { src: "/work/opozi-plan.webp", alt: "Opozi study plan up to the exam date", w: 600, h: 1298 },
    ],
  },
  {
    id: "calypso",
    name: "Calypso",
    years: "2025 to now",
    line: "Stream a match from one phone, with live scoreboards and instant replays. Android and iOS.",
    tags: ["Kotlin", "Swift", "Firebase", "Cloud Run", "RevenueCat"],
    links: [{ label: "calypso-app.es", href: "https://www.calypso-app.es/" }],
    paragraphs: [
      "The app films, draws the scoreboard and replays over the video, and sends it live over RTMP to YouTube or any server. Native Kotlin on Android, native Swift on iOS, in 11 languages. The backend is Firebase plus a Cloud Run API, and subscriptions run through RevenueCat.",
      "Product decisions I made: instant replays inside the live stream, because no app I knew of offered them, and sport overlays such as football, where the audience was larger.",
      "A technical decision: I started the Android UI in Jetpack Compose. A scoreboard update re-rendered the camera preview and the live stream stuttered, so I moved that screen to XML views, where an overlay change leaves the camera view alone.",
      "To learn why some markets installed the app but never streamed, I added per-region and stream-failure metrics: failed at start, cancelled while connecting, dropped after retries.",
      "The promo reels come from a director agent that writes the script and the shot list. Python tools make a still from a frame of a real match, animate it, and place the real app recording over a green screen. Every paid call prints its real cost, and nothing is generated until I say yes.",
    ],
    images: [
      { src: "/work/app-home.webp", alt: "Calypso home screen on Android", w: 760, h: 1624 },
      { src: "/work/scoreboard.webp", alt: "Calypso scoreboard editor", w: 941, h: 1672 },
      { src: "/work/app-camera.webp", alt: "Calypso camera screen with a live scoreboard", w: 620, h: 1344 },
    ],
  },
  {
    id: "platform",
    name: "Game-creation platform",
    years: "2023 to now",
    line: "At Game Strategies. A brief goes in, a playable game comes out, made by agents and generative models.",
    tags: ["Multi-agent systems", "Pydantic AI", "Python", "Generative media"],
    links: [],
    paragraphs: [
      "Specialised agents, coordinated with Pydantic AI, co-author the Game Design Document. Image, video, 3D and audio models produce the content. A pipeline assembles it into the game. This one is company work, so the code is closed.",
      "My focus now is running it in production: lower AI costs, and better and more consistent results.",
      "For 3D, I wrote a Python and FastAPI service that runs TRELLIS 2 on RunPod GPUs and turns an image into a model, with direct calls and queued jobs. Now I also use the Tripo and Meshy APIs, and Claude driving headless Blender.",
    ],
    trace: true,
  },
  {
    id: "purrchase",
    name: "Purrchase",
    years: "2026",
    line: "Open-source alternative to RevenueCat: a self-hostable subscription backend, a dashboard and SDKs for iOS and Android.",
    tags: ["TypeScript", "Swift"],
    links: [{ label: "github.com/danielhergil/purrchase", href: "https://github.com/danielhergil/purrchase" }],
    paragraphs: [],
  },
]

export const career = [
  {
    role: "AI Product Engineer",
    company: "Game Strategies",
    note: "Formerly Gamelearn, game-based learning. A multi-agent platform that turns a brief into a playable game.",
    period: "2023 to now",
  },
  {
    role: "QA Automation & DevOps Engineer",
    company: "Game Strategies",
    note: "End-to-end tests for a microservices system, coverage up 80%. Pipelines with GitHub Actions and Argo Workflows, Kubernetes with Docker and Ansible.",
    period: "2020 to 2023",
  },
  {
    role: "Full Stack Developer",
    company: "CEITA SL",
    note: "Java, Appian BPM and PostgreSQL for a banking client.",
    period: "2018 to 2020",
  },
  {
    role: "Software Engineer",
    company: "Indra",
    note: "Java for defence systems: radio data-transfer protocols, drivers and Swing interfaces.",
    period: "2017 to 2018",
  },
]

export const stack = [
  { group: "Agents and models", items: "multi-agent systems, Pydantic AI, Claude Code, LLM evals, image, video, 3D and audio models" },
  { group: "Build", items: "TypeScript and Node.js, Python and FastAPI, Kotlin and Kotlin Multiplatform, Swift and SwiftUI, Java" },
  { group: "Cloud and delivery", items: "Cloudflare Workers, Firebase, Google Cloud Run, PostgreSQL, Redis, Kubernetes, Docker, GitHub Actions, Argo Workflows" },
  { group: "Quality", items: "Playwright, end-to-end and API testing, CI gates" },
]

export const education = {
  degree: "B.Sc. Telecommunication Systems Engineering",
  school: "Universidad Politécnica de Madrid",
  years: "2009 to 2016",
  languages: "Spanish (native), English (professional), Greek (beginner)",
}
