// Single source of content for the whole page. Edit here, not in the components.
// Facts come from the candidate profile. No download, subscriber or revenue numbers on purpose.

export const me = {
  name: "Daniel Hernández Gil",
  role: "AI Product Engineer",
  email: "daniel.hergil@gmail.com",
  github: "https://github.com/danielhergil",
  cv: "/daniel-hernandez-gil-cv.pdf",
  title: "I build AI products and run them",
  intro:
    "I’m an AI product engineer in Madrid. I built Opozi and Calypso on my own, and both are live. At Game Strategies I work on agents that turn a brief into a playable game.",
  contact: "I work remotely from Spain, in Spanish or English.",
}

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

export const opozi = {
  href: "https://opozi.es/",
  line: "Name a Spanish public exam. Opozi finds the syllabus and prepares the questions, lessons, podcasts and mock exams.",
  text: [
    "It is a web app that installs on the phone and works offline. Each topic is linked to the law it comes from, and the study material is made on demand.",
    "It is live, with accounts and Stripe payments. Users top up a balance, so there is no subscription. If something can’t be delivered, the money goes back to the balance.",
  ],
  stack: "TypeScript, Preact, Cloudflare Workers, Queues and D1, Stripe",
  shots: [
    { src: "/work/opozi-hoy.webp", alt: "Opozi home screen with the daily session", caption: "Today’s session", w: 600, h: 1298 },
    { src: "/work/opozi-respuesta.webp", alt: "Opozi answer with the legal article and the key sentence highlighted", caption: "The law behind an answer", w: 600, h: 1708 },
    { src: "/work/opozi-plan.webp", alt: "Opozi study plan up to the exam date", caption: "A plan up to the exam date", w: 600, h: 1298 },
  ],
}

/** Real question and article from Opozi, translated and shortened. */
export const check = {
  question: "A public body asks for a mandatory report. How long can it pause its own deadline, at most?",
  answers: ["One month", "Two months", "Three months", "Six months"],
  article:
    "The deadline may be paused between the request for the report and its arrival. Both must be notified to the people involved. This pause may in no case exceed three months. If the report does not arrive in that time, the procedure continues.",
}

export const reviewer = {
  sound: 30,
  caught: 45, // about 90% of the 50 planted defects
  missed: 5,
  text: "I tested candidate models on 80 questions with known answers and planted a defect in 50 of them. The one I chose caught about 90% of the defects, and costs roughly half as much per question as the reviewer I had before.",
}

export const calypso = {
  href: "https://www.calypso-app.es/",
  line: "Stream a match from one phone, with a live scoreboard and instant replays.",
  text: "Calypso films the match, draws the scoreboard over the video and sends it live to YouTube or any RTMP server. It is published on Android and iOS, in 11 languages, with subscriptions.",
  stack: "Kotlin, Swift, Firebase, Cloud Run, RevenueCat",
  shots: [
    { src: "/work/app-home.webp", alt: "Calypso home screen on Android", w: 760, h: 1624 },
    { src: "/work/app-camera.webp", alt: "Calypso camera screen during a basketball game", w: 620, h: 1344 },
  ],
}

export const decisions = [
  {
    title: "A stutter in the live video",
    text: "I built the first Android screen in Jetpack Compose. Each scoreboard update redrew the camera preview and the stream stuttered. I moved that screen to XML views, where changing the score leaves the camera alone.",
  },
  {
    title: "Installs that never went live",
    text: "In some countries people installed the app but never streamed. I added metrics by region and by type of failure: failed at the start, cancelled while connecting, or dropped after retries.",
  },
  {
    title: "Replays inside the stream",
    text: "I put instant replays in the live video because no app I knew of had them.",
  },
]

export const platform = {
  line: "A brief goes in and a playable game comes out.",
  text: [
    "At Game Strategies I build a system of specialised agents, coordinated with Pydantic AI. They write the game design together. Image, video, 3D and audio models make the content, and a pipeline assembles the game.",
    "My focus now is production: lower AI costs, and better and more consistent results. I also wrote the Python and FastAPI service that turns an image into a 3D model on cloud GPUs.",
    "This is company work, so the code is closed.",
  ],
}

export const harness = [
  { title: "Written rules", text: "The agent reads how the code works and what it must not touch." },
  { title: "My approval", text: "The agent stops and asks before it changes payments or user data." },
  { title: "A hook that blocks", text: "It can’t finish while types or tests are failing." },
  { title: "A second reviewer", text: "A model from another company reviews the finished code." },
  { title: "A limit on spending", text: "Agents also make the promo videos for Opozi and Calypso. Paid steps have a cost cap or wait for my yes." },
]

export const purrchase = {
  href: "https://github.com/danielhergil/purrchase",
  text: "An open-source alternative to RevenueCat that you host yourself: a TypeScript server, a dashboard, and SDKs for iOS and Android. It is not released yet, but the code is public.",
}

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
