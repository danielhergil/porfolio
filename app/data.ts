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
  "On my own I design, build and publish apps: a live sports streaming app and two exam-prep apps, on Android and iOS, from the first idea to people paying for them. I started in QA and DevOps, so I check what an AI produces before a user sees it. I build with Claude Code every day.",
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
    id: "oposipro",
    name: "OposiPro",
    years: "2026 to now",
    line: "Exam-prep apps for Spanish civil-service exams, with LLM-written questions that pass four automated gates.",
    tags: ["Kotlin Multiplatform", "Firebase", "LLM evals"],
    links: [{ label: "opsipro.es", href: "https://opsipro.es/" }],
    paragraphs: [
      "Two apps, Guardia Civil and Administrativo, from one Kotlin Multiplatform codebase, live on Google Play and the App Store with a Premium subscription.",
      "An LLM writes the questions from the legal texts. Each one must pass 4 automated gates, and one of them is a review by a model from a different family, before a student sees it. Premium mock exams are written by one model and reviewed by another.",
    ],
    bullets: [
      "1,399 explanations that cite the exact legal article.",
      "An adaptive engine with per-topic Elo and spaced repetition.",
      "Offline first, with optional cloud sync.",
    ],
    images: [
      { src: "/work/app-examenes.webp", alt: "OposiPro mock exams screen", w: 600, h: 1333 },
      { src: "/work/app-explicacion.webp", alt: "OposiPro answer explanation citing a legal article", w: 600, h: 1333 },
    ],
  },
  {
    id: "platform",
    name: "Game-creation platform",
    years: "2023 to now",
    line: "At Game Strategies. A brief goes in, a playable game comes out, made by agents and generative models.",
    tags: ["Multi-agent systems", "Claude Code", "Generative media"],
    links: [],
    paragraphs: [
      "Specialised agents co-author the Game Design Document. Image, video, 3D and audio models produce the content. A pipeline assembles it into the game. This one is company work, so the code is closed.",
      "For 3D, I served TRELLIS 2 behind an API on RunPod to make models from images. Now I also use the Tripo and Meshy APIs, and Claude driving headless Blender.",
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
    note: "Formerly Gamelearn, game-based learning. Official title: QA Engineer.",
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
  { group: "Agents and models", items: "multi-agent systems, Claude Code, LLM evals, image, video, 3D and audio models" },
  { group: "Build", items: "Kotlin and Kotlin Multiplatform, Python, TypeScript and Node.js, Swift and SwiftUI, Java" },
  { group: "Cloud and delivery", items: "Firebase, Google Cloud Run, PostgreSQL, Redis, Kubernetes, Docker, GitHub Actions, Argo Workflows" },
  { group: "Quality", items: "Playwright, end-to-end and API testing, CI gates" },
]

export const education = {
  degree: "B.Sc. Telecommunication Systems Engineering",
  school: "Universidad Politécnica de Madrid",
  years: "2009 to 2016",
  languages: "Spanish (native), English (professional), Greek (beginner)",
}
