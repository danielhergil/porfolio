# Portfolio: Daniel Hernández Gil

Personal site. Next.js 14 (App Router), plain CSS, no UI library. Layout modelled on personal developer sites (fixed identity column, text first). Type and checks from
taste-skill 2.6. Font: Figtree (OFL, `public/OFL-Figtree.txt`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Editing content

Everything lives in `app/data.ts`. Components read from it; do not hardcode copy in JSX.
Facts come from the candidate profile. No download, subscriber or revenue numbers on purpose.

```
app/
  data.ts            all content
  layout.tsx         metadata and font
  figtree.css        Figtree (from taste-skill, keep OFL.txt)
  globals.css        every style on the site
  page.tsx           the page, top to bottom
  components/
    Trace.tsx        sample agent trace (client)
public/work/         screenshots from the Calypso and OposiPro sites
public/daniel-hernandez-gil-cv.pdf   CV download (replace the file to update)
```

Never commit the `tokens` file; it is in `.gitignore`.
