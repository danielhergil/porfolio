# Portfolio — Daniel Hernández Gil

Personal site, rebuilt around one idea: an agentic AI developer shouldn't *describe* agents,
he should show the trace. Next.js 14 (App Router), plain CSS, no UI library.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Editing content

**Everything lives in `app/data.ts`** — bio, hero run, projects, career, stack, contact links.
Components read from it; don't hardcode copy in JSX.

| Export | Drives |
|---|---|
| `me` | name, role, location, email, GitHub, LinkedIn, CV path |
| `spans`, `runTotal`, `runQuery`, `runAnswer`, `runStats` | the hero trace replay |
| `now` | the three "what I'm building" cards |
| `projects` | selected work |
| `axis`, `career` | the experience waterfall (`from`/`to` are decimal years) |
| `stack`, `education` | stack groups and footer |

The CV PDF is served from `public/daniel-hernandez-gil-cv.pdf`. To update it, drop in the new
file under that name — the download link in the contact section points at it.

## Structure

```
app/
  data.ts               all content
  layout.tsx            fonts + metadata
  globals.css           design tokens and every style in the site
  page.tsx              the page, top to bottom
  icon.png              favicon (see below)
  components/
    TraceHero.tsx       the hero agent run (client)
    Reveal.tsx          scroll-in wrapper (client)
public/
  avatar.png            hero portrait
```

Six files. Sections that are static markup live directly in `page.tsx` rather than in a
component each.

## Design decisions

**Palette** — cool paper `#EDEEF0` with ink `#14161B`, and exactly one dark object on it
(`--slab #0F1117`, used by the hero trace and the contact block). Light was a deliberate
choice: recruiters scan it faster, and it dodges the dark-portfolio default every AI dev site
lands on.

The four accent hues (`--ai` indigo, `--media` magenta, `--platform` teal, `--quality` amber)
are **categorical, not decorative**. A hue always means one discipline, and they only appear
where they encode data: trace span kinds, career bars, stack groups, card ticks. Don't reuse
them for buttons or emphasis.

**Type** — Bricolage Grotesque (display), Instrument Sans (body), JetBrains Mono (data), all
via `next/font`. Mono is functional here, the trace waterfall needs tabular alignment.

**The signature** — a trace waterfall, used twice, both times carrying real information:

1. *Hero* (`TraceHero.tsx`) — an orchestrator run replays span by span, and its streamed
   output is the elevator pitch. The animation and the thing a recruiter needs to read are
   the same object, so the effect costs nothing in legibility.
2. *Experience* — nine years of roles drawn as bars on one shared time axis. The axis ticks
   are positioned at their true percentage (`pct()` in `page.tsx`), not spread with
   `space-between`, so the axis can never disagree with the bars under it.

**Motion** — CSS transitions plus a 15-line `IntersectionObserver` in `Reveal.tsx`. No
animation library. `prefers-reduced-motion: reduce` renders the whole hero run resolved and
disables every transition; the block is at the bottom of `globals.css`.

## Favicon

`app/icon.png` (Next's file convention — no `<link>` tag needed) is the avatar, cropped to a
circle. To regenerate after changing `public/avatar.png`:

```bash
python -c "
from PIL import Image, ImageDraw
S, SS = 256, 4
im = Image.open('public/avatar.png').convert('RGBA').resize((S, S), Image.LANCZOS)
mask = Image.new('L', (S*SS, S*SS), 0)
ImageDraw.Draw(mask).ellipse((0, 0, S*SS-1, S*SS-1), fill=255)
im.putalpha(mask.resize((S, S), Image.LANCZOS))
im.save('app/icon.png')
"
```

The mask is drawn at 4× and downscaled so the edge is antialiased.

## Deliberately not built

- **Live chat with the agent.** Needs a backend, an API budget and rate limiting. The hero is
  already shaped for it: replace the `spans` array with a real stream and the layout holds.
- **Evals dashboard.** Strong idea for this profile (pass rate, cost per run, p95), waiting on
  real numbers that are publishable.
- **Scrollspy in the nav.** Plain anchors are enough for five sections.

The previous version was a VS Code–themed SPA (sidebar, tabs, xterm terminal, fake CI/CD
pipeline). It's in the git history if anything is worth pulling back. The unused shadcn/Radix
dependencies in `package.json` are left over from it and can be pruned.
