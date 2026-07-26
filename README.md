# personal-website

Personal resume site for Vignesh Winner. React + Vite + Tailwind CSS, run with Bun.

## Run it

```bash
bun install
bun start        # → http://localhost:4000
```

| Command | What it does |
|---|---|
| `bun start` / `bun run dev` | Dev server with hot reload on :4000 |
| `bun run build` | Production build into `dist/` |
| `bun run preview` | Serve the built `dist/` on :4000 |

Scripts run Vite through Bun (`bun --bun vite`) rather than Node. That's deliberate: Vite 8's bundler needs Node ≥22, and this machine has 20.11. Running it on Bun sidesteps the Node version entirely. If you later switch to Node ≥22, you can drop the `bun --bun` prefix.

## Layout

```
index.html        Vite entry point
src/content.js    ← all site content lives here
src/App.jsx       components that render the content
src/index.css     Tailwind theme tokens, component classes, print styles
vite.config.js    Vite config (publicDir points at images/)
images/           static assets, served from the root
resume/           source resume (PDF + extracted markdown)
```

## Updating content

Edit `src/content.js`. Nothing else. Add an object to the right array, save, and the page hot-reloads.

| Export | Controls |
|---|---|
| `PROFILE` | Name, photo, tagline, header text |
| `CONTACT` | Contact links in the hero |
| `KPIS` | Metric tiles (`tone`: `green`, `amber`, `blue`) |
| `TICKER` | Scrolling strip at the top |
| `EDUCATION` / `COURSEWORK` | Education panel and coursework tags |
| `EXPERIENCE` | Job cards (`current: true` highlights the date pill) |
| `PROJECTS` | Project cards |
| `CERTIFICATIONS` | Certification badge grid |
| `SKILLS` | Skill groups |
| `AWARDS` / `INTERESTS` | Awards list and interest tags |
| `NAV` | Header nav links (`id` must match a section id) |

Adding a job:

```js
{
  role: "Quantitative Researcher",
  org: "Some Firm",
  period: "June 2027 – Present",
  current: true,
  tags: ["Python", "Backtesting"],
  bullets: ["What you did and the number it moved."],
}
```

## Images

`vite.config.js` sets `publicDir: "images"`, so everything in `images/` serves from the root and gets copied into `dist/` on build:

- `images/profile/profile.png` → `/profile/profile.png`
- `images/certifications/badge.png` → `/certifications/badge.png`

`images/certifications/` is currently empty, so each badge renders a dashed placeholder with the issuer name. Drop a PNG at the path named in `CERTIFICATIONS[].img` and it replaces the placeholder — no code change. The same fallback covers the profile photo (shows initials if the file is missing).

## Notes

- Responsive breakpoints: mobile (base), `md:` 768px, `lg:` 1024px, max width 1200px.
- `Ctrl/Cmd+P` prints a light-mode version with the nav and ticker hidden.
- Fonts (Inter, JetBrains Mono) load from Google Fonts with system fallbacks.
- Theme colors are defined once in the `@theme` block in `src/index.css` and are available as Tailwind utilities (`text-term-green`, `border-line`, `bg-panel`, ...).

## History

An earlier plain HTML/CSS version lived in `site/` with a small Bun static server (`serve.ts`). It was replaced by this React build. To get it back:

```bash
git checkout 5423cef -- site serve.ts
```
